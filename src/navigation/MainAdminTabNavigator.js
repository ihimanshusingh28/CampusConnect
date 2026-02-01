import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

// Import Main Admin screens
import DashboardScreen from '../screens/admin/main/DashboardScreen';
import StudentIssuesScreen from '../screens/admin/main/StudentIssuesScreen';
import ElectiveManagementScreen from '../screens/admin/main/ElectiveManagementScreen';
import DocumentVerificationScreen from '../screens/admin/main/DocumentVerificationScreen';
import ExamFormsScreen from '../screens/admin/main/ExamFormsScreen';
import ResultDiscrepancyScreen from '../screens/admin/main/ResultDiscrepancyScreen';
// Placeholders for remaining screens
const PlaceholderScreen = ({ title }) => (
  <div style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
    <div style={{ color: theme.colors.text.primary, fontSize: 24 }}>{title}</div>
    <div style={{ color: theme.colors.text.secondary, fontSize: 16 }}>Main Admin - {title}</div>
  </div>
);

const Tab = createBottomTabNavigator();

const MainAdminTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Student Issues') iconName = focused ? 'warning' : 'warning-outline';
          else if (route.name === 'Electives') iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
          else if (route.name === 'Exam Forms') iconName = focused ? 'document-text' : 'document-text-outline';
          else if (route.name === 'Results') iconName = focused ? 'trophy' : 'trophy-outline';
          else if (route.name === 'Documents') iconName = focused ? 'folder' : 'folder-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#8B5CF6',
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
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Student Issues" component={StudentIssuesScreen} />
      <Tab.Screen name="Electives" component={ElectiveManagementScreen} />
      <Tab.Screen name="Exam Forms" component={ExamFormsScreen} />
      <Tab.Screen name="Results" component={ResultDiscrepancyScreen} />
      <Tab.Screen name="Documents" component={DocumentVerificationScreen} />
    </Tab.Navigator>
  );
};

export default MainAdminTabNavigator;