// src/screens/admin/main/ElectiveManagementScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';

const ElectiveManagementScreen = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      studentName: "Neha Singh",
      studentId: "STU2024004",
      currentElective: "French",
      requestedElective: "German",
      reason: "Schedule conflict with main subjects",
      semester: "4th",
      department: "Computer Science",
      status: "pending",
      submittedDate: "2024-01-15"
    },
    {
      id: 2,
      studentName: "Amit Verma",
      studentId: "STU2024005",
      currentElective: "Music",
      requestedElective: "Photography",
      reason: "Interest changed, want to explore photography",
      semester: "3rd",
      department: "Electronics",
      status: "approved",
      submittedDate: "2024-01-14"
    },
    {
      id: 3,
      studentName: "Sneha Patel",
      studentId: "STU2024006",
      currentElective: "Yoga",
      requestedElective: "Dance",
      reason: "Medical advice against yoga practice",
      semester: "5th",
      department: "Mechanical",
      status: "rejected",
      submittedDate: "2024-01-13"
    }
  ]);

  const handleApprove = (requestId) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'approved' } : req
    ));
  };

  const handleReject = (requestId) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return theme.colors.status.warning;
      case 'approved': return theme.colors.status.success;
      case 'rejected': return theme.colors.status.error;
      default: return theme.colors.text.muted;
    }
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Elective Management</Text>
        <Text style={styles.subtitle}>Manage elective subject change requests</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {requests.map((request) => (
          <View key={request.id} style={[globalStyles.card, styles.requestCard]}>
            <View style={styles.requestHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{request.studentName}</Text>
                <Text style={styles.studentDetails}>
                  {request.studentId} • {request.department} • {request.semester}
                </Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(request.status)}20` }]}>
                <Text style={[styles.statusText, { color: getStatusColor(request.status) }]}>
                  {request.status.toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.electiveChange}>
              <View style={styles.electiveItem}>
                <Text style={styles.electiveLabel}>Current:</Text>
                <Text style={styles.electiveValue}>{request.currentElective}</Text>
              </View>
              <Ionicons name="arrow-forward" size={16} color={theme.colors.text.muted} />
              <View style={styles.electiveItem}>
                <Text style={styles.electiveLabel}>Requested:</Text>
                <Text style={styles.electiveValue}>{request.requestedElective}</Text>
              </View>
            </View>

            <View style={styles.reasonSection}>
              <Text style={styles.reasonLabel}>Reason:</Text>
              <Text style={styles.reasonText}>{request.reason}</Text>
            </View>

            <View style={styles.requestFooter}>
              <Text style={styles.date}>Submitted: {request.submittedDate}</Text>
              
              {request.status === 'pending' && (
                <View style={styles.actionButtons}>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.approveButton]}
                    onPress={() => handleApprove(request.id)}
                  >
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    <Text style={styles.approveText}>Approve</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.rejectButton]}
                    onPress={() => handleReject(request.id)}
                  >
                    <Ionicons name="close" size={16} color="#FFFFFF" />
                    <Text style={styles.rejectText}>Reject</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        ))}

        <View style={styles.electiveStats}>
          <Text style={styles.statsTitle}>Elective Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{requests.filter(r => r.status === 'pending').length}</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{requests.filter(r => r.status === 'approved').length}</Text>
              <Text style={styles.statLabel}>Approved</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{requests.filter(r => r.status === 'rejected').length}</Text>
              <Text style={styles.statLabel}>Rejected</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{requests.length}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
          </View>
        </View>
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
  scrollView: {
    flex: 1,
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  requestCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  requestHeader: {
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
  studentDetails: {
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
  electiveChange: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: `${theme.colors.primary}10`,
    borderRadius: theme.borderRadius.md,
  },
  electiveItem: {
    alignItems: 'center',
  },
  electiveLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: 4,
  },
  electiveValue: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  reasonSection: {
    marginBottom: theme.spacing.md,
  },
  reasonLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: 4,
    fontWeight: '600',
  },
  reasonText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 20,
  },
  requestFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.sm,
  },
  approveButton: {
    backgroundColor: theme.colors.status.success,
  },
  rejectButton: {
    backgroundColor: theme.colors.status.error,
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
  electiveStats: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.md,
  },
  statsTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    padding: theme.spacing.md,
    margin: '1%',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
});

export default ElectiveManagementScreen;