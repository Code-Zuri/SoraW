import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ActivityScreen from '../screens/ActivityScreen';
import RecordsScreen from '../screens/RecordsScreen';
import ChartsScreen from '../screens/ChartsScreen';
import { RootTabParamList } from './types';
import { colors } from '../styles/colors';

const Tab = createBottomTabNavigator<RootTabParamList>();

const icons: Record<keyof RootTabParamList, keyof typeof Ionicons.glyphMap> = {
  Inicio: 'cloud-outline',
  Actividad: 'walk-outline',
  Registros: 'file-tray-full-outline',
  Graficas: 'stats-chart-outline',
};

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          left: 22,
          right: 22,
          bottom: 18,
          height: 66,
          borderRadius: 30,
          backgroundColor: '#161616',
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarIcon: ({ focused }) => (
          <Ionicons name={icons[route.name]} size={26} color={focused ? colors.text : colors.muted} />
        ),
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} />
      <Tab.Screen name="Actividad" component={ActivityScreen} />
      <Tab.Screen name="Registros" component={RecordsScreen} />
      <Tab.Screen name="Graficas" component={ChartsScreen} />
    </Tab.Navigator>
  );
}
