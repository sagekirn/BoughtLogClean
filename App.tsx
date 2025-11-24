// App.tsx
import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import TagCategoryScreen from './screens/TagCategoryScreen';
import CommunityFeedScreen from './screens/CommunityFeedScreen';
import MyGalleryScreen from './screens/MyGalleryScreen';

export type RootTabParamList = {
  Tag: undefined;
  Feed: undefined;
  MyAlbum: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#000',
          tabBarInactiveTintColor: '#999',
          tabBarLabelStyle: { fontSize: 12 },
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';

            if (route.name === 'Tag') {
              iconName = 'pricetags-outline';
            } else if (route.name === 'Feed') {
              iconName = 'chatbubbles-outline';
            } else if (route.name === 'MyAlbum') {
              iconName = 'images-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Tag" component={TagCategoryScreen} options={{ title: '태그' }} />
        <Tab.Screen name="Feed" component={CommunityFeedScreen} options={{ title: '피드' }} />
        <Tab.Screen name="MyAlbum" component={MyGalleryScreen} options={{ title: '내 앨범' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
