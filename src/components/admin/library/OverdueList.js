// src/components/admin/library/OverdueList.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../../styles/theme';
import { globalStyles } from '../../../../styles/global';

const OverdueList = ({ overdueBooks, onMarkAsPaid, onSendReminder }) => {
  const [filter, setFilter] = useState('all');

  const filteredBooks = filter === 'all' ? overdueBooks : overdueBooks.filter(book => book.status === filter);

  const getUrgencyColor = (daysOverdue) => {
    if (daysOverdue >= 7) return '#EF4444';
    if (daysOverdue >= 3) return '#F59E0B';
    return '#3B82F6';
  };

  const getUrgencyText = (daysOverdue) => {
    if (daysOverdue >= 7) return 'Critical';
    if (daysOverdue >= 3) return 'High';
    return 'Medium';
  };

  const calculateFine = (daysOverdue) => {
    const baseFine = 50; // ₹50 per day
    return daysOverdue * baseFine;
  };

  return (
    <View style={globalStyles.container}>
      {/* Summary Bar */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{overdueBooks.length}</Text>
          <Text style={styles.summaryLabel}>Total Overdue</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>
            ₹{overdueBooks.reduce((sum, book) => sum + book.fineAmount, 0)}
          </Text>
          <Text style={styles.summaryLabel}>Total Fines</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>
            {overdueBooks.filter(book => book.status === 'unpaid').length}
          </Text>
          <Text style={styles.summaryLabel}>Unpaid</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['all', 'unpaid', 'paid'].map((status) => (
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

      {/* Overdue Books List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredBooks.map((book) => (
          <View key={book.id} style={[globalStyles.card, styles.overdueCard]}>
            <View style={styles.cardHeader}>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{book.memberName}</Text>
                <Text style={styles.memberId}>{book.memberId}</Text>
              </View>
              <View style={[
                styles.urgencyBadge,
                { backgroundColor: `${getUrgencyColor(book.daysOverdue)}20` }
              ]}>
                <View style={[styles.urgencyDot, { backgroundColor: getUrgencyColor(book.daysOverdue) }]} />
                <Text style={[styles.urgencyText, { color: getUrgencyColor(book.daysOverdue) }]}>
                  {getUrgencyText(book.daysOverdue)}
                </Text>
              </View>
            </View>

            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{book.bookTitle}</Text>
              <Text style={styles.bookId}>Book ID: {book.bookId}</Text>
            </View>

            <View style={styles.overdueDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Due Date:</Text>
                  <Text style={styles.detailValue}>{book.dueDate}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="time" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Overdue:</Text>
                  <Text style={[styles.detailValue, { color: getUrgencyColor(book.daysOverdue) }]}>
                    {book.daysOverdue} days
                  </Text>
                </View>
              </View>
              
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="cash" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Fine Amount:</Text>
                  <Text style={[styles.detailValue, { color: '#EF4444', fontWeight: 'bold' }]}>
                    ₹{book.fineAmount}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="alert-circle" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Status:</Text>
                  <Text style={[
                    styles.detailValue,
                    { color: book.status === 'paid' ? '#10B981' : '#EF4444' }
                  ]}>
                    {book.status.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.actionSection}>
              {book.status === 'unpaid' && (
                <>
                  <TouchableOpacity 
                    style={styles.reminderButton}
                    onPress={() => onSendReminder(book)}
                  >
                    <Ionicons name="notifications" size={16} color="#3B82F6" />
                    <Text style={styles.reminderText}>Send Reminder</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.payButton}
                    onPress={() => onMarkAsPaid(book.id)}
                  >
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    <Text style={styles.payText}>Mark as Paid</Text>
                  </TouchableOpacity>
                </>
              )}

              {book.status === 'paid' && (
                <View style={styles.paidSection}>
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                  <Text style={styles.paidText}>Fine Collected</Text>
                  <Text style={styles.paidDate}>on {new Date().toLocaleDateString()}</Text>
                </View>
              )}
            </View>
          </View>
        ))}

        {filteredBooks.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-done-circle" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>
              {filter === 'all' ? 'No overdue books' : `No ${filter} fines`}
            </Text>
            <Text style={styles.emptySubtitle}>
              {filter === 'all' 
                ? 'All books are returned on time!' 
                : `No ${filter} fines to display`
              }
            </Text>
          </View>
        )}

        {/* Fine Calculation Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Fine Calculation</Text>
          <View style={styles.infoItems}>
            <View style={styles.infoItem}>
              <Ionicons name="information-circle" size={16} color="#3B82F6" />
              <Text style={styles.infoText}>Base fine: ₹50 per day</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="warning" size={16} color="#F59E0B" />
              <Text style={styles.infoText}>Maximum fine: ₹500 per book</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="school" size={16} color="#10B981" />
              <Text style={styles.infoText}>Grace period: 2 days</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  summaryBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  filterContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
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
    backgroundColor: '#10B981',
    borderColor: '#10B981',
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
  overdueCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  memberId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  urgencyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  urgencyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  urgencyText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  bookInfo: {
    marginBottom: theme.spacing.md,
  },
  bookTitle: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  bookId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  overdueDetails: {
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
  actionSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: '#3B82F6',
    backgroundColor: `${'#3B82F6'}10`,
  },
  payButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: '#10B981',
  },
  reminderText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  payText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  paidSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    backgroundColor: '#DCFCE7',
    borderRadius: theme.borderRadius.md,
  },
  paidText: {
    color: '#16A34A',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.sm,
  },
  paidDate: {
    color: '#16A34A',
    fontSize: theme.typography.caption.fontSize,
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
  infoCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.md,
  },
  infoTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  infoItems: {
    // Info items styles
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  infoText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
  },
});

export default OverdueList;