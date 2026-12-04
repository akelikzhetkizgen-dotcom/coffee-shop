// Остальные демонстрационные данные: заказы, адреса, уведомления и т.д.
import coffees from './coffees';

// Адреса доставки
export const demoAddresses = [
  {
    id: '1',
    title: 'Jl. Kpg Sutoyo',
    details: 'Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.',
  },
  {
    id: '2',
    title: 'Office',
    details: 'Jl. Merdeka No. 15, Bilzen, Tanjungbalai.',
  },
];

// Старые заказы для экрана Order History
export const demoOrders = [
  {
    id: '1002',
    date: 'Nov 20, 2026',
    status: 'Delivered',
    payment: 'Cash',
    items: [
      { key: '1-M', coffee: coffees[0], size: 'M', qty: 2 },
      { key: '6-S', coffee: coffees[5], size: 'S', qty: 1 },
    ],
    deliveryFee: 1.0,
    total: 12.36,
  },
  {
    id: '1001',
    date: 'Nov 14, 2026',
    status: 'Delivered',
    payment: 'Credit Card',
    items: [{ key: '7-L', coffee: coffees[6], size: 'L', qty: 1 }],
    deliveryFee: 1.0,
    total: 6.45,
  },
];

// Уведомления
export const notifications = [
  {
    id: '1',
    icon: 'bicycle-outline',
    title: 'Your order is on the way',
    text: 'Brooklyn is bringing your coffee. Expected in 10 minutes.',
    time: '2 min ago',
  },
  {
    id: '2',
    icon: 'pricetag-outline',
    title: 'Buy one get one FREE',
    text: 'Order any latte today and get the second one for free.',
    time: '1 hour ago',
  },
  {
    id: '3',
    icon: 'cafe-outline',
    title: 'New drink: Caramel Macchiato',
    text: 'Try our new sweet drink with vanilla and caramel sauce.',
    time: 'Yesterday',
  },
  {
    id: '4',
    icon: 'checkmark-circle-outline',
    title: 'Order #1002 delivered',
    text: 'Enjoy your coffee! Do not forget to rate your order.',
    time: 'Nov 20',
  },
];

// Акции
export const promotions = [
  {
    id: '1',
    title: 'Buy one get one FREE',
    text: 'Every latte on Monday and Tuesday.',
    code: 'LATTE2',
    image: require('../assets/images/promo.jpg'),
  },
  {
    id: '2',
    title: '20% off cold drinks',
    text: 'Iced Latte and Cold Brew all week long.',
    code: 'COLD20',
    image: require('../assets/images/iced-latte.jpg'),
  },
  {
    id: '3',
    title: 'Free delivery',
    text: 'For all orders over $ 15.',
    code: 'FREEDEL',
    image: require('../assets/images/cappuccino.jpg'),
  },
];

// Языки для экрана Language
export const languages = ['English', 'Русский', 'Қазақша', 'Deutsch', 'Español'];

// Частые вопросы для экрана Support
export const faq = [
  {
    question: 'How long does delivery take?',
    answer: 'Usually 10–30 minutes, depending on your address and the weather.',
  },
  {
    question: 'Can I change my order?',
    answer: 'Yes, call us within 2 minutes after paying and we will change it.',
  },
  {
    question: 'Which payment methods do you accept?',
    answer: 'Cash, credit card and e-wallet.',
  },
];
