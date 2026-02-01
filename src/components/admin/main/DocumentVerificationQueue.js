// src/components/admin/main/DocumentVerificationQueue.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../styles/theme';

const DocumentVerificationQueue = ({ onItemPress, maxItems = 5 }) => {
  const [queueItems, setQueueItems] = useState([
    {
      id: 1,
      studentName: 'Rohan Kumar',
      studentId: 'STU2024003',
      documentType: 'Degree Certificate',
      priority: 'high',
      waitingTime: '2 days',
      status: 'pending'
    },
    {
      id: 2,
      studentName: 'Neha Singh',
      studentId: 'STU2024004',
      documentType: 'Migration Certificate',
      priority: 'medium',
      waitingTime: '1 day',
      status: 'pending'
    },
    {
      id: 3,
      studentName: 'Aarav Sharma',
      studentId: 'STU2024001',
      documentType: 'Character Certificate',
      priority: 'low',
      waitingTime: '3 days',
      status: 'pending'
    },
    {
      id: 4,
      studentName: 'Priya Patel',
      studentId: 'STU2024002',
      documentType: 'Bonafide Certificate',
      priority: 'high',
      waitingTime: '4 hours',
      status: 'pending'
    },
    {
      id: 5,
      studentName: 'Sanya Verma',
      studentId: 'STU2024005',
      documentType: 'Transcript',
      priority: 'medium',
      waitingTime: '6 hours',
      status: 'pending'
    }
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return theme.colors.text.muted;
    }
  };

  const getWaitingTimeColor = (time) => {
    if (time.includes('day') && parseInt(time) >= 2) return '#EF4444';
    if (time.includes('day')) return '#F59E0B';
    return '#10B981';
  };

  const handleAction = (id, action) => {
    if (action === 'verify') {
      setQueueItems(prev => prev.filter(item => item.id !== id));
    }
    if (onItemPress) {
      onItemPress(id);
    }
  };

  const displayedItems = queueItems.slice(0, maxItems);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Document Verification Queue</Text>
        <Text style={styles.subtitle}>Pending documents needing verification</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{queueItems.length}</Text>
          <Text style={styles.statLabel}>In Queue</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#EF4444' }]}>
            {queueItems.filter(item => item.priority === 'high').length}
          </Text>
          <Text style={styles.statLabel}>High Priority</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#F59E0B' }]}>
            {queueItems.filter(item => item.priority === 'medium').length}
          </Text>
          <Text style={styles.statLabel}>Medium Priority</Text>
        </View>
      </View>

      <View style={styles.queueList}>
        {displayedItems.map((item) => (
          <View key={item.id} style={[styles.queueItem, item.priority === 'high' && styles.highPriorityItem]}>
            <View style={styles.itemHeader}>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{item.studentName}</Text>
                <Text style={styles.studentId}>{item.studentId}</Text>
              </View>
              <View style={styles.priorityBadge}>
                <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(item.priority) }]} />
                <Text style={[styles.priorityText, { color: getPriorityColor(item.priority) }]}>
                  {item.priority.toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.itemDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="document-text" size={14} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Type:</Text>
                  <Text style={styles.detailValue}>{item.documentType}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="time" size={14} color={getWaitingTimeColor(item.waitingTime)} />
                  <Text style={[styles.waitingText, { color: getWaitingTimeColor(item.waitingTime) }]}>
                    {item.waitingTime}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.itemActions}>
              <TouchableOpacity 
                style={styles.verifyButton}
                onPress={() => handleAction(item.id, 'verify')}
              >
                <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                <Text style={styles.verifyButtonText}>Verify Now</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.viewButton}
                onPress={() => onItemPress && onItemPress(item.id)}
              >
                <Ionicons name="eye" size={16} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {queueItems.length > maxItems && (
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All ({queueItems.length})</Text>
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
  queueList: {
    gap: theme.spacing.sm,
  },
  queueItem: {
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
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemDetails: {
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
  waitingText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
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

export default DocumentVerificationQueue;