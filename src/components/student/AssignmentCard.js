// src/components/student/AssignmentCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const AssignmentCard = ({ assignment, onPress, onSubmit }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'submitted': return theme.colors.status.success;
      case 'checked': return theme.colors.status.info;
      case 'late': return theme.colors.status.error;
      default: return theme.colors.text.muted;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'submitted': return 'Submitted';
      case 'checked': return 'Graded';
      case 'late': return 'Late';
      default: return 'Unknown';
    }
  };

  const getDaysLeft = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyLevel = (daysLeft) => {
    if (daysLeft < 0) return { level: 'overdue', text: 'Overdue', color: theme.colors.status.error };
    if (daysLeft === 0) return { level: 'today', text: 'Due today', color: theme.colors.status.error };
    if (daysLeft <= 2) return { level: 'urgent', text: `${daysLeft} days left`, color: theme.colors.status.warning };
    if (daysLeft <= 7) return { level: 'soon', text: `${daysLeft} days left`, color: theme.colors.status.info };
    return { level: 'normal', text: `${daysLeft} days left`, color: theme.colors.status.success };
  };

  const daysLeft = getDaysLeft(assignment.dueDate);
  const urgency = getUrgencyLevel(daysLeft);

  return (
    <TouchableOpacity 
      style={[globalStyles.card, styles.container]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.courseInfo}>
          <View style={[styles.courseDot, { backgroundColor: assignment.color }]} />
          <Text style={styles.courseName}>{assignment.course}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(assignment.status)}20` }]}>
          <Text style={[styles.statusText, { color: getStatusColor(assignment.status) }]}>
            {getStatusText(assignment.status)}
          </Text>
        </View>
      </View>

      <Text style={styles.assignmentTitle} numberOfLines={2}>
        {assignment.title}
      </Text>

      {assignment.instructions && (
        <Text style={styles.instructions} numberOfLines={2}>
          {assignment.instructions}
        </Text>
      )}

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Ionicons name="calendar-outline" size={16} color={theme.colors.text.muted} />
          <Text style={styles.detailText}>
            Due: {new Date(assignment.dueDate).toLocaleDateString()}
          </Text>
        </View>
        
        {assignment.maxMarks && (
          <View style={styles.detailItem}>
            <Ionicons name="trophy-outline" size={16} color={theme.colors.text.muted} />
            <Text style={styles.detailText}>
              {assignment.obtainedMarks ? `${assignment.obtainedMarks}/${assignment.maxMarks}` : `Max: ${assignment.maxMarks}`}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <View style={[styles.urgencyBadge, { backgroundColor: `${urgency.color}20` }]}>
          <Ionicons name="time-outline" size={14} color={urgency.color} />
          <Text style={[styles.urgencyText, { color: urgency.color }]}>
            {urgency.text}
          </Text>
        </View>

        {assignment.status === 'pending' && (
          <TouchableOpacity 
            style={styles.submitButton}
            onPress={() => onSubmit(assignment)}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        )}

        {assignment.status === 'submitted' && (
          <View style={styles.submittedBadge}>
            <Ionicons name="checkmark-circle" size={16} color={theme.colors.status.success} />
            <Text style={styles.submittedText}>Submitted</Text>
          </View>
        )}

        {assignment.status === 'checked' && assignment.obtainedMarks && (
          <View style={styles.gradeBadge}>
            <Text style={styles.gradeText}>{assignment.obtainedMarks}/{assignment.maxMarks}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  courseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: theme.spacing.sm,
  },
  courseName: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  assignmentTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
    lineHeight: 24,
  },
  instructions: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.md,
    lineHeight: 20,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  urgencyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
  },
  urgencyText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.sm,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  submittedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    backgroundColor: `${theme.colors.status.success}20`,
    borderRadius: theme.borderRadius.sm,
  },
  submittedText: {
    fontSize: 12,
    color: theme.colors.status.success,
    fontWeight: '600',
    marginLeft: 4,
  },
  gradeBadge: {
    backgroundColor: theme.colors.status.info,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
  },
  gradeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default AssignmentCard;