// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from './src/context/AuthContext';

// Import screens
import RoleSelectionScreen from './src/screens/auth/RoleSelectionScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import StudentTabNavigator from './src/navigation/StudentTabNavigator';
import TeacherTabNavigator from './src/navigation/TeacherTabNavigator';
import MainAdminTabNavigator from './src/navigation/MainAdminTabNavigator';
import LibraryAdminTabNavigator from './src/navigation/LibraryAdminTabNavigator';

const Stack = createStackNavigator();

function AppNavigator() {
  const { userRole, isAuthenticated } = useAuth();

  // If user is authenticated, show role-specific navigator
  // if (isAuthenticated) {
  //   if (userRole === 'student') {
  //     return <StudentTabNavigator />;
  //   } else if (userRole === 'teacher') {
  //     return <TeacherTabNavigator />;
  //   }
  //   // Add admin navigator here when ready
  // }

   if (isAuthenticated) {
    if (userRole === 'student') {
      return <StudentTabNavigator />;
    } else if (userRole === 'teacher') {
      return <TeacherTabNavigator />;
    } else if (userRole === 'main_admin') {
      return <MainAdminTabNavigator />;
    } else if (userRole === 'library_admin') {
      return <LibraryAdminTabNavigator />;
    }
  }

  // Show auth stack if not authenticated
  return (
    <Stack.Navigator 
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#0F172A' }
      }}
    >
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
