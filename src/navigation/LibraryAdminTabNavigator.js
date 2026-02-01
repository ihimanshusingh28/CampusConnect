// src/navigation/LibraryAdminTabNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';


import DashboardScreen from '../screens/admin/library/DashboardScreen';
import BookManagementScreen from '../screens/admin/library/BookManagementScreen';
import IssueReturnScreen from '../screens/admin/library/IssueReturnScreen';
import MemberManagementScreen from '../screens/admin/library/MemberManagementScreen';
import LibraryAnalyticsScreen from '../screens/admin/library/LibraryAnalyticsScreen';
import OverdueFinesScreen from '../screens/admin/library/OverdueFinesScreen';

const Tab = createBottomTabNavigator();

const PlaceholderScreen = ({ title }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{title}</Text>
    <Text style={styles.subtext}>Library Admin - {title}</Text>
  </View>
);

const LibraryAdminTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Books') iconName = focused ? 'library' : 'library-outline';
          else if (route.name === 'Issue/Return') iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
          else if (route.name === 'Members') iconName = focused ? 'people' : 'people-outline';
          else if (route.name === 'Fines') iconName = focused ? 'cash' : 'cash-outline';
          else if (route.name === 'Analytics') iconName = focused ? 'stats-chart' : 'stats-chart-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#10B981', // Green for Library Admin
        tabBarInactiveTintColor: theme.colors.text.muted,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border,
        },
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text.primary,
        headerTitleStyle: {
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{ title: 'Dashboard' }}
      />
      <Tab.Screen 
        name="Books" 
        component={BookManagementScreen}
        options={{ title: 'Books' }}
      /> 
      <Tab.Screen 
        name="Issue/Return" 
        component={IssueReturnScreen}
        options={{ title: 'Issue/Return' }}
      />
      <Tab.Screen 
        name="Members" 
        component={MemberManagementScreen}
        options={{ title: 'Members' }}
      />
      <Tab.Screen 
        name="Fines" 
        component={OverdueFinesScreen}
        options={{ title: 'Fines' }}
      />
      <Tab.Screen 
        name="Analytics" 
        component={LibraryAnalyticsScreen}
        options={{ title: 'Analytics' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    color: theme.colors.text.primary,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtext: {
    color: theme.colors.text.secondary,
    fontSize: 16,
  },
});

export default LibraryAdminTabNavigator;