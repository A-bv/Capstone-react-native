import type { ImageSourcePropType } from 'react-native';
import images from './images';

export const categories = ['Lunch', 'Mains', 'Desserts', 'Specials'] as const;
export type Category = (typeof categories)[number];

export type Meal = {
  name: string;
  category: Category;
  description: string;
  price: string;
  image: ImageSourcePropType;
};

export const meals: Meal[] = [
  {
    name: 'Greek Salad',
    category: 'Lunch',
    description:
      'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago-style feta cheese, topped with garlic and rosemary croutons.',
    price: '$12.99',
    image: images.greek,
  },
  {
    name: 'Skewers',
    category: 'Mains',
    description:
      'Our skewers are made from grilled meat that has been smeared with garlic and olive oil, served with a fresh salad.',
    price: '$7.99',
    image: images.brochette,
  },
  {
    name: 'Traditional Pita',
    category: 'Lunch',
    description:
      'Enjoy our delicious pita bread, a classic Middle Eastern favorite. Soft and warm, it comes fresh from our oven.',
    price: '$15.99',
    image: images.pita,
  },
  {
    name: 'Hummus',
    category: 'Specials',
    description:
      'Creamy chickpea dip with tahini, olive oil, and a hint of garlic, served with warm pita.',
    price: '$15.99',
    image: images.hummus,
  },
  {
    name: 'Specialty Dessert',
    category: 'Desserts',
    description:
      'Light lemon cake with a zesty glaze and whipped cream, served with a bit of fresh mint.',
    price: '$6.99',
    image: images.dessert,
  },
];
