import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItemRecord, LastOrderSnapshot, MenuItem } from '../types';
import { readStorage, writeStorage } from '../utils/storage';

const CART_STORAGE_KEY = 'narayani_pizza_cafe_cart_v1';
const LAST_ORDER_STORAGE_KEY = 'narayani_last_order_v1';

export interface AddItemCustomization {
  sizeId?: string;
  sizeLabel?: string;
  crustId?: string;
  crustLabel?: string;
  addonIds?: string[];
  addonLabels?: string[];
  unitPrice?: number;
}

export interface CartContextValue {
  items: CartItemRecord[];
  totalItems: number;
  subtotal: number;
  hasPlaceholderPrices: boolean;
  isDrawerOpen: boolean;
  lastAddedItem: string | null;
  lastOrder: LastOrderSnapshot | null;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (item: MenuItem, customization?: AddItemCustomization) => void;
  removeItem: (cartKey: string) => void;
  increaseQuantity: (cartKey: string) => void;
  decreaseQuantity: (cartKey: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
  saveLastOrderSnapshot: () => void;
  reorderLastOrder: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

function sanitizeStoredCart(raw: unknown): CartItemRecord[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is Partial<CartItemRecord> => {
      if (!entry || typeof entry !== 'object') return false;
      const item = entry as Partial<CartItemRecord>;
      return (
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        typeof item.quantity === 'number' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        typeof item.image === 'string'
      );
    })
    .map((item) => ({
      cartKey: typeof item.cartKey === 'string' && item.cartKey ? item.cartKey : item.id!,
      id: item.id!,
      name: item.name!,
      price: item.price!,
      isPricePlaceholder: Boolean(item.isPricePlaceholder),
      image: item.image!,
      dietary: item.dietary ?? 'veg',
      sizeNote: item.sizeNote,
      selectedOptions: item.selectedOptions,
      quantity: item.quantity!,
    }));
}

function sanitizeLastOrder(raw: unknown): LastOrderSnapshot | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<LastOrderSnapshot>;
  const cleanItems = sanitizeStoredCart(candidate.items);
  if (cleanItems.length === 0) return null;
  const computedSubtotal = cleanItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return {
    savedAt: typeof candidate.savedAt === 'string' ? candidate.savedAt : '',
    items: cleanItems,
    subtotal: computedSubtotal,
  };
}

function buildCartKey(productId: string, customization?: AddItemCustomization): string {
  if (!customization) return productId;
  const sizePart = customization.sizeId ?? '';
  const crustPart = customization.crustId ?? '';
  const addonsPart = [...(customization.addonIds ?? [])].sort().join(',');
  if (!sizePart && !crustPart && !addonsPart) return productId;
  return `${productId}__${sizePart}__${crustPart}__${addonsPart}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemRecord[]>(() =>
    sanitizeStoredCart(readStorage<unknown>(CART_STORAGE_KEY, []))
  );
  const [lastOrder, setLastOrder] = useState<LastOrderSnapshot | null>(() =>
    sanitizeLastOrder(readStorage<unknown>(LAST_ORDER_STORAGE_KEY, null))
  );
  const [tableNumber, setTableNumber] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, items);
  }, [items]);

  useEffect(() => {
    if (lastOrder) {
      writeStorage(LAST_ORDER_STORAGE_KEY, lastOrder);
    }
  }, [lastOrder]);

  useEffect(() => {
    if (!lastAddedItem) return;
    const timer = window.setTimeout(() => setLastAddedItem(null), 2600);
    return () => window.clearTimeout(timer);
  }, [lastAddedItem]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDrawerOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((prev) => !prev), []);

  const addItem = useCallback((product: MenuItem, customization?: AddItemCustomization) => {
    if (!product.isAvailable) return;
    const cartKey = buildCartKey(product.id, customization);
    const unitPrice =
      customization?.unitPrice !== undefined ? customization.unitPrice : product.price;
    const selectedOptions =
      customization &&
      (customization.sizeLabel ||
        customization.crustLabel ||
        (customization.addonLabels && customization.addonLabels.length > 0))
        ? {
            size: customization.sizeLabel,
            crust: customization.crustLabel,
            addons:
              customization.addonLabels && customization.addonLabels.length > 0
                ? customization.addonLabels
                : undefined,
          }
        : undefined;

    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.cartKey === cartKey);
      if (existingIndex !== -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          price: unitPrice,
          isPricePlaceholder: product.isPricePlaceholder,
          image: product.image,
          dietary: product.dietary,
          sizeNote: selectedOptions ? undefined : product.sizeNote,
          selectedOptions,
          quantity: 1,
        },
      ];
    });
    setLastAddedItem(product.name);
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }, []);

  const increaseQuantity = useCallback((cartKey: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.cartKey === cartKey ? { ...entry, quantity: entry.quantity + 1 } : entry
      )
    );
  }, []);

  const decreaseQuantity = useCallback((cartKey: string) => {
    setItems((prev) =>
      prev.flatMap((entry) => {
        if (entry.cartKey !== cartKey) return [entry];
        if (entry.quantity <= 1) return [];
        return [{ ...entry, quantity: entry.quantity - 1 }];
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getItemQuantity = useCallback(
    (productId: string) =>
      items
        .filter((entry) => entry.id === productId)
        .reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0),
    [items]
  );

  const hasPlaceholderPrices = useMemo(
    () => items.some((entry) => entry.isPricePlaceholder),
    [items]
  );

  const saveLastOrderSnapshot = useCallback(() => {
    if (items.length === 0) return;
    setLastOrder({
      savedAt: new Date().toISOString(),
      items: items.map((entry) => ({ ...entry })),
      subtotal: items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0),
    });
  }, [items]);

  const reorderLastOrder = useCallback(() => {
    if (!lastOrder || lastOrder.items.length === 0) return;
    setItems((prev) => {
      const merged = [...prev];
      lastOrder.items.forEach((savedItem) => {
        const idx = merged.findIndex((entry) => entry.cartKey === savedItem.cartKey);
        if (idx !== -1) {
          merged[idx] = {
            ...merged[idx],
            quantity: merged[idx].quantity + savedItem.quantity,
          };
        } else {
          merged.push({ ...savedItem });
        }
      });
      return merged;
    });
    setLastAddedItem('previous order items');
    setIsDrawerOpen(true);
  }, [lastOrder]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      hasPlaceholderPrices,
      isDrawerOpen,
      lastAddedItem,
      lastOrder,
      tableNumber,
      setTableNumber,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      getItemQuantity,
      saveLastOrderSnapshot,
      reorderLastOrder,
    }),
    [
      items,
      totalItems,
      subtotal,
      hasPlaceholderPrices,
      isDrawerOpen,
      lastAddedItem,
      lastOrder,
      tableNumber,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      getItemQuantity,
      saveLastOrderSnapshot,
      reorderLastOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
