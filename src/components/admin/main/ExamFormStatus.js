// src/components/admin/main/ExamFormStatus.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../styles/theme';

const ExamFormStatus = ({ onViewAll }) => {
  const stats = {
    total: 342,
    pending: 45,
    approved: 267,
    rejected: 18,
    processed: 12,
    revenue: 825500
  };

  const recentSubmissions = [
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      status: 'approved',
      feePaid: true,
      submittedDate: '2024-03-15',
      amount: 2500
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      status: 'pending',
      feePaid: false,
      submittedDate: '2024-03-14',
      amount: 3000
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      status: 'processed',
      feePaid: true,
      submittedDate: '2024-03-13',
      amount: 2000
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      status: 'rejected',
      feePaid: true,
      submittedDate: '2024-03-12',
      amount: 2200
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'approved': return theme.colors.status.success;
      case 'rejected': return theme.colors.status.error;
      case 'processed': return '#8B5CF6';
      default: return theme.colors.text.muted;
    }
  };

  const getFeeColor = (paid) => {
    return paid ? '#10B981' : '#EF4444';
  };

  const StatusPill = ({ status, count }) => (
    <View style={[styles.statusPill, { backgroundColor: `${getStatusColor(status)}20` }]}>
      <View style={[styles.statusDot, { backgroundColor: getStatusColor(status) }]} />
      <Text style={[styles.statusPillText, { color: getStatusColor(status) }]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Text>
      <Text style={styles.statusCount}>{count}</Text>
    </View>
  );

  const ProgressBar = ({ percentage, color }) => (
    <View style={styles.progressContainer}>
      <View style={[styles.progressBar, { width: `${percentage}%`, backgroundColor: color }]} />
    </View>
  );

  const calculatePercentage = (value) => {
    return (value / stats.total) * 100;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Exam Forms Overview</Text>
          <Text style={styles.subtitle}>Current semester form submissions</Text>
        </View>
        <View style={styles.revenueBadge}>
          <Ionicons name="cash" size={20} color="#FFFFFF" />
          <Text style={styles.revenueText}>₹{stats.revenue.toLocaleString()}</Text>
        </View>
      </View>

      {/* Main Stats */}
      <View style={styles.mainStats}>
        <View style={styles.totalCard}>
          <Text style={styles.totalNumber}>{stats.total}</Text>
          <Text style={styles.totalLabel}>Total Forms</Text>
          <Text style={styles.totalSubtext}>Current Semester</Text>
        </View>
        
        <View style={styles.detailedStats}>
          <StatusPill status="pending" count={stats.pending} />
          <StatusPill status="approved" count={stats.approved} />
          <StatusPill status="processed" count={stats.processed} />
          <StatusPill status="rejected" count={stats.rejected} />
        </View>
      </View>

      {/* Progress Visualization */}
      <View style={styles.progressSection}>
        <View style={styles.progressItem}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Approved</Text>
            <Text style={styles.progressPercentage}>
              {calculatePercentage(stats.approved).toFixed(1)}%
            </Text>
          </View>
          <ProgressBar 
            percentage={calculatePercentage(stats.approved)} 
            color="#10B981"
          />
        </View>
        
        <View style={styles.progressItem}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Pending</Text>
            <Text style={styles.progressPercentage}>
              {calculatePercentage(stats.pending).toFixed(1)}%
            </Text>
          </View>
          <ProgressBar 
            percentage={calculatePercentage(stats.pending)} 
            color={theme.colors.status.warning}
          />
        </View>
      </View>

      {/* Recent Submissions */}
      <View style={styles.recentSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Submissions</Text>
          <TouchableOpacity onPress={onViewAll} style={styles.viewAllButton}>
            <Text style={styles.viewAllButtonText}>View All</Text>
            <Ionicons name="arrow-forward" size={16} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.submissionsList}>
          {recentSubmissions.map((submission) => (
            <View key={submission.id} style={styles.submissionItem}>
              <View style={styles.submissionHeader}>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>{submission.studentName}</Text>
                  <Text style={styles.studentId}>{submission.studentId}</Text>
                </View>
                <View style={styles.submissionStatus}>
                  <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(submission.status) }]} />
                  <Text style={[styles.statusText, { color: getStatusColor(submission.status) }]}>
                    {submission.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.submissionDetails}>
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <Ionicons name="calendar" size={14} color={theme.colors.text.muted} />
                    <Text style={styles.detailText}>{submission.submittedDate}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="cash" size={14} color={getFeeColor(submission.feePaid)} />
                    <Text style={[styles.detailText, { color: getFeeColor(submission.feePaid) }]}>
                      ₹{submission.amount} • {submission.feePaid ? 'Paid' : 'Unpaid'}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.submissionActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>View Form</Text>
                </TouchableOpacity>
                {submission.status === 'pending' && (
                  <TouchableOpacity style={[styles.actionButton, styles.quickApproveButton]}>
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    <Text style={styles.quickApproveText}>Quick Approve</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#3B82F6' }]}>
            <Ionicons name="document-text" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.quickActionText}>Bulk Approve</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#10B981' }]}>
            <Ionicons name="download" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.quickActionText}>Export Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <View style={[styles.quickActionIcon, { backgroundColor: '#8B5CF6' }]}>
            <Ionicons name="notifications" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.quickActionText}>Send Reminders</Text>
        </TouchableOpacity>
      </View>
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
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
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
  revenueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.round,
    gap: 6,
  },
  revenueText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  mainStats: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  totalCard: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  totalLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  totalSubtext: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  detailedStats: {
    flex: 2,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.round,
    minWidth: '45%',
    marginBottom: theme.spacing.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
  },
  statusCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
  },
  progressSection: {
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  progressItem: {
    gap: theme.spacing.xs,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  progressPercentage: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: 'bold',
  },
  progressContainer: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  recentSection: {
    marginBottom: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
    color: theme.colors.text.primary,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
    marginRight: 4,
  },
  submissionsList: {
    gap: theme.spacing.sm,
  },
  submissionItem: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
  },
  submissionHeader: {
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
  submissionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  submissionDetails: {
    marginBottom: theme.spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: theme.colors.text.muted,
  },
  submissionActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  actionButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.sm,
  },
  actionText: {
    fontSize: 12,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  quickApproveButton: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  quickApproveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  quickActionButton: {
    flex: 1,
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    gap: theme.spacing.sm,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ExamFormStatus;