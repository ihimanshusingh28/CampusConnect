import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { getTeacherData } from '../../data/mockData/teacherData';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

// Import teacher components
import EngagementChart from '../../components/teacher/EngagementChart';
import SemesterSelector from '../../components/teacher/SemesterSelector';

const TeacherDashboard = ({ navigation }) => {
  const { user, logout } = useAuth();
  const teacherData = getTeacherData();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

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

  const quickActions = [
    { 
      title: 'Mark Attendance', 
      icon: 'calendar', 
      screen: 'Attendance',
      color: '#3B82F6',
      count: teacherData.attendanceData.recentClasses[0]?.present
    },
    { 
      title: 'Grade Assignments', 
      icon: 'clipboard', 
      screen: 'Assignments',
      color: '#10B981',
      count: teacherData.assignmentsToGrade.reduce((sum, assignment) => sum + (assignment.submissions - assignment.graded), 0)
    },
    { 
      title: 'Post Announcement', 
      icon: 'megaphone', 
      screen: 'Announcements',
      color: '#F59E0B',
      count: teacherData.announcements.length
    },
    { 
      title: 'View Analytics', 
      icon: 'bar-chart', 
      screen: 'Analytics',
      color: '#8B5CF6',
      count: teacherData.courses.length
    },
  ];

  const handleQuickAction = (screen) => {
    navigation.navigate(screen);
  };

  const handleClassPress = (classItem) => {
    navigation.navigate('Attendance', { class: classItem });
  };

  const handleAssignmentPress = (assignment) => {
    navigation.navigate('Assignments', { assignment });
  };

  const handleChatPress = (chat) => {
    navigation.navigate('Chat', { chat });
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.userInfo}>
              <Text style={styles.greeting}>Welcome, {teacherData.title}</Text>
              <Text style={styles.userName}>{user?.name}</Text>
              <Text style={styles.userDetail}>{teacherData.department}</Text>
              <Text style={styles.userDetail}>{teacherData.email}</Text>
            </View>
            <View style={styles.idBadge}>
              <Text style={styles.idText}>{teacherData.id}</Text>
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

        {/* Semester Selector */}
        <View style={styles.semesterContainer}>
          <SemesterSelector />
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="people" size={24} color={theme.colors.primary} />
            <Text style={styles.statNumber}>
              {teacherData.courses.reduce((sum, course) => sum + course.students, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Students</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="library" size={24} color={theme.colors.primary} />
            <Text style={styles.statNumber}>{teacherData.courses.length}</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={24} color={theme.colors.primary} />
            <Text style={styles.statNumber}>{teacherData.analytics.averageGrades}%</Text>
            <Text style={styles.statLabel}>Avg Grade</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={24} color={theme.colors.primary} />
            <Text style={styles.statNumber}>{teacherData.analytics.attendanceRate}%</Text>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickActionCard, { backgroundColor: action.color }]}
                onPress={() => handleQuickAction(action.screen)}
              >
                <View style={styles.actionHeader}>
                  <Ionicons name={action.icon} size={24} color="#FFFFFF" />
                  {action.count > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{action.count}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Classes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Classes</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Schedule')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.classesList}>
            {teacherData.upcomingClasses.slice(0, 2).map((classItem, index) => (
              <TouchableOpacity
                key={index}
                style={styles.classCard}
                onPress={() => handleClassPress(classItem)}
              >
                <View style={styles.classInfo}>
                  <Text style={styles.classCourse}>{classItem.course}</Text>
                  <Text style={styles.classTitle}>{classItem.title}</Text>
                  <Text style={styles.classTime}>{classItem.time}</Text>
                  <Text style={styles.classRoom}>{classItem.room}</Text>
                </View>
                <View style={styles.classTopic}>
                  <Text style={styles.topicText}>{classItem.topic}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Engagement Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Class Engagement</Text>
          <EngagementChart data={teacherData.courseEngagement} />
        </View>

        {/* Assignments to Grade */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Assignments to Grade</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Assignments')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.assignmentsList}>
            {teacherData.assignmentsToGrade.slice(0, 3).map((assignment, index) => (
              <TouchableOpacity
                key={index}
                style={styles.assignmentCard}
                onPress={() => handleAssignmentPress(assignment)}
              >
                <View style={styles.assignmentHeader}>
                  <Text style={styles.assignmentCourse}>{assignment.course}</Text>
                  <View style={[
                    styles.priorityBadge,
                    { backgroundColor: 
                      assignment.priority === 'high' ? '#EF4444' : 
                      assignment.priority === 'medium' ? '#F59E0B' : '#10B981'
                    }
                  ]}>
                    <Text style={styles.priorityText}>{assignment.priority}</Text>
                  </View>
                </View>
                <Text style={styles.assignmentTitle}>{assignment.title}</Text>
                <View style={styles.assignmentStats}>
                  <Text style={styles.assignmentStat}>
                    {assignment.submissions - assignment.graded} to grade
                  </Text>
                  <Text style={styles.assignmentStat}>
                    Due: {assignment.dueDate}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            {teacherData.recentActivity.map((activity, index) => (
              <View key={index} style={styles.activityItem}>
                <View style={[styles.activityIcon, { backgroundColor: activity.color }]}>
                  <Ionicons name={activity.icon} size={16} color="#FFFFFF" />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityText}>{activity.description}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Chats */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Chats</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Chat')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.chatsList}>
            {teacherData.recentChats.slice(0, 2).map((chat, index) => (
              <TouchableOpacity
                key={index}
                style={styles.chatCard}
                onPress={() => handleChatPress(chat)}
              >
                <View style={styles.chatAvatar}>
                  <Text style={styles.avatarText}>
                    {chat.studentName.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.chatInfo}>
                  <View style={styles.chatHeader}>
                    <Text style={styles.chatName}>{chat.studentName}</Text>
                    {chat.unread && <View style={styles.unreadDot} />}
                  </View>
                  <Text style={styles.chatCourse}>{chat.course}</Text>
                  <Text style={styles.chatMessage} numberOfLines={1}>
                    {chat.lastMessage}
                  </Text>
                </View>
                <Text style={styles.chatTime}>
                  {new Date(chat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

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
  userInfo: {
    flex: 1,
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
  userDetail: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: 2,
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
  semesterContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginHorizontal: theme.spacing.xs,
    ...theme.shadows.sm,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginVertical: 4,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  seeAllText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing.lg,
  },
  quickActionCard: {
    width: '48%',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    marginHorizontal: '1%',
    ...theme.shadows.md,
  },
  actionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  badge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#000000',
    fontSize: 10,
    fontWeight: 'bold',
  },
  quickActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  classesList: {
    paddingHorizontal: theme.spacing.lg,
  },
  classCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    ...theme.shadows.sm,
  },
  classInfo: {
    flex: 1,
  },
  classCourse: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  classTitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  classTime: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 2,
  },
  classRoom: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  classTopic: {
    backgroundColor: theme.colors.primary + '20',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
  },
  topicText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  assignmentsList: {
    paddingHorizontal: theme.spacing.lg,
  },
  assignmentCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  assignmentCourse: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  priorityBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  assignmentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  assignmentStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  assignmentStat: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  activityList: {
    paddingHorizontal: theme.spacing.lg,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  activityTime: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  chatsList: {
    paddingHorizontal: theme.spacing.lg,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  chatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginRight: theme.spacing.sm,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },
  chatCourse: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 2,
  },
  chatMessage: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  chatTime: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default TeacherDashboard;