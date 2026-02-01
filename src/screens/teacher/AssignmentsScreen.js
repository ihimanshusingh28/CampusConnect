import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTeacherData } from '../../data/mockData/teacherData';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const AssignmentScreen = ({ navigation }) => {
  const teacherData = getTeacherData();
  const [selectedTab, setSelectedTab] = useState('ungraded');

  const ungradedAssignments = teacherData.assignmentsToGrade.filter(a => a.submissions > a.graded);
  const gradedAssignments = teacherData.assignmentsToGrade.filter(a => a.graded === a.submissions);

  const displayAssignments = selectedTab === 'ungraded' ? ungradedAssignments : gradedAssignments;

  const handleGradeAssignment = (assignment) => {
    // Navigate to grading screen or open grading modal
    console.log('Grade assignment:', assignment);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Assignments</Text>
          <Text style={styles.subtitle}>Grade and manage student submissions</Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'ungraded' && styles.tabActive]}
            onPress={() => setSelectedTab('ungraded')}
          >
            <Text style={[styles.tabText, selectedTab === 'ungraded' && styles.tabTextActive]}>
              To Grade ({ungradedAssignments.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'graded' && styles.tabActive]}
            onPress={() => setSelectedTab('graded')}
          >
            <Text style={[styles.tabText, selectedTab === 'graded' && styles.tabTextActive]}>
              Graded ({gradedAssignments.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Assignments List */}
        <View style={styles.assignmentsList}>
          {displayAssignments.map((assignment, index) => (
            <TouchableOpacity
              key={assignment.id}
              style={styles.assignmentCard}
              onPress={() => handleGradeAssignment(assignment)}
            >
              <View style={styles.assignmentHeader}>
                <View style={styles.courseInfo}>
                  <Text style={styles.courseCode}>{assignment.course}</Text>
                  <View style={[
                    styles.priorityBadge,
                    { backgroundColor: getPriorityColor(assignment.priority) }
                  ]}>
                    <Text style={styles.priorityText}>{assignment.priority}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.text.muted} />
              </View>

              <Text style={styles.assignmentTitle}>{assignment.title}</Text>
              
              <View style={styles.assignmentStats}>
                <View style={styles.stat}>
                  <Ionicons name="document-text" size={16} color={theme.colors.text.secondary} />
                  <Text style={styles.statText}>
                    {assignment.submissions} / {assignment.totalStudents} submitted
                  </Text>
                </View>
                <View style={styles.stat}>
                  <Ionicons name="calendar" size={16} color={theme.colors.text.secondary} />
                  <Text style={styles.statText}>Due: {assignment.dueDate}</Text>
                </View>
              </View>

              {selectedTab === 'ungraded' && (
                <View style={styles.gradingProgress}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { 
                          width: `${(assignment.graded / assignment.submissions) * 100}%`,
                          backgroundColor: getPriorityColor(assignment.priority)
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.progressText}>
                    {assignment.submissions - assignment.graded} left to grade
                  </Text>
                </View>
              )}

              {selectedTab === 'graded' && (
                <View style={styles.completedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                  <Text style={styles.completedText}>Grading Completed</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {displayAssignments.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-done-circle" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyStateText}>
              {selectedTab === 'ungraded' ? 'No assignments to grade!' : 'No graded assignments yet!'}
            </Text>
          </View>
        )}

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
  tabContainer: {
    flexDirection: 'row',
    margin: theme.spacing.lg,
    marginTop: 0,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: 4,
    ...theme.shadows.sm,
  },
  tab: {
    flex: 1,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderRadius: theme.borderRadius.sm,
  },
  tabActive: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  assignmentsList: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  assignmentCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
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
  courseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseCode: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
    marginRight: theme.spacing.sm,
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
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  assignmentStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginLeft: theme.spacing.xs,
  },
  gradingProgress: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
  },
  progressBar: {
    height: 6,
    backgroundColor: theme.colors.border,
    borderRadius: 3,
    marginBottom: theme.spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
  },
  completedText: {
    fontSize: theme.typography.caption.fontSize,
    color: '#10B981',
    fontWeight: '500',
    marginLeft: theme.spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyStateText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.muted,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default AssignmentScreen;