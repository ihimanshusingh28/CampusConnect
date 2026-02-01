// src/components/admin/main/ElectiveRequests.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../styles/theme';

const ElectiveRequests = ({ onItemPress, maxItems = 4 }) => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      semester: '4th',
      course: 'B.Tech CSE',
      currentElective: 'Web Development',
      requestedElective: 'Mobile App Development',
      reason: 'Career interest in mobile development',
      status: 'pending',
      requestedDate: '2024-03-15',
      conflict: false
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      semester: '6th',
      course: 'B.Tech IT',
      currentElective: 'Cloud Computing',
      requestedElective: 'Cyber Security',
      reason: 'Scholarship requirement',
      status: 'pending',
      requestedDate: '2024-03-14',
      conflict: true,
      conflictReason: 'Seat limit reached for Cyber Security'
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      semester: '8th',
      course: 'B.Tech CSE',
      currentElective: 'Data Mining',
      requestedElective: 'Big Data Analytics',
      reason: 'Internship prerequisite',
      status: 'approved',
      requestedDate: '2024-03-13',
      conflict: false,
      approvedBy: 'Dr. Sharma',
      approvedDate: '2024-03-16'
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      semester: '2nd',
      course: 'B.Sc Physics',
      currentElective: 'Classical Mechanics',
      requestedElective: 'Quantum Physics',
      reason: 'Faculty recommendation',
      status: 'rejected',
      requestedDate: '2024-03-12',
      conflict: true,
      conflictReason: 'Prerequisite not met',
      rejectedBy: 'Dr. Verma',
      rejectedDate: '2024-03-17'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'approved': return theme.colors.status.success;
      case 'rejected': return theme.colors.status.error;
      default: return theme.colors.text.muted;
    }
  };

  const handleApprove = (id) => {
    setRequests(prev => prev.map(req =>
      req.id === id ? { ...req, status: 'approved' } : req
    ));
  };

  const handleReject = (id) => {
    setRequests(prev => prev.map(req =>
      req.id === id ? { ...req, status: 'rejected' } : req
    ));
  };

  const filteredRequests = requests.slice(0, maxItems);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Elective Change Requests</Text>
          <Text style={styles.subtitle}>Manage elective subject changes</Text>
        </View>
        <View style={styles.headerStats}>
          <View style={styles.headerStat}>
            <Text style={styles.headerStatNumber}>
              {requests.filter(r => r.status === 'pending').length}
            </Text>
            <Text style={styles.headerStatLabel}>Pending</Text>
          </View>
        </View>
      </View>

      <View style={styles.requestsList}>
        {filteredRequests.map((request) => (
          <View key={request.id} style={[styles.requestItem, request.conflict && styles.conflictItem]}>
            <View style={styles.requestHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{request.studentName}</Text>
                <Text style={styles.studentId}>{request.studentId}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(request.status)}20` }]}>
                <Text style={[styles.statusText, { color: getStatusColor(request.status) }]}>
                  {request.status.toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.electiveComparison}>
              <View style={styles.electiveCard}>
                <Text style={styles.electiveLabel}>Current</Text>
                <Text style={styles.currentElective}>{request.currentElective}</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color={theme.colors.text.muted} style={styles.arrowIcon} />
              <View style={styles.electiveCard}>
                <Text style={styles.electiveLabel}>Requested</Text>
                <Text style={styles.requestedElective}>{request.requestedElective}</Text>
              </View>
            </View>

            <View style={styles.requestDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="school" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Semester:</Text>
                  <Text style={styles.detailValue}>{request.semester}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Requested:</Text>
                  <Text style={styles.detailValue}>{request.requestedDate}</Text>
                </View>
              </View>

              {request.reason && (
                <View style={styles.reasonSection}>
                  <Text style={styles.reasonLabel}>Reason:</Text>
                  <Text style={styles.reasonText}>{request.reason}</Text>
                </View>
              )}

              {request.conflict && (
                <View style={styles.conflictSection}>
                  <Ionicons name="warning" size={14} color="#EF4444" />
                  <Text style={styles.conflictText}>
                    {request.conflictReason || 'Potential conflict detected'}
                  </Text>
                </View>
              )}

              {request.status === 'approved' && request.approvedBy && (
                <View style={styles.approvalInfo}>
                  <Ionicons name="checkmark-circle" size={14} color="#10B981" />
                  <Text style={styles.approvalText}>
                    Approved by {request.approvedBy} on {request.approvedDate}
                  </Text>
                </View>
              )}

              {request.status === 'rejected' && request.rejectedBy && (
                <View style={styles.rejectionInfo}>
                  <Ionicons name="close-circle" size={14} color="#EF4444" />
                  <Text style={styles.rejectionText}>
                    Rejected by {request.rejectedBy} on {request.rejectedDate}
                  </Text>
                </View>
              )}
            </View>

            {request.status === 'pending' && (
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.approveButton]}
                  onPress={() => handleApprove(request.id)}
                >
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Approve</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.rejectButton]}
                  onPress={() => handleReject(request.id)}
                >
                  <Ionicons name="close" size={16} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Reject</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.viewButton]}
                  onPress={() => onItemPress && onItemPress(request.id)}
                >
                  <Ionicons name="eye" size={16} color={theme.colors.primary} />
                </TouchableOpacity>
              </View>
            )}

            {request.status === 'approved' && (
              <View style={styles.approvedSection}>
                <Ionicons name="checkmark-done-circle" size={18} color="#10B981" />
                <Text style={styles.approvedText}>Change Approved</Text>
              </View>
            )}

            {request.status === 'rejected' && (
              <TouchableOpacity 
                style={styles.reopenButton}
                onPress={() => handleApprove(request.id)}
              >
                <Ionicons name="refresh" size={16} color="#3B82F6" />
                <Text style={styles.reopenText}>Re-evaluate</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

      {requests.length > maxItems && (
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All Requests ({requests.length})</Text>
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
    color: theme.colors.status.warning,
    marginBottom: 2,
  },
  headerStatLabel: {
    fontSize: 12,
    color: theme.colors.text.secondary,
  },
  requestsList: {
    gap: theme.spacing.md,
  },
  requestItem: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  conflictItem: {
    borderColor: '#F59E0B',
    backgroundColor: '#F59E0B10',
  },
  requestHeader: {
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
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  electiveComparison: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.sm,
  },
  electiveCard: {
    flex: 1,
    alignItems: 'center',
  },
  electiveLabel: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginBottom: 4,
  },
  currentElective: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  requestedElective: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  arrowIcon: {
    marginHorizontal: theme.spacing.sm,
  },
  requestDetails: {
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
    marginLeft: 4,
    marginRight: 2,
  },
  detailValue: {
    fontSize: 11,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  reasonSection: {
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.sm,
  },
  reasonLabel: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginBottom: 2,
    fontWeight: '600',
  },
  reasonText: {
    fontSize: 12,
    color: theme.colors.text.primary,
    lineHeight: 16,
  },
  conflictSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: '#F59E0B20',
    borderRadius: theme.borderRadius.sm,
  },
  conflictText: {
    fontSize: 11,
    color: '#F59E0B',
    marginLeft: 6,
    fontWeight: '600',
  },
  approvalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
  },
  approvalText: {
    fontSize: 11,
    color: '#10B981',
    marginLeft: 6,
  },
  rejectionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    padding: theme.spacing.xs,
    backgroundColor: '#EF444420',
    borderRadius: theme.borderRadius.sm,
  },
  rejectionText: {
    fontSize: 11,
    color: '#EF4444',
    marginLeft: 6,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: theme.spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  approveButton: {
    backgroundColor: '#10B981',
  },
  rejectButton: {
    backgroundColor: '#EF4444',
  },
  viewButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  approvedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    backgroundColor: '#10B98120',
    borderRadius: theme.borderRadius.sm,
  },
  approvedText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  reopenButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.sm,
    borderWidth: 1,
    borderColor: '#3B82F6',
    backgroundColor: `${'#3B82F6'}10`,
    borderRadius: theme.borderRadius.sm,
  },
  reopenText: {
    color: '#3B82F6',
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

export default ElectiveRequests;