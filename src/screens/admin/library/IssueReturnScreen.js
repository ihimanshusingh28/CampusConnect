// src/screens/admin/library/IssueReturnScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../../styles/global';
import { theme } from '../../../styles/theme';

const IssueReturnScreen = () => {
  const [activeTab, setActiveTab] = useState('issue');
  const [memberId, setMemberId] = useState('');
  const [bookId, setBookId] = useState('');
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: 'issue',
      memberName: 'Aarav Sharma',
      memberId: 'STU2024001',
      bookTitle: 'Data Structures and Algorithms',
      bookId: 'BK001',
      date: '2024-01-15',
      dueDate: '2024-01-29',
      status: 'active'
    },
    {
      id: 2,
      type: 'return',
      memberName: 'Dr. Priya Patel',
      memberId: 'FAC2024001',
      bookTitle: 'Advanced Database Systems',
      bookId: 'BK002',
      date: '2024-01-15',
      fine: 0,
      status: 'completed'
    },
    {
      id: 3,
      type: 'issue',
      memberName: 'Rohan Kumar',
      memberId: 'STU2024003',
      bookTitle: 'Operating System Concepts',
      bookId: 'BK003',
      date: '2024-01-14',
      dueDate: '2024-01-28',
      status: 'active'
    }
  ]);

  const handleIssueBook = () => {
    if (memberId && bookId) {
      const newTransaction = {
        id: transactions.length + 1,
        type: 'issue',
        memberName: 'New Member',
        memberId: memberId,
        bookTitle: 'New Book',
        bookId: bookId,
        date: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'active'
      };
      setTransactions([newTransaction, ...transactions]);
      setMemberId('');
      setBookId('');
    }
  };

  const handleReturnBook = () => {
    if (memberId && bookId) {
      const newTransaction = {
        id: transactions.length + 1,
        type: 'return',
        memberName: 'Returning Member',
        memberId: memberId,
        bookTitle: 'Returned Book',
        bookId: bookId,
        date: new Date().toISOString().split('T')[0],
        fine: 0,
        status: 'completed'
      };
      setTransactions([newTransaction, ...transactions]);
      setMemberId('');
      setBookId('');
    }
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Issue & Return</Text>
        <Text style={styles.subtitle}>Manage book transactions</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'issue' && styles.tabActive]}
          onPress={() => setActiveTab('issue')}
        >
          <Ionicons 
            name="arrow-down-circle" 
            size={20} 
            color={activeTab === 'issue' ? '#FFFFFF' : '#10B981'} 
          />
          <Text style={[styles.tabText, activeTab === 'issue' && styles.tabTextActive]}>
            Issue Book
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'return' && styles.tabActive]}
          onPress={() => setActiveTab('return')}
        >
          <Ionicons 
            name="arrow-up-circle" 
            size={20} 
            color={activeTab === 'return' ? '#FFFFFF' : '#10B981'} 
          />
          <Text style={[styles.tabText, activeTab === 'return' && styles.tabTextActive]}>
            Return Book
          </Text>
        </TouchableOpacity>
      </View>

      {/* Issue/Return Form */}
      <View style={[globalStyles.card, styles.formCard]}>
        <Text style={styles.formTitle}>
          {activeTab === 'issue' ? 'Issue Book to Member' : 'Accept Book Return'}
        </Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Member ID</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter member ID"
            placeholderTextColor={theme.colors.text.muted}
            value={memberId}
            onChangeText={setMemberId}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Book ID</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter book ID"
            placeholderTextColor={theme.colors.text.muted}
            value={bookId}
            onChangeText={setBookId}
          />
        </View>

        <TouchableOpacity 
          style={[styles.submitButton, activeTab === 'issue' ? styles.issueButton : styles.returnButton]}
          onPress={activeTab === 'issue' ? handleIssueBook : handleReturnBook}
        >
          <Ionicons 
            name={activeTab === 'issue' ? 'arrow-down' : 'arrow-up'} 
            size={20} 
            color="#FFFFFF" 
          />
          <Text style={styles.submitButtonText}>
            {activeTab === 'issue' ? 'Issue Book' : 'Accept Return'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <ScrollView style={styles.transactionsList} showsVerticalScrollIndicator={false}>
          {transactions.map((transaction) => (
            <View key={transaction.id} style={[globalStyles.card, styles.transactionCard]}>
              <View style={styles.transactionHeader}>
                <View style={styles.transactionInfo}>
                  <Text style={styles.memberName}>{transaction.memberName}</Text>
                  <Text style={styles.memberId}>{transaction.memberId}</Text>
                  <Text style={styles.bookTitle}>{transaction.bookTitle}</Text>
                  <Text style={styles.bookId}>Book ID: {transaction.bookId}</Text>
                </View>
                <View style={[
                  styles.typeBadge,
                  { backgroundColor: transaction.type === 'issue' ? '#DCFCE7' : '#F0F9FF' }
                ]}>
                  <Ionicons 
                    name={transaction.type === 'issue' ? 'arrow-down' : 'arrow-up'} 
                    size={16} 
                    color={transaction.type === 'issue' ? '#16A34A' : '#0EA5E9'} 
                  />
                  <Text style={[
                    styles.typeText,
                    { color: transaction.type === 'issue' ? '#16A34A' : '#0EA5E9' }
                  ]}>
                    {transaction.type === 'issue' ? 'ISSUED' : 'RETURNED'}
                  </Text>
                </View>
              </View>

              <View style={styles.transactionDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Date:</Text>
                  <Text style={styles.detailValue}>{transaction.date}</Text>
                </View>
                {transaction.type === 'issue' ? (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Due Date:</Text>
                    <Text style={styles.detailValue}>{transaction.dueDate}</Text>
                  </View>
                ) : (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Fine:</Text>
                    <Text style={styles.detailValue}>₹{transaction.fine}</Text>
                  </View>
                )}
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Status:</Text>
                  <Text style={[
                    styles.statusText,
                    { color: transaction.status === 'active' ? '#10B981' : '#6B7280' }
                  ]}>
                    {transaction.status.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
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
  tabContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    paddingBottom: 0,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderColor: '#10B981',
  },
  tabActive: {
    backgroundColor: '#10B981',
  },
  tabText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: '#10B981',
    marginLeft: theme.spacing.sm,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  formCard: {
    margin: theme.spacing.lg,
    marginTop: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  formTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: theme.spacing.md,
  },
  inputLabel: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  textInput: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.md,
  },
  issueButton: {
    backgroundColor: '#10B981',
  },
  returnButton: {
    backgroundColor: '#3B82F6',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.sm,
  },
  section: {
    flex: 1,
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  transactionsList: {
    flex: 1,
  },
  transactionCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  transactionInfo: {
    flex: 1,
    marginRight: theme.spacing.md,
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
    marginBottom: theme.spacing.xs,
  },
  bookTitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  bookId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  transactionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default IssueReturnScreen;