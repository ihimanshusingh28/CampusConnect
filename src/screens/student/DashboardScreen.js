import React from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../../context/AuthContext';
import { getStudentData } from '../../data/mockData/studentData';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';
// Import components
import PerformanceCard from '../../components/student/PerformanceCard';
import AttendanceChart from '../../components/student/AttendanceChart';
import AssignmentCard from '../../components/student/AssignmentCard';
import ChatRoom from '../../components/student/ChatRoom';
import NotesGrid from '../../components/student/NotesGrid';
import TicketForm from '../../components/student/TicketForm';

const DashboardScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const studentData = getStudentData();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const handlePerformancePress = () => {
    navigation.navigate('Attendance');
  };

  const handleAssignmentPress = (assignment) => {
    navigation.navigate('Assignments');
  };
   
  const handleAnnouncementPress = (announcement) => {
    // Handle announcement press
    console.log('Announcement pressed:', announcement);
  };

  const handleViewAllAssignments = () => {
    navigation.navigate('Assignments');
  };

  const handleViewAllAnnouncements = () => {
    // Navigate to announcements screen
    console.log('View all announcements');
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Logout", 
          onPress: () => logout(),
          style: "destructive"
        }
      ]
    );
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.name} 👋</Text>
              <Text style={styles.userInfo}>
                {studentData.department} • {studentData.semester} Semester
              </Text>
            </View>
            <View style={styles.idBadge}>
              <Text style={styles.idText}>{studentData.id}</Text>
            </View>
          </View>
          
          {/* Logout Button */}
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={20} color={theme.colors.text.muted} />
          </TouchableOpacity>
        </View>

        {/* Performance Overview */}
        <PerformanceCard 
          data={studentData} 
          onPress={handlePerformancePress}
        />

        {/* Attendance Chart */}
        <AttendanceChart 
          data={studentData.attendanceTrend}
          course={studentData.courses[0]}
        />

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginRight: theme.spacing.md,
  },
  greeting: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  userInfo: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  idBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.md,
  },
  idText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  logoutButton: {
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default DashboardScreen;