import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { getTeacherData } from '../../data/mockData/teacherData'; // Your teacher data
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';
import EngagementChart from '../../components/teacher/EngagementChart';

const AnalyticsScreen = () => {
  const teacherData = getTeacherData();

  return (
    <View style={globalStyles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Analytics Dashboard</Text>
          <Text style={styles.subtitle}>Performance Overview</Text>
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsContainer}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{teacherData.analytics.averageGrades}%</Text>
            <Text style={styles.metricLabel}>Average Grade</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{teacherData.analytics.attendanceRate}%</Text>
            <Text style={styles.metricLabel}>Attendance Rate</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{teacherData.analytics.assignmentCompletion}%</Text>
            <Text style={styles.metricLabel}>Assignments Completed</Text>
          </View>
        </View>

        {/* Engagement Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Class Engagement</Text>
          <EngagementChart data={teacherData.courseEngagement} />
        </View>

        {/* Course Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Statistics</Text>
          <View style={styles.courseList}>
            {teacherData.courses.map((course, index) => (
              <View key={index} style={styles.courseCard}>
                <View style={styles.courseHeader}>
                  <Text style={styles.courseName}>{course.name}</Text>
                  <Text style={styles.studentCount}>{course.students} students</Text>
                </View>
                <View style={styles.courseStats}>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>Avg Grade</Text>
                    <Text style={styles.statValue}>{course.avgGrade}%</Text>
                  </View>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>Engagement</Text>
                    <Text style={styles.statValue}>{course.engagement}%</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Top Performers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Performers</Text>
          {teacherData.topPerformers.map((performer, index) => (
            <View key={index} style={styles.topPerformerCard}>
              <Text style={styles.topPerformerText}>{performer.name} - {performer.course}</Text>
              <Text style={styles.topPerformerSubtext}>{performer.achievement}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

// ... styles remain the same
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
  metricsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  metricCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginHorizontal: theme.spacing.xs,
    ...theme.shadows.sm,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  section: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  courseList: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  courseCard: {
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  studentCount: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  courseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  topPerformerCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  topPerformerText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  topPerformerSubtext: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});
export default AnalyticsScreen ;