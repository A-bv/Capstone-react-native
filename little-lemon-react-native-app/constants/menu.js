import images from './images';

export const categories = ['Lunch', 'Mains', 'Desserts', 'Specials'];

export const meals = [
  {
    name: 'Greek Salad',
    category: 'Lunch',
    description: 'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago...',
    price: '$12.99',
    image: images.greek,
  },
  {
    name: 'Skewers',
    category: 'Mains',
    description: 'Our skewers are made from grilled meat that has been smeared with garlic...',
    price: '$7.99',
    image: images.brochette,
  },
  {
    name: 'Traditional Pita',
    category: 'Lunch',
    description: 'Enjoy our delicious pita bread, a classic Middle Eastern favorite. Soft...',
    price: '$15.99',
    image: images.pita,
  },
  {
    name: 'Hummous',
    category: 'Specials',
    description: 'Creamy chickpea dip with tahini, olive oil, and a hint of garlic, serv...',
    price: '$15.99',
    image: images.hummus,
  },
  {
    name: 'Specialty Dessert',
    category: 'Desserts',
    description: 'Light lemon cake with a zesty glaze and whipped cream, served with a bit of...',
    price: '$6.99',
    image: images.dessert,
  },
];
