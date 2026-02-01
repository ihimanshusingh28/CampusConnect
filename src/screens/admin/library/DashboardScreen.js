// src/screens/admin/library/DashboardScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../../context/AuthContext';
import { getLibraryAdminData } from '../../../data/mockData/adminData';
import { globalStyles } from '../../../styles/global';
import { theme } from '../../../styles/theme';

const LibraryAdminDashboardScreen = () => {
  const { user, logout } = useAuth();
  const libraryData = getLibraryAdminData();

  const StatCard = ({ title, value, icon, color, suffix = '' }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          <Ionicons name={icon} size={20} color="#FFFFFF" />
        </View>
        <Text style={styles.statValue}>{value}{suffix}</Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const QuickAction = ({ title, icon, onPress }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <View style={styles.actionIcon}>
        <Ionicons name={icon} size={24} color="#10B981" />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome, {user?.name}</Text>
            <Text style={styles.role}>Library Administrator</Text>
            <Text style={styles.department}>Library Department</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={20} color={theme.colors.text.muted} />
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <Text style={styles.sectionTitle}>Library Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard
            title="Total Books"
            value={libraryData.stats.totalBooks}
            icon="library"
            color="#10B981"
          />
          <StatCard
            title="Issued Books"
            value={libraryData.stats.issuedBooks}
            icon="book"
            color="#3B82F6"
          />
          <StatCard
            title="Overdue Books"
            value={libraryData.stats.overdueBooks}
            icon="time"
            color="#EF4444"
          />
          <StatCard
            title="Total Members"
            value={libraryData.stats.totalMembers}
            icon="people"
            color="#8B5CF6"
          />
          <StatCard
            title="Pending Returns"
            value={libraryData.stats.pendingReturns}
            icon="return-down-back"
            color="#F59E0B"
          />
          <StatCard
            title="Total Fines"
            value={libraryData.stats.totalFines}
            icon="cash"
            color="#06B6D4"
            suffix="₹"
          />
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <QuickAction title="Issue Book" icon="add-circle" />
          <QuickAction title="Return Book" icon="return-up-back" />
          <QuickAction title="Add Book" icon="book" />
          <QuickAction title="Manage Members" icon="people" />
          <QuickAction title="Collect Fine" icon="cash" />
          <QuickAction title="Reports" icon="bar-chart" />
        </View>

        {/* Recent Transactions */}
        <View style={[globalStyles.card, styles.recentActivity]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {libraryData.recentTransactions.slice(0, 3).map((transaction) => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <Text style={styles.memberName}>{transaction.memberName}</Text>
                <Text style={styles.bookTitle}>{transaction.bookTitle}</Text>
                <View style={styles.transactionMeta}>
                  <Text style={styles.transactionType}>
                    {transaction.transactionType === 'issue' ? 'Issued' : 'Returned'}
                  </Text>
                  <Text style={styles.date}>{transaction.date}</Text>
                </View>
              </View>
              <View style={[
                styles.typeBadge,
                { backgroundColor: transaction.transactionType === 'issue' ? '#DCFCE7' : '#F0F9FF' }
              ]}>
                <Ionicons 
                  name={transaction.transactionType === 'issue' ? 'arrow-down' : 'arrow-up'} 
                  size={16} 
                  color={transaction.transactionType === 'issue' ? '#16A34A' : '#0EA5E9'} 
                />
              </View>
            </View>
          ))}
        </View>

        {/* Overdue Books */}
        <View style={[globalStyles.card, styles.overdueSection]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Overdue Books</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {libraryData.overdueBooks.map((book) => (
            <View key={book.id} style={styles.overdueItem}>
              <View style={styles.overdueInfo}>
                <Text style={styles.memberName}>{book.memberName}</Text>
                <Text style={styles.bookTitle}>{book.bookTitle}</Text>
                <View style={styles.overdueMeta}>
                  <Text style={styles.overdueText}>
                    {book.daysOverdue} days overdue • Fine: ₹{book.fine}
                  </Text>
                </View>
              </View>
              <View style={styles.overdueBadge}>
                <Text style={styles.overdueAlert}>!</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  role: {
    fontSize: theme.typography.body.fontSize,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 2,
  },
  department: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  logoutButton: {
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    margin: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: theme.spacing.md,
    paddingTop: 0,
  },
  statCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    margin: '1%',
    borderLeftWidth: 4,
    ...theme.shadows.sm,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
  },
  statTitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: theme.spacing.md,
    paddingTop: 0,
  },
  quickAction: {
    width: '31%',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    margin: '1%',
    ...theme.shadows.sm,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#10B98120',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  actionTitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
    textAlign: 'center',
  },
  recentActivity: {
    margin: theme.spacing.lg,
    marginTop: 0,
  },
  overdueSection: {
    margin: theme.spacing.lg,
    marginTop: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  seeAllText: {
    color: '#10B981',
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  overdueItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  transactionInfo: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  overdueInfo: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  memberName: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  bookTitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 4,
  },
  transactionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overdueMeta: {
    flexDirection: 'row',
  },
  transactionType: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  overdueText: {
    fontSize: theme.typography.caption.fontSize,
    color: '#EF4444',
    fontWeight: '500',
  },
  date: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  typeBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overdueBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overdueAlert: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default LibraryAdminDashboardScreen;