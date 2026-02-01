// src/screens/admin/main/DocumentVerificationScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';

const DocumentVerificationScreen = () => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      documentType: 'Degree Certificate',
      purpose: 'Higher Studies Application',
      submittedDate: '2024-01-15',
      status: 'pending',
      priority: 'high',
      attachments: 2,
      remarks: 'Waiting for verification'
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      documentType: 'Migration Certificate',
      purpose: 'University Transfer',
      submittedDate: '2024-01-14',
      status: 'in-progress',
      priority: 'medium',
      attachments: 3,
      remarks: 'Under verification'
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      documentType: 'Character Certificate',
      purpose: 'Scholarship Application',
      submittedDate: '2024-01-13',
      status: 'verified',
      priority: 'low',
      attachments: 1,
      remarks: 'Verified and issued'
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      documentType: 'Bonafide Certificate',
      purpose: 'Passport Application',
      submittedDate: '2024-01-12',
      status: 'rejected',
      priority: 'medium',
      attachments: 2,
      remarks: 'Incomplete information'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredDocuments = filter === 'all' 
    ? documents 
    : documents.filter(doc => doc.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'in-progress': return theme.colors.status.info;
      case 'verified': return theme.colors.status.success;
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

  const updateDocumentStatus = (docId, newStatus) => {
    setDocuments(prev => prev.map(doc =>
      doc.id === docId ? { ...doc, status: newStatus } : doc
    ));
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Document Verification</Text>
        <Text style={styles.subtitle}>Verify student documents and certificates</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{documents.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {documents.filter(d => d.status === 'pending').length}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {documents.filter(d => d.status === 'verified').length}
          </Text>
          <Text style={styles.statLabel}>Verified</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {documents.filter(d => d.status === 'in-progress').length}
          </Text>
          <Text style={styles.statLabel}>In Progress</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['all', 'pending', 'in-progress', 'verified', 'rejected'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterTab, filter === status && styles.filterTabActive]}
            onPress={() => setFilter(status)}
          >
            <Text style={[styles.filterText, filter === status && styles.filterTextActive]}>
              {status === 'all' ? 'All' : status.replace('-', ' ').toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Documents List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredDocuments.map((doc) => (
          <View key={doc.id} style={[globalStyles.card, styles.documentCard]}>
            <View style={styles.documentHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{doc.studentName}</Text>
                <Text style={styles.studentId}>{doc.studentId}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(doc.status)}20` }]}>
                <Text style={[styles.statusText, { color: getStatusColor(doc.status) }]}>
                  {doc.status.replace('-', ' ').toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.documentDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="document-text" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Type:</Text>
                  <Text style={styles.detailValue}>{doc.documentType}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="flag" size={16} color={getPriorityColor(doc.priority)} />
                  <Text style={[styles.priorityText, { color: getPriorityColor(doc.priority) }]}>
                    {doc.priority.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Submitted:</Text>
                  <Text style={styles.detailValue}>{doc.submittedDate}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="paper-plane" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Purpose:</Text>
                  <Text style={styles.detailValue}>{doc.purpose}</Text>
                </View>
              </View>

              {doc.remarks && (
                <View style={styles.remarksSection}>
                  <Text style={styles.remarksLabel}>Remarks:</Text>
                  <Text style={styles.remarksText}>{doc.remarks}</Text>
                </View>
              )}
            </View>

            <View style={styles.documentActions}>
              <View style={styles.attachmentSection}>
                <Ionicons name="attach" size={16} color={theme.colors.text.muted} />
                <Text style={styles.attachmentText}>{doc.attachments} attachment(s)</Text>
              </View>

              <View style={styles.actionButtons}>
                {doc.status === 'pending' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.verifyButton]}
                      onPress={() => updateDocumentStatus(doc.id, 'in-progress')}
                    >
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      <Text style={styles.verifyText}>Start Verification</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.viewButton]}
                    >
                      <Ionicons name="eye" size={16} color={theme.colors.primary} />
                      <Text style={styles.viewText}>View</Text>
                    </TouchableOpacity>
                  </>
                )}

                {doc.status === 'in-progress' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.approveButton]}
                      onPress={() => updateDocumentStatus(doc.id, 'verified')}
                    >
                      <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                      <Text style={styles.approveText}>Approve</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.rejectButton]}
                      onPress={() => updateDocumentStatus(doc.id, 'rejected')}
                    >
                      <Ionicons name="close-circle" size={16} color="#FFFFFF" />
                      <Text style={styles.rejectText}>Reject</Text>
                    </TouchableOpacity>
                  </>
                )}

                {doc.status === 'verified' && (
                  <View style={styles.verifiedSection}>
                    <Ionicons name="checkmark-done" size={20} color="#10B981" />
                    <Text style={styles.verifiedText}>Verified & Issued</Text>
                  </View>
                )}

                {doc.status === 'rejected' && (
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.reviewButton]}
                    onPress={() => updateDocumentStatus(doc.id, 'pending')}
                  >
                    <Ionicons name="refresh" size={16} color="#3B82F6" />
                    <Text style={styles.reviewText}>Send for Review</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        ))}

        {filteredDocuments.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No documents found</Text>
            <Text style={styles.emptySubtitle}>
              {filter === 'all' ? 'No document requests yet' : `No ${filter} documents`}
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
  documentCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  documentHeader: {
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
  documentDetails: {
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
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  remarksSection: {
    marginTop: theme.spacing.sm,
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.sm,
  },
  remarksLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: 4,
    fontWeight: '600',
  },
  remarksText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 16,
  },
  documentActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attachmentSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachmentText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.sm,
  },
  verifyButton: {
    backgroundColor: '#3B82F6',
  },
  viewButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  approveButton: {
    backgroundColor: '#10B981',
  },
  rejectButton: {
    backgroundColor: '#EF4444',
  },
  reviewButton: {
    borderWidth: 1,
    borderColor: '#3B82F6',
    backgroundColor: `${'#3B82F6'}10`,
  },
  verifyText: {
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
  approveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  rejectText: {
    color: '#FFFFFF',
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
  verifiedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
  },
  verifiedText: {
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
});

export default DocumentVerificationScreen;