// src/screens/admin/main/ResultDiscrepancyScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';

const ResultDiscrepancyScreen = () => {
  const [discrepancies, setDiscrepancies] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      semester: '4th',
      course: 'B.Tech CSE',
      subject: 'Data Structures',
      examYear: '2023',
      reportedDate: '2024-03-15',
      issueType: 'grade_calculation',
      currentGrade: 'B+',
      expectedGrade: 'A-',
      discrepancyType: 'grade',
      status: 'pending',
      priority: 'high',
      description: 'Marks in final exam do not match calculated grade. Should be 85 but shows 78.',
      attachments: 3
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      semester: '6th',
      course: 'B.Tech IT',
      subject: 'Operating Systems',
      examYear: '2023',
      reportedDate: '2024-03-14',
      issueType: 'missing_marks',
      currentGrade: 'NA',
      expectedGrade: 'B',
      discrepancyType: 'marks',
      status: 'in_progress',
      priority: 'medium',
      description: 'Internal assessment marks not included in final grade calculation.',
      attachments: 2
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      semester: '8th',
      course: 'B.Tech CSE',
      subject: 'Machine Learning',
      examYear: '2024',
      reportedDate: '2024-03-13',
      issueType: 'wrong_subject',
      currentGrade: 'C+',
      expectedGrade: 'NA',
      discrepancyType: 'subject',
      status: 'resolved',
      priority: 'low',
      description: 'Subject incorrectly assigned to student. Should be Deep Learning, not ML.',
      attachments: 1,
      resolution: 'Subject corrected. Marks transferred to correct subject.',
      resolvedDate: '2024-03-18',
      resolvedBy: 'Dr. Sharma'
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      semester: '2nd',
      course: 'B.Sc Physics',
      subject: 'Physics',
      examYear: '2024',
      reportedDate: '2024-03-12',
      issueType: 'attendance_mismatch',
      currentGrade: 'F',
      expectedGrade: 'B',
      discrepancyType: 'attendance',
      status: 'rejected',
      priority: 'medium',
      description: 'Attendance shows 65% but actual attendance is 78%. Affecting final grade.',
      attachments: 4,
      rejectionReason: 'Attendance records verified. No discrepancy found.'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [resolution, setResolution] = useState('');

  const filteredIssues = filter === 'all' 
    ? discrepancies 
    : discrepancies.filter(issue => issue.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'in_progress': return theme.colors.status.info;
      case 'resolved': return theme.colors.status.success;
      case 'rejected': return theme.colors.status.error;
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

  const getIssueTypeColor = (type) => {
    switch (type) {
      case 'grade': return '#8B5CF6';
      case 'marks': return '#3B82F6';
      case 'subject': return '#10B981';
      case 'attendance': return '#F59E0B';
      default: return theme.colors.text.muted;
    }
  };

  const handleStartInvestigation = (issueId) => {
    setDiscrepancies(prev => prev.map(issue =>
      issue.id === issueId ? { ...issue, status: 'in_progress' } : issue
    ));
  };

  const handleResolve = (issueId) => {
    if (resolution.trim() && selectedIssue) {
      setDiscrepancies(prev => prev.map(issue =>
        issue.id === issueId ? { 
          ...issue, 
          status: 'resolved',
          resolution: resolution,
          resolvedDate: new Date().toISOString().split('T')[0],
          resolvedBy: 'Admin User' // This would come from auth context
        } : issue
      ));
      setResolution('');
      setModalVisible(false);
    }
  };

  const handleReject = (issueId) => {
    setDiscrepancies(prev => prev.map(issue =>
      issue.id === issueId ? { 
        ...issue, 
        status: 'rejected',
        rejectionReason: 'Investigation complete. No discrepancy found.'
      } : issue
    ));
  };

  const openResolveModal = (issue) => {
    setSelectedIssue(issue);
    setModalVisible(true);
  };

  const stats = {
    total: discrepancies.length,
    pending: discrepancies.filter(d => d.status === 'pending').length,
    resolved: discrepancies.filter(d => d.status === 'resolved').length,
    highPriority: discrepancies.filter(d => d.priority === 'high').length,
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Result Discrepancy Management</Text>
        <Text style={styles.subtitle}>Investigate and resolve grade/result issues</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total Issues</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.resolved}</Text>
          <Text style={styles.statLabel}>Resolved</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#EF4444' }]}>{stats.highPriority}</Text>
          <Text style={styles.statLabel}>High Priority</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['all', 'pending', 'in_progress', 'resolved', 'rejected'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterTab, filter === status && styles.filterTabActive]}
            onPress={() => setFilter(status)}
          >
            <Text style={[styles.filterText, filter === status && styles.filterTextActive]}>
              {status === 'all' ? 'All' : status.replace('_', ' ').toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Discrepancy List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredIssues.map((issue) => (
          <View key={issue.id} style={[globalStyles.card, styles.issueCard]}>
            <View style={styles.issueHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{issue.studentName}</Text>
                <Text style={styles.studentId}>{issue.studentId}</Text>
              </View>
              <View style={styles.headerRight}>
                <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(issue.status)}20` }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(issue.status) }]}>
                    {issue.status.replace('_', ' ').toUpperCase()}
                  </Text>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: `${getPriorityColor(issue.priority)}20` }]}>
                  <Ionicons name="flag" size={12} color={getPriorityColor(issue.priority)} />
                  <Text style={[styles.priorityText, { color: getPriorityColor(issue.priority) }]}>
                    {issue.priority.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.issueDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="book" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Subject:</Text>
                  <Text style={styles.detailValue}>{issue.subject}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="school" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Semester:</Text>
                  <Text style={styles.detailValue}>{issue.semester}</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Exam Year:</Text>
                  <Text style={styles.detailValue}>{issue.examYear}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="warning" size={16} color={getIssueTypeColor(issue.discrepancyType)} />
                  <Text style={[styles.issueTypeText, { color: getIssueTypeColor(issue.discrepancyType) }]}>
                    {issue.discrepancyType.toUpperCase()} ISSUE
                  </Text>
                </View>
              </View>

              <View style={styles.gradeComparison}>
                <View style={styles.gradeCard}>
                  <Text style={styles.gradeLabel}>Current Grade</Text>
                  <Text style={styles.currentGrade}>{issue.currentGrade}</Text>
                </View>
                <Ionicons name="arrow-forward" size={20} color={theme.colors.text.muted} style={styles.arrowIcon} />
                <View style={styles.gradeCard}>
                  <Text style={styles.gradeLabel}>Expected Grade</Text>
                  <Text style={styles.expectedGrade}>{issue.expectedGrade}</Text>
                </View>
              </View>

              <View style={styles.descriptionSection}>
                <Text style={styles.descriptionLabel}>Issue Description:</Text>
                <Text style={styles.descriptionText}>{issue.description}</Text>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="calendar-outline" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.infoText}>Reported: {issue.reportedDate}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Ionicons name="attach" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.infoText}>{issue.attachments} attachment(s)</Text>
                </View>
              </View>

              {issue.resolution && issue.status === 'resolved' && (
                <View style={styles.resolutionSection}>
                  <Text style={styles.resolutionLabel}>Resolution:</Text>
                  <Text style={styles.resolutionText}>{issue.resolution}</Text>
                  <View style={styles.resolutionMeta}>
                    <Text style={styles.resolutionMetaText}>
                      Resolved by {issue.resolvedBy} on {issue.resolvedDate}
                    </Text>
                  </View>
                </View>
              )}

              {issue.rejectionReason && issue.status === 'rejected' && (
                <View style={styles.rejectionSection}>
                  <Text style={styles.rejectionLabel}>Rejection Reason:</Text>
                  <Text style={styles.rejectionText}>{issue.rejectionReason}</Text>
                </View>
              )}
            </View>

            <View style={styles.issueActions}>
              <View style={styles.attachmentButtons}>
                <TouchableOpacity style={styles.attachmentButton}>
                  <Ionicons name="eye" size={16} color={theme.colors.primary} />
                  <Text style={styles.attachmentButtonText}>View Attachments</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.attachmentButton}>
                  <Ionicons name="download" size={16} color={theme.colors.primary} />
                  <Text style={styles.attachmentButtonText}>Download All</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.actionButtons}>
                {issue.status === 'pending' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.investigateButton]}
                      onPress={() => handleStartInvestigation(issue.id)}
                    >
                      <Ionicons name="search" size={16} color="#FFFFFF" />
                      <Text style={styles.actionButtonText}>Start Investigation</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.viewButton]}
                    >
                      <Ionicons name="document" size={16} color={theme.colors.primary} />
                      <Text style={styles.viewText}>View Details</Text>
                    </TouchableOpacity>
                  </>
                )}

                {issue.status === 'in_progress' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.resolveButton]}
                      onPress={() => openResolveModal(issue)}
                    >
                      <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                      <Text style={styles.actionButtonText}>Mark as Resolved</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.rejectButton]}
                      onPress={() => handleReject(issue.id)}
                    >
                      <Ionicons name="close-circle" size={16} color="#FFFFFF" />
                      <Text style={styles.actionButtonText}>Reject Issue</Text>
                    </TouchableOpacity>
                  </>
                )}

                {issue.status === 'resolved' && (
                  <View style={styles.resolvedSection}>
                    <Ionicons name="checkmark-done-circle" size={20} color="#10B981" />
                    <Text style={styles.resolvedText}>Issue Resolved</Text>
                  </View>
                )}

                {issue.status === 'rejected' && (
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.reopenButton]}
                    onPress={() => handleStartInvestigation(issue.id)}
                  >
                    <Ionicons name="refresh" size={16} color="#3B82F6" />
                    <Text style={styles.reopenText}>Re-open Case</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        ))}

        {filteredIssues.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-circle-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No discrepancy issues</Text>
            <Text style={styles.emptySubtitle}>
              {filter === 'all' ? 'No discrepancy reports found' : `No ${filter} issues`}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Resolution Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Mark Issue as Resolved</Text>
            <Text style={styles.modalSubtitle}>
              {selectedIssue && `${selectedIssue.studentName} - ${selectedIssue.subject}`}
            </Text>
            
            <Text style={styles.inputLabel}>Resolution Details *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter how the issue was resolved..."
              placeholderTextColor={theme.colors.text.muted}
              multiline
              numberOfLines={6}
              value={resolution}
              onChangeText={setResolution}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setModalVisible(false);
                  setResolution('');
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={() => selectedIssue && handleResolve(selectedIssue.id)}
                disabled={!resolution.trim()}
              >
                <Text style={styles.confirmText}>Mark Resolved</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  statsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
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
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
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
  issueDetails: {
    marginBottom: theme.spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
    marginRight: 4,
  },
  detailValue: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  issueTypeText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  gradeComparison: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
  },
  gradeCard: {
    alignItems: 'center',
    flex: 1,
  },
  gradeLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.xs,
  },
  currentGrade: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  expectedGrade: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
  },
  arrowIcon: {
    marginHorizontal: theme.spacing.lg,
  },
  descriptionSection: {
    marginBottom: theme.spacing.md,
  },
  descriptionLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
  },
  descriptionText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
  },
  resolutionSection: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.md,
  },
  resolutionLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: '#10B981',
    marginBottom: theme.spacing.xs,
    fontWeight: 'bold',
  },
  resolutionText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 20,
    marginBottom: theme.spacing.xs,
  },
  resolutionMeta: {
    borderTopWidth: 1,
    borderTopColor: '#10B98140',
    paddingTop: theme.spacing.xs,
  },
  resolutionMetaText: {
    fontSize: 11,
    color: '#10B981',
    fontStyle: 'italic',
  },
  rejectionSection: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: '#EF444420',
    borderRadius: theme.borderRadius.md,
  },
  rejectionLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: '#EF4444',
    marginBottom: theme.spacing.xs,
    fontWeight: 'bold',
  },
  rejectionText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 20,
  },
  issueActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
  },
  attachmentButtons: {
    flexDirection: 'row',
  },
  attachmentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    marginRight: theme.spacing.sm,
  },
  attachmentButtonText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '600',
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.sm,
  },
  investigateButton: {
    backgroundColor: '#3B82F6',
  },
  resolveButton: {
    backgroundColor: '#10B981',
  },
  rejectButton: {
    backgroundColor: '#EF4444',
  },
  viewButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  reopenButton: {
    borderWidth: 1,
    borderColor: '#3B82F6',
    backgroundColor: `${'#3B82F6'}10`,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  viewText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  reopenText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  resolvedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
  },
  resolvedText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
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
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  modalSubtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.lg,
  },
  inputLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: theme.spacing.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: theme.spacing.sm,
  },
  modalButton: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    minWidth: 120,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  confirmButton: {
    backgroundColor: '#10B981',
  },
  cancelText: {
    color: theme.colors.text.primary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
});

export default ResultDiscrepancyScreen;