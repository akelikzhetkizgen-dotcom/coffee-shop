// Демонстрационные данные: список напитков.
// Сервера нет, поэтому всё хранится прямо в этом файле.

// Категории для фильтров и экрана Categories
export const categories = ['Macchiato', 'Latte', 'Americano', 'Espresso', 'Cold Brew'];

// Размеры напитка
export const sizes = ['S', 'M', 'L'];

// Цена зависит от размера: S дешевле, L дороже
export function getPrice(coffee, size) {
  if (size === 'S') {
    return coffee.price - 0.5;
  }
  if (size === 'L') {
    return coffee.price + 0.7;
  }
  return coffee.price; // размер M — базовая цена
}

const coffees = [
  {
    id: '1',
    name: 'Caffe Mocha',
    subtitle: 'Deep Foam',
    category: 'Latte',
    price: 4.53,
    rating: 4.8,
    reviews: 230,
    image: require('../assets/images/mocha.jpg'),
    description:
      'A caffe mocha is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85 ml of fresh milk, chocolate syrup and a soft layer of deep foam on top. Sweet, rich and perfect for a slow morning.',
  },
  {
    id: '2',
    name: 'Flat White',
    subtitle: 'Espresso',
    category: 'Espresso',
    price: 3.53,
    rating: 4.8,
    reviews: 184,
    image: require('../assets/images/flat-white.jpg'),
    description:
      'Flat white is a double shot of espresso with a thin layer of velvety steamed milk. Stronger than a latte and smoother than a cappuccino.',
  },
  {
    id: '3',
    name: 'Cappuccino',
    subtitle: 'With Milk',
    category: 'Latte',
    price: 4.2,
    rating: 4.7,
    reviews: 312,
    image: require('../assets/images/cappuccino.jpg'),
    description:
      'A classic Italian drink: one shot of espresso, hot milk and a thick cap of milk foam. Balanced, creamy and comforting.',
  },
  {
    id: '4',
    name: 'Caffe Latte',
    subtitle: 'Steamed Milk',
    category: 'Latte',
    price: 4.1,
    rating: 4.6,
    reviews: 205,
    image: require('../assets/images/latte.jpg'),
    description:
      'Espresso with plenty of steamed milk and a light layer of foam. A mild and milky coffee that is easy to love.',
  },
  {
    id: '5',
    name: 'Americano',
    subtitle: 'Hot Water',
    category: 'Americano',
    price: 3.2,
    rating: 4.5,
    reviews: 158,
    image: require('../assets/images/americano.jpg'),
    description:
      'Espresso diluted with hot water. Clean, simple and strong — for those who like the pure taste of coffee.',
  },
  {
    id: '6',
    name: 'Espresso',
    subtitle: 'Double Shot',
    category: 'Espresso',
    price: 2.8,
    rating: 4.9,
    reviews: 276,
    image: require('../assets/images/espresso.jpg'),
    description:
      'A small and intense shot of coffee made by forcing hot water through finely ground beans. The base of every coffee drink.',
  },
  {
    id: '7',
    name: 'Iced Latte',
    subtitle: 'With Ice',
    category: 'Cold Brew',
    price: 4.75,
    rating: 4.7,
    reviews: 143,
    image: require('../assets/images/iced-latte.jpg'),
    description:
      'Espresso poured over ice and cold milk. Refreshing and light — the best choice for a hot day.',
  },
  {
    id: '8',
    name: 'Cold Brew',
    subtitle: 'Slow Steeped',
    category: 'Cold Brew',
    price: 4.4,
    rating: 4.6,
    reviews: 97,
    image: require('../assets/images/cold-brew.jpg'),
    description:
      'Coffee steeped in cold water for 18 hours. Naturally sweet, low in acidity and served over ice with a splash of cream.',
  },
  {
    id: '9',
    name: 'Caramel Macchiato',
    subtitle: 'Caramel Sauce',
    category: 'Macchiato',
    price: 4.9,
    rating: 4.8,
    reviews: 221,
    image: require('../assets/images/caramel-macchiato.jpg'),
    description:
      'Vanilla syrup, steamed milk and espresso, finished with a drizzle of caramel sauce. Sweet and beautifully layered.',
  },
  {
    id: '10',
    name: 'Latte Macchiato',
    subtitle: 'Layered Milk',
    category: 'Macchiato',
    price: 4.3,
    rating: 4.6,
    reviews: 118,
    image: require('../assets/images/latte-macchiato.jpg'),
    description:
      'Hot milk "stained" with a shot of espresso. Soft, milky and topped with silky foam.',
  },
];

export default coffees;
