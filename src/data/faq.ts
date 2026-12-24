import type { FaqItem } from '../types';

export const faqItems: FaqItem[] = [
  {
    id: 'faq-whatsapp',
    question: 'How does ordering through WhatsApp work?',
    answer:
      'Add items (and choose pizza size, crust, or add-ons) into your bag, fill in your name, mobile number, and pickup or delivery choice, then tap "Open WhatsApp to Send Order". You must press Send inside WhatsApp — your order is confirmed once Narayani Pizza House & Cafe replies.',
    questionMr: 'व्हॉट्सअॅपद्वारे ऑर्डर कशी द्यावी?',
    answerMr:
      'तुमच्या बॅगमध्ये आवडते पदार्थ निवडा, नाव व मोबाईल नंबर भरा आणि "ऑर्डर पाठवण्यासाठी व्हॉट्सअॅप उघडा" वर क्लिक करा. व्हॉट्सअॅपमध्ये Send दाबल्यानंतर आणि कॅफेने प्रतिसाद दिल्यानंतरच ऑर्डर निश्चित होते.',
  },
  {
    id: 'faq-auto-confirm',
    question: 'Is my order automatically accepted or tracked online?',
    answer:
      'No. This is a fast static website with no backend server. WhatsApp messages go directly to the cafe, and preparation time, availability, and final bill are confirmed directly by the staff.',
    questionMr: 'माझी ऑर्डर आपोआप स्वीकारली किंवा ट्रॅक होते का?',
    answerMr:
      'नाही. ही स्टॅटिक वेबसाइट असल्याने ऑर्डर थेट व्हॉट्सअॅपवर पाठवली जाते. उपलब्धता, वेळ आणि अंतिम बिल कॅफेतील कर्मचारी पुष्टी करतात.',
  },
  {
    id: 'faq-payment',
    question: 'How do I pay for my order?',
    answer:
      'There is no online payment gateway on this website. Payment options (cash, UPI, or card at pickup/delivery) are confirmed directly with Narayani Pizza House & Cafe when confirming your WhatsApp order.',
    questionMr: 'ऑर्डरचे पेमेंट कसे करावे?',
    answerMr:
      'या वेबसाइटवर ऑनलाइन पेमेंट गेटवे नाही. कॅश किंवा UPI द्वारे पेमेंटचे पर्याय ऑर्डर पुष्टी करताना कॅफेकडून सांगितले जातील.',
  },
  {
    id: 'faq-prices',
    question: 'Why do some prices show an asterisk (*)?',
    answer:
      'Prices marked with * are clearly labelled website placeholders while Narayani finalizes its published digital menu card. Your final bill will always be confirmed by the store before preparation.',
    questionMr: 'काही किमतींवर * चिन्ह का आहे?',
    answerMr:
      '* चिन्ह असलेल्या किमती तात्पुरत्या नमुना किमती आहेत. ऑर्डर तयार करण्यापूर्वी कॅफेकडून अंतिम बिल सांगितले जाईल.',
  },
  {
    id: 'faq-party',
    question: 'Can I enquire about birthday or group bulk orders?',
    answer:
      'Yes! Use the Party & Bulk Order Enquiry form right below on the Contact page to prepare a structured WhatsApp enquiry with guest count, occasion, and preferred date.',
    questionMr: 'वाढदिवस किंवा मोठ्या ग्रुप ऑर्डरसाठी चौकशी करता येते का?',
    answerMr:
      'होय. संपर्क पानावरील पार्टी व बल्क ऑर्डर फॉर्म वापरून पाहुण्यांची संख्या, प्रसंग आणि तारखेसह व्हॉट्सअॅप चौकशी पाठवता येते.',
  },
  {
    id: 'faq-privacy',
    question: 'Does this website store my personal details on a server?',
    answer:
      'No. Your cart, last-order shortcut, and language preference are stored strictly inside your own browser’s localStorage so nothing is sent anywhere until you choose to send a WhatsApp message.',
    questionMr: 'वेबसाइट माझी माहिती सर्व्हरवर साठवते का?',
    answerMr:
      'नाही. तुमची कार्ट, मागील ऑर्डर शॉर्टकट आणि भाषेची निवड केवळ तुमच्या ब्राउझरच्या localStorage मध्ये साठवली जाते.',
  },
];
