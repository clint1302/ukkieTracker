import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { FeedDetailScreen } from '../screens/FeedDetailScreen';
import { FeedEditScreen } from '../screens/FeedEditScreen';
import { FeedListScreen } from '../screens/FeedListScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { paperTheme } from '../theme/theme';
import { RootStackParamList, TabsParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabsParamList>();

const Tabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: paperTheme.colors.primary,
      tabBarStyle: { backgroundColor: paperTheme.colors.surface },
    }}
  >
    <Tab.Screen
      name="Feed"
      component={FeedListScreen}
      options={{
        title: 'Feed',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="baby-bottle" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Settings"
      component={SettingsScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="cog-outline" color={color} size={size} />
        ),
      }}
    />
  </Tab.Navigator>
);

export const RootNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: paperTheme.colors.surface,
      },
      headerTintColor: paperTheme.colors.primary,
      contentStyle: {
        backgroundColor: paperTheme.colors.background,
      },
    }}
  >
    <Stack.Screen name="Tabs" component={Tabs} options={{ title: 'ukkieTracker' }} />
    <Stack.Screen
      name="FeedDetail"
      component={FeedDetailScreen}
      options={{ title: 'Entry details' }}
    />
    <Stack.Screen
      name="FeedEdit"
      component={FeedEditScreen}
      options={({ route }) => ({
        title: route.params?.entryId ? 'Edit entry' : 'New entry',
        presentation: 'modal',
      })}
    />
  </Stack.Navigator>
);
