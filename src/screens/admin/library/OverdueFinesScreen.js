// src/screens/admin/library/OverdueFinesScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../../styles/global';
import { theme } from '../../../styles/theme';

const OverdueFinesScreen = () => {
  const [overdueBooks, setOverdueBooks] = useState([
    {
      id: 1,
      memberName: 'Rohan Kumar',
      memberId: 'STU2024003',
      bookTitle: 'Operating System Concepts',
      bookId: 'BK003',
      dueDate: '2024-01-10',
      daysOverdue: 5,
      fineAmount: 250,
      status: 'unpaid'
    },
    {
      id: 2,
      memberName: 'Aarav Sharma',
      memberId: 'STU2024001',
      bookTitle: 'Data Structures and Algorithms',
      bookId: 'BK001',
      dueDate: '2024-01-12',
      daysOverdue: 3,
      fineAmount: 150,
      status: 'paid'
    },
    {
      id: 3,
      memberName: 'Neha Singh',
      memberId: 'STU2024004',
      bookTitle: 'Computer Networks',
      bookId: 'BK004',
      dueDate: '2024-01-08',
      daysOverdue: 7,
      fineAmount: 350,
      status: 'unpaid'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredBooks = filter === 'all' ? overdueBooks : overdueBooks.filter(book => book.status === filter);

  const markAsPaid = (bookId) => {
    setOverdueBooks(prev => prev.map(book =>
      book.id === bookId ? { ...book, status: 'paid' } : book
    ));
  };

  const totalFines = overdueBooks.reduce((sum, book) => sum + book.fineAmount, 0);
  const unpaidFines = overdueBooks.filter(book => book.status === 'unpaid').reduce((sum, book) => sum + book.fineAmount, 0);
  const paidFines = overdueBooks.filter(book => book.status === 'paid').reduce((sum, book) => sum + book.fineAmount, 0);

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Overdue Fines</Text>
        <Text style={styles.subtitle}>Manage overdue books and fine collection</Text>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={[styles.summaryCard, styles.totalCard]}>
          <Ionicons name="cash" size={24} color="#10B981" />
          <Text style={styles.summaryAmount}>₹{totalFines}</Text>
          <Text style={styles.summaryLabel}>Total Fines</Text>
        </View>
        <View style={[styles.summaryCard, styles.unpaidCard]}>
          <Ionicons name="time" size={24} color="#EF4444" />
          <Text style={styles.summaryAmount}>₹{unpaidFines}</Text>
          <Text style={styles.summaryLabel}>Unpaid</Text>
        </View>
        <View style={[styles.summaryCard, styles.paidCard]}>
          <Ionicons name="checkmark-circle" size={24} color="#3B82F6" />
          <Text style={styles.summaryAmount}>₹{paidFines}</Text>
          <Text style={styles.summaryLabel}>Paid</Text>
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
              {status === 'all' ? 'All Fines' : status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Overdue Books List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredBooks.map((book) => (
          <View key={book.id} style={[globalStyles.card, styles.fineCard]}>
            <View style={styles.fineHeader}>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{book.memberName}</Text>
                <Text style={styles.memberId}>{book.memberId}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                { backgroundColor: book.status === 'paid' ? '#DCFCE7' : '#FEE2E2' }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: book.status === 'paid' ? '#16A34A' : '#DC2626' }
                ]}>
                  {book.status.toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{book.bookTitle}</Text>
              <Text style={styles.bookId}>Book ID: {book.bookId}</Text>
            </View>

            <View style={styles.fineDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Due Date</Text>
                <Text style={styles.detailValue}>{book.dueDate}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Days Overdue</Text>
                <Text style={[styles.detailValue, { color: '#EF4444' }]}>{book.daysOverdue}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Fine Amount</Text>
                <Text style={[styles.detailValue, { color: '#EF4444', fontWeight: 'bold' }]}>
                  ₹{book.fineAmount}
                </Text>
              </View>
            </View>

            {book.status === 'unpaid' && (
              <TouchableOpacity 
                style={styles.payButton}
                onPress={() => markAsPaid(book.id)}
              >
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                <Text style={styles.payButtonText}>Mark as Paid</Text>
              </TouchableOpacity>
            )}

            {book.status === 'paid' && (
              <View style={styles.paidSection}>
                <Ionicons name="checkmark-circle" size={20} color="#16A34A" />
                <Text style={styles.paidText}>Fine Collected</Text>
              </View>
            )}
          </View>
        ))}

        {filteredBooks.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-done-circle" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No fines found</Text>
            <Text style={styles.emptySubtitle}>
              {filter === 'all' ? 'No overdue fines' : `No ${filter} fines`}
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
  summaryContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
  },
  totalCard: {
    backgroundColor: '#10B98120',
  },
  unpaidCard: {
    backgroundColor: '#EF444420',
  },
  paidCard: {
    backgroundColor: '#3B82F620',
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: theme.spacing.xs,
  },
  summaryLabel: {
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
  fineCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  fineHeader: {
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
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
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
  fineDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  payButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.sm,
  },
  paidSection: {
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

export default OverdueFinesScreen;