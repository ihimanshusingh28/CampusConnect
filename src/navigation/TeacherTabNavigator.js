// // src/navigation/TeacherTabNavigator.js
// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { View, Text, StyleSheet } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { theme } from '../styles/theme';

// const Tab = createBottomTabNavigator();

// const PlaceholderScreen = ({ title }) => (
//   <View style={styles.container}>
//     <Text style={styles.text}>{title}</Text>
//   </View>
// );

// const TeacherTabNavigator = () => {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ focused, color, size }) => {
//           let iconName;

//           if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
//           else if (route.name === 'Attendance') iconName = focused ? 'calendar' : 'calendar-outline';
//           else if (route.name === 'Assignments') iconName = focused ? 'clipboard' : 'clipboard-outline';
//           else if (route.name === 'Announcements') iconName = focused ? 'megaphone' : 'megaphone-outline';
//           else if (route.name === 'Analytics') iconName = focused ? 'bar-chart' : 'bar-chart-outline';
//           else if (route.name === 'Schedule') iconName = focused ? 'time' : 'time-outline';

//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: theme.colors.secondary,
//         tabBarInactiveTintColor: theme.colors.text.muted,
//         tabBarStyle: {
//           backgroundColor: theme.colors.background,
//           borderTopColor: theme.colors.border,
//         },
//         headerStyle: {
//           backgroundColor: theme.colors.surface,
//         },
//         headerTintColor: theme.colors.text.primary,
//         headerTitleStyle: {
//           fontWeight: '600',
//         },
//       })}
//     >
//       <Tab.Screen name="Dashboard" component={() => <PlaceholderScreen title="Teacher Dashboard" />} />
//       <Tab.Screen name="Attendance" component={() => <PlaceholderScreen title="Attendance" />} />
//       <Tab.Screen name="Assignments" component={() => <PlaceholderScreen title="Assignments" />} />
//       <Tab.Screen name="Announcements" component={() => <PlaceholderScreen title="Announcements" />} />
//       <Tab.Screen name="Analytics" component={() => <PlaceholderScreen title="Analytics" />} />
//       <Tab.Screen name="Schedule" component={() => <PlaceholderScreen title="Schedule" />} />
//     </Tab.Navigator>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0F172A',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   text: {
//     color: '#F8FAFC',
//     fontSize: 20,
//   },
// });

// export default TeacherTabNavigator;




// src/navigation/TeacherTabNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

// Import Teacher Screens
import TeacherDashboard from '../screens/teacher/DashboardScreen';
import AnalyticsScreen from '../screens/teacher/AnalyticsScreen';
import AnnouncementScreen from '../screens/teacher/AnnouncementsScreen';
import AssignmentScreen from '../screens/teacher/AssignmentsScreen';
import AttendanceScreen from '../screens/teacher/AttendanceScreen';
import ScheduleScreen from '../screens/teacher/ScheduleScreen';
import ChatView from '../screens/teacher/ChatView';

const Tab = createBottomTabNavigator();

const TeacherTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Attendance') iconName = focused ? 'calendar' : 'calendar-outline';
          else if (route.name === 'Assignments') iconName = focused ? 'clipboard' : 'clipboard-outline';
          else if (route.name === 'Announcements') iconName = focused ? 'megaphone' : 'megaphone-outline';
          else if (route.name === 'Analytics') iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          else if (route.name === 'Schedule') iconName = focused ? 'time' : 'time-outline';
          else if (route.name === 'Chat') iconName = focused ? 'chatbubble' : 'chatbubble-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.secondary,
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
        component={TeacherDashboard}
        options={{ title: 'Dashboard' }}
      />
      <Tab.Screen 
        name="Analytics" 
        component={AnalyticsScreen}
        options={{ title: 'Analytics' }}
      />
      <Tab.Screen 
        name="Attendance" 
        component={AttendanceScreen}
        options={{ title: 'Attendance' }}
      />
      <Tab.Screen 
        name="Assignments" 
        component={AssignmentScreen}
        options={{ title: 'Assignments' }}
      />
      <Tab.Screen 
        name="Schedule" 
        component={ScheduleScreen}
        options={{ title: 'Schedule' }}
      />
      <Tab.Screen 
        name="Announcements" 
        component={AnnouncementScreen}
        options={{ title: 'Announcements' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatView}
        options={{ title: 'Chat' }}
      />
    </Tab.Navigator>
  );
};

export default TeacherTabNavigator;