// src/components/admin/main/IssueQueue.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../styles/theme';

const IssueQueue = ({ onItemPress, maxItems = 4 }) => {
  const [issues, setIssues] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      issueType: 'Fee Payment Issue',
      category: 'finance',
      priority: 'urgent',
      status: 'pending',
      reportedDate: '2024-03-15',
      description: 'Fee payment not reflecting in system despite transaction success.',
      assignedTo: 'Not Assigned',
      escalationLevel: 1
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      issueType: 'Attendance Mismatch',
      category: 'academics',
      priority: 'high',
      status: 'in_progress',
      reportedDate: '2024-03-14',
      description: 'Attendance shows 68% but actual attendance is 78%',
      assignedTo: 'Dr. Sharma',
      escalationLevel: 2,
      dueDate: '2024-03-18'
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      issueType: 'Course Registration Error',
      category: 'registration',
      priority: 'medium',
      status: 'pending',
      reportedDate: '2024-03-13',
      description: 'Cannot register for elective course due to system error',
      assignedTo: 'Not Assigned',
      escalationLevel: 1
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      issueType: 'Scholarship Delay',
      category: 'finance',
      priority: 'high',
      status: 'pending',
      reportedDate: '2024-03-12',
      description: 'Scholarship amount not disbursed for current semester',
      assignedTo: 'Not Assigned',
      escalationLevel: 3
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [assignModalVisible, setAssignModalVisible] = useState(false);
  const [assignTo, setAssignTo] = useState('');

  const filteredIssues = filter === 'all' 
    ? issues 
    : filter === 'pending' 
      ? issues.filter(issue => issue.status === 'pending')
      : issues.filter(issue => issue.priority === filter);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'medium': return '#3B82F6';
      case 'low': return '#10B981';
      default: return theme.colors.text.muted;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'finance': return '#10B981';
      case 'academics': return '#8B5CF6';
      case 'registration': return '#3B82F6';
      case 'infrastructure': return '#F59E0B';
      default: return theme.colors.text.muted;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'in_progress': return theme.colors.status.info;
      case 'resolved': return theme.colors.status.success;
      default: return theme.colors.text.muted;
    }
  };

  const handleAssign = (issueId) => {
    if (assignTo.trim()) {
      setIssues(prev => prev.map(issue =>
        issue.id === issueId ? { 
          ...issue, 
          assignedTo: assignTo,
          status: 'in_progress'
        } : issue
      ));
      setAssignTo('');
      setAssignModalVisible(false);
    }
  };

  const handleResolve = (issueId) => {
    setIssues(prev => prev.map(issue =>
      issue.id === issueId ? { ...issue, status: 'resolved' } : issue
    ));
  };

  const handleEscalate = (issueId) => {
    setIssues(prev => prev.map(issue =>
      issue.id === issueId ? { 
        ...issue, 
        escalationLevel: Math.min(issue.escalationLevel + 1, 3)
      } : issue
    ));
  };

  const openAssignModal = (issue) => {
    setSelectedIssue(issue);
    setAssignModalVisible(true);
  };

  const displayedIssues = filteredIssues.slice(0, maxItems);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Issue Management Queue</Text>
          <Text style={styles.subtitle}>Assign and track student issues</Text>
        </View>
        <View style={styles.headerStats}>
          <View style={styles.headerStat}>
            <Text style={[styles.headerStatNumber, { color: '#EF4444' }]}>
              {issues.filter(i => i.priority === 'urgent').length}
            </Text>
            <Text style={styles.headerStatLabel}>Urgent</Text>
          </View>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['all', 'urgent', 'high', 'pending'].map((filterType) => (
          <TouchableOpacity
            key={filterType}
            style={[styles.filterTab, filter === filterType && styles.filterTabActive]}
            onPress={() => setFilter(filterType)}
          >
            <Text style={[styles.filterText, filter === filterType && styles.filterTextActive]}>
              {filterType === 'all' ? 'All' : filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Issues List */}
      <View style={styles.issuesList}>
        {displayedIssues.map((issue) => (
          <View key={issue.id} style={[styles.issueItem, issue.priority === 'urgent' && styles.urgentIssue]}>
            <View style={styles.issueHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{issue.studentName}</Text>
                <Text style={styles.studentId}>{issue.studentId}</Text>
              </View>
              <View style={styles.headerBadges}>
                <View style={[styles.priorityBadge, { backgroundColor: `${getPriorityColor(issue.priority)}20` }]}>
                  <Text style={[styles.priorityText, { color: getPriorityColor(issue.priority) }]}>
                    {issue.priority.toUpperCase()}
                  </Text>
                </View>
                <View style={[styles.categoryBadge, { backgroundColor: `${getCategoryColor(issue.category)}20` }]}>
                  <Text style={[styles.categoryText, { color: getCategoryColor(issue.category) }]}>
                    {issue.category.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.issueDetails}>
              <Text style={styles.issueType}>{issue.issueType}</Text>
              <Text style={styles.issueDescription}>{issue.description}</Text>
              
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="calendar" size={12} color={theme.colors.text.muted} />
                  <Text style={styles.infoText}>Reported: {issue.reportedDate}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Ionicons name="person" size={12} color={theme.colors.text.muted} />
                  <Text style={styles.infoText}>Assigned: {issue.assignedTo}</Text>
                </View>
              </View>

              {issue.dueDate && (
                <View style={styles.dueDateSection}>
                  <Ionicons name="time" size={12} color="#EF4444" />
                  <Text style={styles.dueDateText}>Due: {issue.dueDate}</Text>
                </View>
              )}

              <View style={styles.escalationSection}>
                <Text style={styles.escalationLabel}>Escalation Level:</Text>
                <View style={styles.escalationDots}>
                  {[1, 2, 3].map((level) => (
                    <View 
                      key={level}
                      style={[
                        styles.escalationDot,
                        level <= issue.escalationLevel && styles.escalationDotActive,
                        level <= issue.escalationLevel && { backgroundColor: getPriorityColor(issue.priority) }
                      ]}
                    />
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.issueActions}>
              {issue.status === 'pending' && (
                <>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.assignButton]}
                    onPress={() => openAssignModal(issue)}
                  >
                    <Ionicons name="person-add" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Assign</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.escalateButton]}
                    onPress={() => handleEscalate(issue.id)}
                  >
                    <Ionicons name="arrow-up" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Escalate</Text>
                  </TouchableOpacity>
                </>
              )}

              {issue.status === 'in_progress' && (
                <>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.resolveButton]}
                    onPress={() => handleResolve(issue.id)}
                  >
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Resolve</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.viewButton]}
                    onPress={() => onItemPress && onItemPress(issue.id)}
                  >
                    <Ionicons name="eye" size={16} color={theme.colors.primary} />
                    <Text style={styles.viewText}>View</Text>
                  </TouchableOpacity>
                </>
              )}

              {issue.status === 'resolved' && (
                <View style={styles.resolvedSection}>
                  <Ionicons name="checkmark-done-circle" size={18} color="#10B981" />
                  <Text style={styles.resolvedText}>Resolved</Text>
                </View>
              )}
            </View>
          </View>
        ))}
      </View>

      {issues.length > maxItems && (
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All Issues ({issues.length})</Text>
          <Ionicons name="chevron-forward" size={16} color={theme.colors.primary} />
        </TouchableOpacity>
      )}

      {/* Assign Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={assignModalVisible}
        onRequestClose={() => setAssignModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Assign Issue</Text>
            <Text style={styles.modalSubtitle}>
              {selectedIssue && `${selectedIssue.studentName} - ${selectedIssue.issueType}`}
            </Text>
            
            <Text style={styles.inputLabel}>Assign To *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter staff name or department..."
              placeholderTextColor={theme.colors.text.muted}
              value={assignTo}
              onChangeText={setAssignTo}
            />
            
            <View style={styles.suggestions}>
              <Text style={styles.suggestionsLabel}>Suggestions:</Text>
              <View style={styles.suggestionChips}>
                {['Dr. Sharma', 'Finance Dept', 'Academic Dept', 'IT Support'].map((suggestion) => (
                  <TouchableOpacity
                    key={suggestion}
                    style={styles.suggestionChip}
                    onPress={() => setAssignTo(suggestion)}
                  >
                    <Text style={styles.suggestionText}>{suggestion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setAssignModalVisible(false);
                  setAssignTo('');
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={() => selectedIssue && handleAssign(selectedIssue.id)}
                disabled={!assignTo.trim()}
              >
                <Text style={styles.confirmText}>Assign & Start</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Import ScrollView at the top if not already
import { ScrollView } from 'react-native';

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
  filterContainer: {
    marginBottom: theme.spacing.md,
  },
  filterTab: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.background,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterTabActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  filterText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  issuesList: {
    gap: theme.spacing.md,
  },
  issueItem: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  urgentIssue: {
    borderColor: '#EF4444',
    borderWidth: 1.5,
    backgroundColor: '#EF444410',
  },
  issueHeader: {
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
  headerBadges: {
    alignItems: 'flex-end',
    gap: 4,
  },
  priorityBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  priorityText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  categoryBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  categoryText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  issueDetails: {
    marginBottom: theme.spacing.sm,
  },
  issueType: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  issueDescription: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    lineHeight: 16,
    marginBottom: theme.spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginLeft: 4,
  },
  dueDateSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: '#EF444420',
    borderRadius: theme.borderRadius.sm,
  },
  dueDateText: {
    fontSize: 11,
    color: '#EF4444',
    fontWeight: '600',
    marginLeft: 4,
  },
  escalationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  escalationLabel: {
    fontSize: 11,
    color: theme.colors.text.muted,
  },
  escalationDots: {
    flexDirection: 'row',
    gap: 4,
  },
  escalationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.border,
  },
  escalationDotActive: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  issueActions: {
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
  assignButton: {
    backgroundColor: '#3B82F6',
  },
  escalateButton: {
    backgroundColor: '#EF4444',
  },
  resolveButton: {
    backgroundColor: '#10B981',
  },
  viewButton: {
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
    marginBottom: theme.spacing.lg,
  },
  suggestions: {
    marginBottom: theme.spacing.lg,
  },
  suggestionsLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.sm,
    fontWeight: '600',
  },
  suggestionChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  suggestionChip: {
    backgroundColor: theme.colors.primary + '20',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
  },
  suggestionText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.primary,
    fontWeight: '600',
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
    backgroundColor: '#3B82F6',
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

export default IssueQueue;