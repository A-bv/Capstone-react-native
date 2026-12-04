import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { images } from '../../constants';

const meals = [
  {
    name: "Greek Salad",
    category: "Lunch",
    description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago...",
    price: "$12.99",
    image: images.greek,
  },
  {
    name: "Skewers",
    category: "Mains",
    description: "Our Skewers is made from grilled meat that has been smeared with garlic...",
    price: "$7.99",
    image: images.brochette,
  },
  {
    name: "Traditional Pita",
    category: "Lunch",
    description: "Enjoy our delicious pita bread, a classic Middle Eastern favorite. Soft...",
    price: "$15.99",
    image: images.pita,
  },
  {
    name: "Hummous",
    category: "Specials",
    description: "Creamy chickpea dip with tahini, olive oil, and a hint of garlic, serv...",
    price: "$15.99",
    image: images.hummus,
  },
  {
    name: "Specialty Dessert",
    category: "Desserts",
    description: "Light lemon cake with a zesty glaze and whipped cream, served with a bit of...",
    price: "$6.99",
    image: images.dessert,
  },
];

const categories = ['Lunch', 'Mains', 'Desserts', 'Specials'];

const Home = () => {
  // The selected category, or null to show every dish.
  const [selected, setSelected] = useState(null);
  const shownMeals = selected ? meals.filter((meal) => meal.category === selected) : meals;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-primary-green flex-1">
      <Header
        title="Little Lemon"
        subtitle="Chicago"
        description="We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist."
        imageSource={images.restaurantFood}
      />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-highlight-lightGray flex-1">
        <View className="p-4 flex-1">
          <Text className="text-card-title font-bold text-highlight-darkGray text-lg">ORDER FOR DELIVERY!</Text>
          <View className="flex-row flex-wrap gap-2 mb-6 mt-2">
            {categories.map((category) => {
              const isSelected = category === selected;
              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => setSelected(isSelected ? null : category)}
                  className={`py-1 px-3 rounded-xl ${isSelected ? 'bg-primary-green' : 'bg-secondary-pale'}`}
                >
                  <Text className={`text-lg ${isSelected ? 'text-white' : 'text-highlight-darkGray'}`}>
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {shownMeals.map((meal) => (
            <View key={meal.name} className="flex-row justify-between items-center mb-4">
              <View className="flex-1 pr-4">
                <Text className="text-card-title font-bold text-highlight-darkGray text-lg">{meal.name}</Text>
                <Text className="text-paragraph text-highlight-darkGray text-lg font-karla-regular">{meal.description}</Text>
                <Text className="text-primary-green font-bold mt-1 text-lg">{meal.price}</Text>
              </View>
              <Image source={meal.image} className="w-20 h-20 rounded-xl" />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
