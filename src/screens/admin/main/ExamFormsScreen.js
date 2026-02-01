// src/screens/admin/main/ExamFormsScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';

const ExamFormsScreen = () => {
  const [examForms, setExamForms] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      semester: '4th',
      course: 'B.Tech CSE',
      examType: 'Regular',
      subjects: ['Data Structures', 'Algorithms', 'Database Systems'],
      submittedDate: '2024-03-15',
      paymentStatus: 'paid',
      formStatus: 'pending',
      feeAmount: 2500,
      dueDate: '2024-03-25'
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      semester: '6th',
      course: 'B.Tech IT',
      examType: 'Backlog',
      subjects: ['Operating Systems', 'Computer Networks'],
      submittedDate: '2024-03-14',
      paymentStatus: 'unpaid',
      formStatus: 'approved',
      feeAmount: 3000,
      dueDate: '2024-03-24'
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      semester: '8th',
      course: 'B.Tech CSE',
      examType: 'Improvement',
      subjects: ['Artificial Intelligence', 'Machine Learning'],
      submittedDate: '2024-03-13',
      paymentStatus: 'paid',
      formStatus: 'rejected',
      feeAmount: 2000,
      dueDate: '2024-03-23',
      rejectionReason: 'Incomplete course fee payment'
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      semester: '2nd',
      course: 'B.Sc Physics',
      examType: 'Regular',
      subjects: ['Physics', 'Mathematics', 'Chemistry'],
      submittedDate: '2024-03-12',
      paymentStatus: 'paid',
      formStatus: 'processed',
      feeAmount: 2200,
      dueDate: '2024-03-22'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [selectedForm, setSelectedForm] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [remarks, setRemarks] = useState('');

  const filteredForms = filter === 'all' 
    ? examForms 
    : examForms.filter(form => form.formStatus === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'approved': return theme.colors.status.success;
      case 'rejected': return theme.colors.status.error;
      case 'processed': return theme.colors.status.info;
      default: return theme.colors.text.muted;
    }
  };

  const getPaymentColor = (status) => {
    switch (status) {
      case 'paid': return '#10B981';
      case 'unpaid': return '#EF4444';
      default: return theme.colors.text.muted;
    }
  };

  const handleApprove = (formId) => {
    setExamForms(prev => prev.map(form =>
      form.id === formId ? { ...form, formStatus: 'approved' } : form
    ));
  };

  const handleReject = (formId) => {
    if (remarks.trim()) {
      setExamForms(prev => prev.map(form =>
        form.id === formId ? { ...form, formStatus: 'rejected', rejectionReason: remarks } : form
      ));
      setRemarks('');
      setModalVisible(false);
    }
  };

  const handleProcess = (formId) => {
    setExamForms(prev => prev.map(form =>
      form.id === formId ? { ...form, formStatus: 'processed' } : form
    ));
  };

  const openRejectModal = (form) => {
    setSelectedForm(form);
    setModalVisible(true);
  };

  const totalRevenue = examForms
    .filter(form => form.paymentStatus === 'paid')
    .reduce((sum, form) => sum + form.feeAmount, 0);

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Exam Forms Management</Text>
        <Text style={styles.subtitle}>Review and process examination forms</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{examForms.length}</Text>
          <Text style={styles.statLabel}>Total Forms</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {examForms.filter(f => f.formStatus === 'pending').length}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {examForms.filter(f => f.paymentStatus === 'paid').length}
          </Text>
          <Text style={styles.statLabel}>Paid</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>₹{totalRevenue.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Revenue</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['all', 'pending', 'approved', 'rejected', 'processed'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterTab, filter === status && styles.filterTabActive]}
            onPress={() => setFilter(status)}
          >
            <Text style={[styles.filterText, filter === status && styles.filterTextActive]}>
              {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Exam Forms List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredForms.map((form) => (
          <View key={form.id} style={[globalStyles.card, styles.formCard]}>
            <View style={styles.formHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{form.studentName}</Text>
                <Text style={styles.studentId}>{form.studentId}</Text>
              </View>
              <View style={styles.headerRight}>
                <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(form.formStatus)}20` }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(form.formStatus) }]}>
                    {form.formStatus.toUpperCase()}
                  </Text>
                </View>
                <View style={[styles.paymentBadge, { backgroundColor: `${getPaymentColor(form.paymentStatus)}20` }]}>
                  <Text style={[styles.paymentText, { color: getPaymentColor(form.paymentStatus) }]}>
                    {form.paymentStatus.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.formDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="school" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Course:</Text>
                  <Text style={styles.detailValue}>{form.course}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="layers" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Semester:</Text>
                  <Text style={styles.detailValue}>{form.semester}</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="document-text" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Exam Type:</Text>
                  <Text style={styles.detailValue}>{form.examType}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Due Date:</Text>
                  <Text style={styles.detailValue}>{form.dueDate}</Text>
                </View>
              </View>

              <View style={styles.subjectsSection}>
                <Text style={styles.subjectsLabel}>Subjects:</Text>
                <View style={styles.subjectsList}>
                  {form.subjects.map((subject, index) => (
                    <View key={index} style={styles.subjectChip}>
                      <Text style={styles.subjectText}>{subject}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.feeSection}>
                <View style={styles.feeInfo}>
                  <Ionicons name="cash" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.feeLabel}>Fee Amount:</Text>
                  <Text style={styles.feeAmount}>₹{form.feeAmount}</Text>
                </View>
                <Text style={styles.submittedDate}>Submitted: {form.submittedDate}</Text>
              </View>

              {form.rejectionReason && form.formStatus === 'rejected' && (
                <View style={styles.rejectionSection}>
                  <Text style={styles.rejectionLabel}>Rejection Reason:</Text>
                  <Text style={styles.rejectionText}>{form.rejectionReason}</Text>
                </View>
              )}
            </View>

            <View style={styles.formActions}>
              {form.formStatus === 'pending' && (
                <>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.approveButton]}
                    onPress={() => handleApprove(form.id)}
                  >
                    <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Approve</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.rejectButton]}
                    onPress={() => openRejectModal(form)}
                  >
                    <Ionicons name="close-circle" size={16} color="#FFFFFF" />
                    <Text style={styles.actionButtonText}>Reject</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.viewButton]}
                  >
                    <Ionicons name="eye" size={16} color={theme.colors.primary} />
                    <Text style={styles.viewText}>View Form</Text>
                  </TouchableOpacity>
                </>
              )}

              {form.formStatus === 'approved' && (
                <TouchableOpacity 
                  style={[styles.actionButton, styles.processButton]}
                  onPress={() => handleProcess(form.id)}
                >
                  <Ionicons name="arrow-forward-circle" size={16} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Process for Exam</Text>
                </TouchableOpacity>
              )}

              {form.formStatus === 'processed' && (
                <View style={styles.processedSection}>
                  <Ionicons name="checkmark-done" size={20} color="#10B981" />
                  <Text style={styles.processedText}>Processed for Examination</Text>
                </View>
              )}

              {form.formStatus === 'rejected' && (
                <TouchableOpacity 
                  style={[styles.actionButton, styles.reviewButton]}
                  onPress={() => handleApprove(form.id)}
                >
                  <Ionicons name="refresh" size={16} color="#3B82F6" />
                  <Text style={styles.reviewText}>Re-evaluate</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}

        {filteredForms.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No exam forms found</Text>
            <Text style={styles.emptySubtitle}>
              {filter === 'all' ? 'No exam forms submitted yet' : `No ${filter} forms`}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Rejection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Reject Exam Form</Text>
            <Text style={styles.modalSubtitle}>
              {selectedForm && `Student: ${selectedForm.studentName} (${selectedForm.studentId})`}
            </Text>
            
            <Text style={styles.inputLabel}>Reason for rejection *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter rejection reason..."
              placeholderTextColor={theme.colors.text.muted}
              multiline
              numberOfLines={4}
              value={remarks}
              onChangeText={setRemarks}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setModalVisible(false);
                  setRemarks('');
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmRejectButton]}
                onPress={() => selectedForm && handleReject(selectedForm.id)}
                disabled={!remarks.trim()}
              >
                <Text style={styles.confirmText}>Confirm Reject</Text>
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
  formCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  formHeader: {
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
  paymentBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  paymentText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  formDetails: {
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
  subjectsSection: {
    marginVertical: theme.spacing.sm,
  },
  subjectsLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
  },
  subjectsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  subjectChip: {
    backgroundColor: theme.colors.primary + '20',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.xs,
    marginBottom: theme.spacing.xs,
  },
  subjectText: {
    fontSize: 11,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  feeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  feeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  feeLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
    marginRight: 4,
  },
  feeAmount: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: 'bold',
  },
  submittedDate: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  rejectionSection: {
    marginTop: theme.spacing.sm,
    padding: theme.spacing.sm,
    backgroundColor: '#EF444420',
    borderRadius: theme.borderRadius.sm,
  },
  rejectionLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: '#EF4444',
    marginBottom: 4,
    fontWeight: '600',
  },
  rejectionText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 16,
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  approveButton: {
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
  processButton: {
    backgroundColor: '#8B5CF6',
  },
  reviewButton: {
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
  reviewText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  processedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
  },
  processedText: {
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
    minHeight: 100,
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
  confirmRejectButton: {
    backgroundColor: '#EF4444',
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

export default ExamFormsScreen;