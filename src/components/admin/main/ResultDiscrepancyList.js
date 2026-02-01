// src/components/admin/main/ResultDiscrepancyQueue.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../styles/theme';

const ResultDiscrepancyQueue = ({ onItemPress, maxItems = 3 }) => {
  const [discrepancies, setDiscrepancies] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      semester: '4th',
      subject: 'Data Structures',
      examYear: '2023',
      issueType: 'grade_calculation',
      currentGrade: 'B+',
      expectedGrade: 'A-',
      priority: 'high',
      status: 'pending',
      waitingTime: '2 days',
      reportedBy: 'Student'
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      semester: '6th',
      subject: 'Operating Systems',
      examYear: '2023',
      issueType: 'missing_marks',
      currentGrade: 'NA',
      expectedGrade: 'B',
      priority: 'medium',
      status: 'under_review',
      waitingTime: '1 day',
      reviewedBy: 'Dr. Sharma'
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      semester: '8th',
      subject: 'Machine Learning',
      examYear: '2024',
      issueType: 'wrong_subject',
      currentGrade: 'C+',
      expectedGrade: 'NA',
      priority: 'low',
      status: 'resolved',
      waitingTime: '3 days',
      resolvedBy: 'Admin',
      resolution: 'Subject corrected'
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      semester: '2nd',
      subject: 'Physics',
      examYear: '2024',
      issueType: 'attendance_mismatch',
      currentGrade: 'F',
      expectedGrade: 'B',
      priority: 'high',
      status: 'pending',
      waitingTime: '4 hours',
      reportedBy: 'Faculty'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'under_review': return theme.colors.status.info;
      case 'resolved': return theme.colors.status.success;
      default: return theme.colors.text.muted;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return theme.colors.text.muted;
    }
  };

  const getIssueTypeIcon = (type) => {
    switch (type) {
      case 'grade_calculation': return 'calculator';
      case 'missing_marks': return 'document';
      case 'wrong_subject': return 'book';
      case 'attendance_mismatch': return 'people';
      default: return 'alert-circle';
    }
  };

  const handleStartReview = (id) => {
    setDiscrepancies(prev => prev.map(item =>
      item.id === id ? { ...item, status: 'under_review', reviewedBy: 'You' } : item
    ));
  };

  const handleResolve = (id) => {
    setDiscrepancies(prev => prev.map(item =>
      item.id === id ? { ...item, status: 'resolved', resolvedBy: 'You' } : item
    ));
  };

  const displayedItems = discrepancies.slice(0, maxItems);

  const stats = {
    total: discrepancies.length,
    pending: discrepancies.filter(d => d.status === 'pending').length,
    highPriority: discrepancies.filter(d => d.priority === 'high').length,
    underReview: discrepancies.filter(d => d.status === 'under_review').length,
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Result Discrepancies</Text>
          <Text style={styles.subtitle}>Grade and result related issues</Text>
        </View>
        <View style={styles.headerStats}>
          <View style={styles.headerStat}>
            <Text style={[styles.headerStatNumber, { color: '#EF4444' }]}>
              {stats.pending}
            </Text>
            <Text style={styles.headerStatLabel}>Pending</Text>
          </View>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#EF4444' }]}>{stats.highPriority}</Text>
          <Text style={styles.statLabel}>High Priority</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#3B82F6' }]}>{stats.underReview}</Text>
          <Text style={styles.statLabel}>Under Review</Text>
        </View>
      </View>

      {/* Discrepancy List */}
      <View style={styles.discrepancyList}>
        {displayedItems.map((item) => (
          <View key={item.id} style={[styles.discrepancyItem, item.priority === 'high' && styles.highPriorityItem]}>
            <View style={styles.itemHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{item.studentName}</Text>
                <Text style={styles.studentId}>{item.studentId}</Text>
              </View>
              <View style={styles.headerRight}>
                <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                    {item.status.replace('_', ' ').toUpperCase()}
                  </Text>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: `${getPriorityColor(item.priority)}20` }]}>
                  <Ionicons name="flag" size={12} color={getPriorityColor(item.priority)} />
                  <Text style={[styles.priorityText, { color: getPriorityColor(item.priority) }]}>
                    {item.priority.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.gradeComparison}>
              <View style={styles.gradeBox}>
                <Text style={styles.gradeLabel}>Current</Text>
                <Text style={[styles.currentGrade, { 
                  color: item.currentGrade === 'F' || item.currentGrade === 'NA' ? '#EF4444' : theme.colors.text.primary 
                }]}>
                  {item.currentGrade}
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color={theme.colors.text.muted} style={styles.arrowIcon} />
              <View style={styles.gradeBox}>
                <Text style={styles.gradeLabel}>Expected</Text>
                <Text style={styles.expectedGrade}>{item.expectedGrade}</Text>
              </View>
            </View>

            <View style={styles.itemDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="book" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Subject:</Text>
                  <Text style={styles.detailValue}>{item.subject}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="school" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Semester:</Text>
                  <Text style={styles.detailValue}>{item.semester}</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name={getIssueTypeIcon(item.issueType)} size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Type:</Text>
                  <Text style={styles.detailValue}>
                    {item.issueType.replace('_', ' ').toUpperCase()}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="time" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Waiting:</Text>
                  <Text style={styles.detailValue}>{item.waitingTime}</Text>
                </View>
              </View>

              {item.reportedBy && (
                <View style={styles.reportedBy}>
                  <Ionicons name="person-circle" size={12} color={theme.colors.text.muted} />
                  <Text style={styles.reportedByText}>Reported by: {item.reportedBy}</Text>
                </View>
              )}

              {item.reviewedBy && item.status === 'under_review' && (
                <View style={styles.reviewInfo}>
                  <Ionicons name="search" size={12} color="#3B82F6" />
                  <Text style={styles.reviewInfoText}>Under review by {item.reviewedBy}</Text>
                </View>
              )}

              {item.resolvedBy && item.status === 'resolved' && (
                <View style={styles.resolvedInfo}>
                  <Ionicons name="checkmark-circle" size={12} color="#10B981" />
                  <Text style={styles.resolvedInfoText}>Resolved by {item.resolvedBy}</Text>
                </View>
              )}
            </View>

            <View style={styles.itemActions}>
              {item.status === 'pending' && (
                <>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.reviewButton]}
                    onPress={() => handleStartReview(item.id)}
                  >
                    <Ionicons name="search" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Start Review</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.viewButton]}
                    onPress={() => onItemPress && onItemPress(item.id)}
                  >
                    <Ionicons name="eye" size={16} color={theme.colors.primary} />
                    <Text style={styles.viewText}>Details</Text>
                  </TouchableOpacity>
                </>
              )}

              {item.status === 'under_review' && (
                <>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.resolveButton]}
                    onPress={() => handleResolve(item.id)}
                  >
                    <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Mark Resolved</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.detailsButton]}
                    onPress={() => onItemPress && onItemPress(item.id)}
                  >
                    <Ionicons name="document-text" size={16} color={theme.colors.primary} />
                    <Text style={styles.detailsText}>Add Details</Text>
                  </TouchableOpacity>
                </>
              )}

              {item.status === 'resolved' && (
                <View style={styles.resolvedSection}>
                  <Ionicons name="checkmark-done-circle" size={18} color="#10B981" />
                  <Text style={styles.resolvedText}>Issue Resolved</Text>
                </View>
              )}
            </View>
          </View>
        ))}
      </View>

      {discrepancies.length > maxItems && (
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All Discrepancies ({discrepancies.length})</Text>
          <Ionicons name="chevron-forward" size={16} color={theme.colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  headerStats: {
    alignItems: 'center',
  },
  headerStat: {
    alignItems: 'center',
  },
  headerStatNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  headerStatLabel: {
    fontSize: 12,
    color: theme.colors.text.secondary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  discrepancyList: {
    gap: theme.spacing.md,
  },
  discrepancyItem: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  highPriorityItem: {
    borderColor: '#EF4444',
    borderWidth: 1.5,
    backgroundColor: '#EF444410',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  studentId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  gradeComparison: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.sm,
  },
  gradeBox: {
    alignItems: 'center',
    flex: 1,
  },
  gradeLabel: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginBottom: 4,
  },
  currentGrade: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  expectedGrade: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#10B981',
  },
  arrowIcon: {
    marginHorizontal: theme.spacing.sm,
  },
  itemDetails: {
    marginBottom: theme.spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginLeft: 6,
    marginRight: 4,
  },
  detailValue: {
    fontSize: 11,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  reportedBy: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
  },
  reportedByText: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginLeft: 4,
  },
  reviewInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: '#3B82F620',
    borderRadius: theme.borderRadius.sm,
  },
  reviewInfoText: {
    fontSize: 11,
    color: '#3B82F6',
    fontWeight: '600',
    marginLeft: 4,
  },
  resolvedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
  },
  resolvedInfoText: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 4,
  },
  itemActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    flex: 1,
  },
  reviewButton: {
    backgroundColor: '#3B82F6',
  },
  resolveButton: {
    backgroundColor: '#10B981',
  },
  viewButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  detailsButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  viewText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  detailsText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  resolvedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
    flex: 1,
    justifyContent: 'center',
  },
  resolvedText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  viewAllText: {
    color: theme.colors.primary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginRight: 4,
  },
});

export default ResultDiscrepancyQueue;