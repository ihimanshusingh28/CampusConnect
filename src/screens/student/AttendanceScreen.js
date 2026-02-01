import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getStudentData } from '../../data/mockData/studentData';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const AttendanceScreen = ({ navigation }) => {
  const studentData = getStudentData();
  const [selectedCourse, setSelectedCourse] = useState(studentData.courses[0]);
  const [timeRange, setTimeRange] = useState('month'); // month, semester, all

  // Mock attendance data for demonstration
  const attendanceData = {
    overall: {
      present: 45,
      absent: 5,
      late: 2,
      percentage: 86.5
    },
    byCourse: [
      {
        course: 'CS101',
        courseName: 'Introduction to Computer Science',
        present: 22,
        absent: 1,
        late: 1,
        percentage: 91.7
      },
      {
        course: 'MATH201',
        courseName: 'Advanced Mathematics',
        present: 18,
        absent: 3,
        late: 1,
        percentage: 81.8
      },
      {
        course: 'PHY301',
        courseName: 'Physics Fundamentals',
        present: 20,
        absent: 1,
        late: 0,
        percentage: 95.2
      }
    ],
    recentClasses: [
      {
        date: '2024-03-20',
        course: 'CS101',
        status: 'present',
        topic: 'Data Structures Introduction'
      },
      {
        date: '2024-03-19',
        course: 'PHY301',
        status: 'present',
        topic: 'Quantum Mechanics'
      },
      {
        date: '2024-03-18',
        course: 'MATH201',
        status: 'absent',
        topic: 'Linear Algebra'
      },
      {
        date: '2024-03-15',
        course: 'CS101',
        status: 'late',
        topic: 'Algorithms Analysis'
      },
      {
        date: '2024-03-14',
        course: 'PHY301',
        status: 'present',
        topic: 'Thermodynamics'
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return '#10B981';
      case 'absent': return '#EF4444';
      case 'late': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present': return 'Present';
      case 'absent': return 'Absent';
      case 'late': return 'Late';
      default: return 'Unknown';
    }
  };

  const getPercentageColor = (percentage) => {
    if (percentage >= 90) return '#10B981';
    if (percentage >= 75) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Attendance</Text>
          <Text style={styles.subtitle}>Track your class attendance</Text>
        </View>

        {/* Overall Attendance Card */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <Text style={styles.overviewTitle}>Overall Attendance</Text>
            <View style={styles.timeRangeSelector}>
              {['month', 'semester', 'all'].map((range) => (
                <TouchableOpacity
                  key={range}
                  style={[
                    styles.timeRangeButton,
                    timeRange === range && styles.timeRangeButtonActive
                  ]}
                  onPress={() => setTimeRange(range)}
                >
                  <Text style={[
                    styles.timeRangeText,
                    timeRange === range && styles.timeRangeTextActive
                  ]}>
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.percentageCircle}>
            <Text style={styles.percentageText}>
              {attendanceData.overall.percentage}%
            </Text>
            <Text style={styles.percentageLabel}>Attendance Rate</Text>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: '#10B981' }]} />
              <Text style={styles.statNumber}>{attendanceData.overall.present}</Text>
              <Text style={styles.statLabel}>Present</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: '#EF4444' }]} />
              <Text style={styles.statNumber}>{attendanceData.overall.absent}</Text>
              <Text style={styles.statLabel}>Absent</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: '#F59E0B' }]} />
              <Text style={styles.statNumber}>{attendanceData.overall.late}</Text>
              <Text style={styles.statLabel}>Late</Text>
            </View>
          </View>
        </View>

        {/* Course-wise Attendance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Attendance by Course</Text>
          <View style={styles.coursesList}>
            {attendanceData.byCourse.map((course, index) => (
              <View key={course.course} style={styles.courseCard}>
                <View style={styles.courseHeader}>
                  <View>
                    <Text style={styles.courseCode}>{course.course}</Text>
                    <Text style={styles.courseName}>{course.courseName}</Text>
                  </View>
                  <View style={[
                    styles.coursePercentage,
                    { backgroundColor: getPercentageColor(course.percentage) + '20' }
                  ]}>
                    <Text style={[
                      styles.coursePercentageText,
                      { color: getPercentageColor(course.percentage) }
                    ]}>
                      {course.percentage}%
                    </Text>
                  </View>
                </View>
                
                <View style={styles.courseStats}>
                  <View style={styles.courseStat}>
                    <View style={[styles.miniDot, { backgroundColor: '#10B981' }]} />
                    <Text style={styles.courseStatText}>{course.present} Present</Text>
                  </View>
                  <View style={styles.courseStat}>
                    <View style={[styles.miniDot, { backgroundColor: '#EF4444' }]} />
                    <Text style={styles.courseStatText}>{course.absent} Absent</Text>
                  </View>
                  <View style={styles.courseStat}>
                    <View style={[styles.miniDot, { backgroundColor: '#F59E0B' }]} />
                    <Text style={styles.courseStatText}>{course.late} Late</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Classes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Classes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.classesList}>
            {attendanceData.recentClasses.map((classItem, index) => (
              <View key={index} style={styles.classCard}>
                <View style={styles.classInfo}>
                  <Text style={styles.classDate}>
                    {new Date(classItem.date).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </Text>
                  <Text style={styles.classCourse}>{classItem.course}</Text>
                  <Text style={styles.classTopic}>{classItem.topic}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(classItem.status) }
                ]}>
                  <Text style={styles.statusText}>
                    {getStatusText(classItem.status)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Attendance Policy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Attendance Policy</Text>
          <View style={styles.policyCard}>
            <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
            <Text style={styles.policyText}>
              Minimum attendance requirement: 75%{'\n'}
              Late arrivals count as half attendance after 15 minutes{'\n'}
              Medical leaves require proper documentation
            </Text>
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
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
  },
  overviewCard: {
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.lg,
    marginTop: 0,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  overviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  timeRangeSelector: {
    flexDirection: 'row',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: 2,
  },
  timeRangeButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
  },
  timeRangeButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  timeRangeText: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  timeRangeTextActive: {
    color: '#FFFFFF',
  },
  percentageCircle: {
    alignItems: 'center',
    marginVertical: theme.spacing.lg,
  },
  percentageText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  percentageLabel: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  section: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  coursesList: {
    // Styles for course cards
  },
  courseCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  courseCode: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 2,
  },
  courseName: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
  },
  coursePercentage: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  coursePercentageText: {
    fontSize: 14,
    fontWeight: '600',
  },
  courseStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  courseStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: theme.spacing.xs,
  },
  courseStatText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  classesList: {
    // Styles for class list
  },
  classCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  classInfo: {
    flex: 1,
  },
  classDate: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  classCourse: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 2,
  },
  classTopic: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  policyCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  policyText: {
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.md,
    lineHeight: 20,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default AttendanceScreen;