import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category } from '../../types';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={`/menu?category=${category.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE3DA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E7DAC8] hover:shadow-[0_18px_40px_-18px_rgba(40,35,33,0.22)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F0E3]">
        <img
          src={category.image}
          alt={category.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#282321] opacity-90 shadow-sm transition-all duration-200 group-hover:bg-[#B8202D] group-hover:text-white group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="font-editorial text-lg font-semibold text-[#282321] transition-colors group-hover:text-[#B8202D]">
          {category.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#777777]">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
