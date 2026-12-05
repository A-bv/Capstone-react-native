import { Image, View } from 'react-native';
import React from 'react';
import { Tabs } from 'expo-router';
import { colors, icons } from "../../constants";

const TabIcon = ({ icon, color, focused }) => {
    const iconSize = focused ? 26 : 24; // Increase icon size when focused

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
            <Image
                source={icon}
                resizeMode="contain"
                style={{ width: iconSize, height: iconSize, tintColor: color }}
            />
        </View>
    );
};

const TabsLayout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: colors.primary.yellow,
                tabBarInactiveTintColor: colors.gray[100],
                tabBarShowLabel: true,
                tabBarStyle: {
                    backgroundColor: colors.primary.green,
                    borderTopWidth: 20,
                    borderTopColor: colors.primary.green,
                    height: 84,
                },
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={icons.home}
                            color={color}
                            focused={focused}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="about-us"
                options={{
                    title: "About Us",
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={icons.bookmark}
                            color={color}
                            focused={focused}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={icons.profile}
                            color={color}
                            focused={focused}
                        />
                    ),
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;
