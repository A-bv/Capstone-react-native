import { useState } from 'react';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ScaledText';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { images, categories, meals } from '../../constants';
import type { Category } from '../../constants/menu';

const Home = () => {
  // The selected category, or null to show every dish.
  const [selected, setSelected] = useState<Category | null>(null);
  const shownMeals = selected ? meals.filter((meal) => meal.category === selected) : meals;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-primary-green flex-1">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-highlight-lightGray flex-1">
        <Header
          title="Little Lemon"
          subtitle="Chicago"
          description="We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist."
          imageSource={images.restaurantFood}
          imageLabel="A server holding a tray of bruschetta"
        />
        <View className="p-4 flex-1">
          <Text accessibilityRole="header" className="font-bold text-highlight-darkGray text-lg">
            OUR MENU
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-6 mt-4">
            {categories.map((category) => {
              const isSelected = category === selected;
              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => setSelected(isSelected ? null : category)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  className={`min-h-[44px] justify-center px-3 rounded-xl ${isSelected ? 'bg-primary-green' : 'bg-secondary-pale'}`}
                >
                  <Text
                    className={`text-lg ${isSelected ? 'text-white' : 'text-highlight-darkGray'}`}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {shownMeals.map((meal) => (
            <View key={meal.name} className="flex-row justify-between items-center mb-4">
              <View className="flex-1 pr-4">
                <Text
                  accessibilityRole="header"
                  className="font-bold text-highlight-darkGray text-lg"
                >
                  {meal.name}
                </Text>
                <Text className="text-highlight-darkGray text-lg font-karla-regular">
                  {meal.description}
                </Text>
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
