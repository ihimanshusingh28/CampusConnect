// src/screens/admin/library/MemberManagementScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../../styles/global';
import { theme } from '../../../styles/theme';

const MemberManagementScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [members, setMembers] = useState([
    {
      id: 1,
      name: 'Aarav Sharma',
      memberId: 'STU2024001',
      type: 'Student',
      department: 'Computer Science',
      joinDate: '2023-08-01',
      booksIssued: 2,
      totalFine: 0,
      status: 'active'
    },
    {
      id: 2,
      name: 'Dr. Priya Patel',
      memberId: 'FAC2024001',
      type: 'Faculty',
      department: 'Computer Science',
      joinDate: '2022-01-15',
      booksIssued: 1,
      totalFine: 0,
      status: 'active'
    },
    {
      id: 3,
      name: 'Rohan Kumar',
      memberId: 'STU2024003',
      type: 'Student',
      department: 'Electronics',
      joinDate: '2023-08-01',
      booksIssued: 3,
      totalFine: 250,
      status: 'active'
    },
    {
      id: 4,
      name: 'Neha Singh',
      memberId: 'STU2024004',
      type: 'Student',
      department: 'Mechanical',
      joinDate: '2023-08-01',
      booksIssued: 0,
      totalFine: 0,
      status: 'inactive'
    }
  ]);

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.memberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleMemberStatus = (memberId) => {
    setMembers(prev => prev.map(member =>
      member.id === memberId 
        ? { ...member, status: member.status === 'active' ? 'inactive' : 'active' }
        : member
    ));
  };

  const getStatusColor = (status) => {
    return status === 'active' ? '#10B981' : '#6B7280';
  };

  const getTypeColor = (type) => {
    return type === 'Student' ? '#3B82F6' : '#8B5CF6';
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Member Management</Text>
          <Text style={styles.subtitle}>Manage library members and their accounts</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="person-add" size={20} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Member</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.colors.text.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search members by name, ID, or department..."
          placeholderTextColor={theme.colors.text.muted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{members.length}</Text>
          <Text style={styles.statLabel}>Total Members</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {members.filter(m => m.type === 'Student').length}
          </Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {members.filter(m => m.type === 'Faculty').length}
          </Text>
          <Text style={styles.statLabel}>Faculty</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {members.filter(m => m.status === 'active').length}
          </Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
      </View>

      {/* Members List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredMembers.map((member) => (
          <View key={member.id} style={[globalStyles.card, styles.memberCard]}>
            <View style={styles.memberHeader}>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <View style={styles.memberMeta}>
                  <Text style={styles.memberId}>{member.memberId}</Text>
                  <View style={[styles.typeBadge, { backgroundColor: `${getTypeColor(member.type)}20` }]}>
                    <Text style={[styles.typeText, { color: getTypeColor(member.type) }]}>
                      {member.type}
                    </Text>
                  </View>
                </View>
                <Text style={styles.memberDepartment}>{member.department}</Text>
              </View>
              
              <View style={styles.statusSection}>
                <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(member.status)}20` }]}>
                  <View style={[styles.statusDot, { backgroundColor: getStatusColor(member.status) }]} />
                  <Text style={[styles.statusText, { color: getStatusColor(member.status) }]}>
                    {member.status.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.memberDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Joined: {member.joinDate}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="book" size={16} color={theme.colors.text.muted} />
                  <Text style={styles.detailLabel}>Books: {member.booksIssued}</Text>
                </View>
              </View>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="cash" size={16} color={theme.colors.text.muted} />
                  <Text style={[
                    styles.detailLabel,
                    { color: member.totalFine > 0 ? '#EF4444' : theme.colors.text.muted }
                  ]}>
                    Fine: ₹{member.totalFine}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.memberActions}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.toggleButton]}
                onPress={() => toggleMemberStatus(member.id)}
              >
                <Ionicons 
                  name={member.status === 'active' ? 'pause-circle' : 'play-circle'} 
                  size={16} 
                  color={member.status === 'active' ? '#F59E0B' : '#10B981'} 
                />
                <Text style={[
                  styles.toggleText,
                  { color: member.status === 'active' ? '#F59E0B' : '#10B981' }
                ]}>
                  {member.status === 'active' ? 'Deactivate' : 'Activate'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.actionButton, styles.viewButton]}>
                <Ionicons name="eye" size={16} color={theme.colors.primary} />
                <Text style={styles.viewText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredMembers.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No members found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search criteria
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.lg,
    marginTop: 0,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: theme.spacing.sm,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#10B981',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  memberCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  memberHeader: {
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
  memberMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  memberId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginRight: theme.spacing.md,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  memberDepartment: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
  },
  statusSection: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  memberDetails: {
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
  },
  memberActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.sm,
    borderWidth: 1,
  },
  toggleButton: {
    borderColor: '#F59E0B',
    backgroundColor: `${'#F59E0B'}10`,
  },
  viewButton: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  toggleText: {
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

export default MemberManagementScreen;