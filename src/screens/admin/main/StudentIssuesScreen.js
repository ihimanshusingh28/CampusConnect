// src/screens/admin/main/StudentIssuesScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';

const StudentIssuesScreen = () => {
  const [issues, setIssues] = useState([
    {
      id: 1,
      studentName: "Himanshu Singh",
      studentId: "STU2024001",
      issueType: "Elective Change",
      description: "Want to change from French to German due to schedule conflict",
      priority: "high",
      submittedDate: "2024-01-15",
      status: "pending",
      department: "Computer Science"
    },
    {
      id: 2,
      studentName: "Garvit Bro",
      studentId: "STU2024002",
      issueType: "Exam Form",
      description: "Payment failed but amount deducted from bank account",
      priority: "urgent",
      submittedDate: "2024-01-15",
      status: "pending",
      department: "Electronics"
    },
    {
      id: 3,
      studentName: "Himanshu bro",
      studentId: "STU2024003",
      issueType: "Document Verification",
      description: "Degree certificate verification for higher studies",
      priority: "medium",
      submittedDate: "2024-01-14",
      status: "in-progress",
      department: "Mechanical"
    },
    {
      id: 4,
      studentName: "Aditya",
      studentId: "STU2024004",
      issueType: "Scholarship",
      description: "Scholarship application status inquiry",
      priority: "medium",
      submittedDate: "2024-01-13",
      status: "resolved",
      department: "Civil"
    }
  ]);

  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'in-progress': return theme.colors.status.info;
      case 'resolved': return theme.colors.status.success;
      default: return theme.colors.text.muted;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'medium': return '#3B82F6';
      default: return theme.colors.text.muted;
    }
  };

  const filteredIssues = filter === 'all' ? issues : issues.filter(issue => issue.status === filter);

  const updateIssueStatus = (issueId, newStatus) => {
    setIssues(prev => prev.map(issue => 
      issue.id === issueId ? { ...issue, status: newStatus } : issue
    ));
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Issues</Text>
        <Text style={styles.subtitle}>Manage and resolve student problems</Text>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['all', 'pending', 'in-progress', 'resolved'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterTab, filter === status && styles.filterTabActive]}
            onPress={() => setFilter(status)}
          >
            <Text style={[styles.filterText, filter === status && styles.filterTextActive]}>
              {status === 'all' ? 'All Issues' : 
               status === 'in-progress' ? 'In Progress' : 
               status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Issues List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredIssues.map((issue) => (
          <View key={issue.id} style={[globalStyles.card, styles.issueCard]}>
            <View style={styles.issueHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{issue.studentName}</Text>
                <Text style={styles.studentId}>{issue.studentId} • {issue.department}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(issue.status)}20` }]}>
                <Text style={[styles.statusText, { color: getStatusColor(issue.status) }]}>
                  {issue.status.replace('-', ' ').toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.issueDetails}>
              <Text style={styles.issueType}>{issue.issueType}</Text>
              <Text style={styles.issueDescription}>{issue.description}</Text>
            </View>

            <View style={styles.issueFooter}>
              <View style={styles.prioritySection}>
                <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(issue.priority) }]} />
                <Text style={styles.priorityText}>{issue.priority.toUpperCase()}</Text>
                <Text style={styles.date}>Submitted: {issue.submittedDate}</Text>
              </View>

              <View style={styles.actionButtons}>
                {issue.status !== 'resolved' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.resolveButton]}
                      onPress={() => updateIssueStatus(issue.id, 'resolved')}
                    >
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      <Text style={styles.resolveText}>Resolve</Text>
                    </TouchableOpacity>
                    
                    {issue.status === 'pending' && (
                      <TouchableOpacity 
                        style={[styles.actionButton, styles.progressButton]}
                        onPress={() => updateIssueStatus(issue.id, 'in-progress')}
                      >
                        <Ionicons name="play" size={16} color="#FFFFFF" />
                        <Text style={styles.progressText}>Start</Text>
                      </TouchableOpacity>
                    )}
                  </>
                )}
                
                <TouchableOpacity style={styles.moreButton}>
                  <Ionicons name="ellipsis-vertical" size={16} color={theme.colors.text.muted} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {filteredIssues.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-done-circle" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No issues found</Text>
            <Text style={styles.emptySubtitle}>
              {filter === 'all' ? 'No student issues yet' : `No ${filter} issues`}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
  },
  filterContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  filterTab: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterTabActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  issueCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  issueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  studentId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  issueDetails: {
    marginBottom: theme.spacing.md,
  },
  issueType: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  issueDescription: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  issueFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prioritySection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginRight: theme.spacing.md,
  },
  date: {
    fontSize: 12,
    color: theme.colors.text.muted,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.sm,
  },
  resolveButton: {
    backgroundColor: theme.colors.status.success,
  },
  progressButton: {
    backgroundColor: theme.colors.status.info,
  },
  resolveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  moreButton: {
    padding: 6,
    marginLeft: theme.spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: theme.typography.h3.fontSize,
    color: theme.colors.text.primary,
    marginTop: theme.spacing.md,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
});

export default StudentIssuesScreen;