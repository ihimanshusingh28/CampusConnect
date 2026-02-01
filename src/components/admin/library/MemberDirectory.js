// src/components/admin/library/MemberDirectory.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../../styles/theme';
import { globalStyles } from '../../../../styles/global';

const MemberDirectory = ({ members, onViewMember, onEditMember, onToggleStatus }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [memberType, setMemberType] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.memberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = memberType === 'all' || member.type === memberType;
    const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? '#10B981' : '#6B7280';
  };

  const getTypeColor = (type) => {
    return type === 'Student' ? '#3B82F6' : '#8B5CF6';
  };

  return (
    <View style={globalStyles.container}>
      {/* Search and Filters */}
      <View style={styles.filterSection}>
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

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterChip, memberType === 'all' && styles.filterChipActive]}
            onPress={() => setMemberType('all')}
          >
            <Text style={[styles.filterChipText, memberType === 'all' && styles.filterChipTextActive]}>
              All Types
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterChip, memberType === 'Student' && styles.filterChipActive]}
            onPress={() => setMemberType('Student')}
          >
            <Ionicons name="school" size={14} color={memberType === 'Student' ? '#FFFFFF' : '#3B82F6'} />
            <Text style={[styles.filterChipText, memberType === 'Student' && styles.filterChipTextActive]}>
              Students
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterChip, memberType === 'Faculty' && styles.filterChipActive]}
            onPress={() => setMemberType('Faculty')}
          >
            <Ionicons name="person" size={14} color={memberType === 'Faculty' ? '#FFFFFF' : '#8B5CF6'} />
            <Text style={[styles.filterChipText, memberType === 'Faculty' && styles.filterChipTextActive]}>
              Faculty
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterChip, statusFilter === 'all' && styles.filterChipActive]}
            onPress={() => setStatusFilter('all')}
          >
            <Text style={[styles.filterChipText, statusFilter === 'all' && styles.filterChipTextActive]}>
              All Status
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterChip, statusFilter === 'active' && styles.filterChipActive]}
            onPress={() => setStatusFilter('active')}
          >
            <View style={[styles.statusDot, { backgroundColor: '#10B981' }]} />
            <Text style={[styles.filterChipText, statusFilter === 'active' && styles.filterChipTextActive]}>
              Active
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterChip, statusFilter === 'inactive' && styles.filterChipActive]}
            onPress={() => setStatusFilter('inactive')}
          >
            <View style={[styles.statusDot, { backgroundColor: '#6B7280' }]} />
            <Text style={[styles.filterChipText, statusFilter === 'inactive' && styles.filterChipTextActive]}>
              Inactive
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Members List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredMembers.map((member) => (
          <View key={member.id} style={[globalStyles.card, styles.memberCard]}>
            <View style={styles.memberHeader}>
              <View style={styles.memberAvatar}>
                <Text style={styles.avatarText}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberId}>{member.memberId}</Text>
                <View style={styles.memberMeta}>
                  <View style={[styles.typeBadge, { backgroundColor: `${getTypeColor(member.type)}20` }]}>
                    <Text style={[styles.typeText, { color: getTypeColor(member.type) }]}>
                      {member.type}
                    </Text>
                  </View>
                  <Text style={styles.department}>{member.department}</Text>
                </View>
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

            <View style={styles.memberStats}>
              <View style={styles.statItem}>
                <Ionicons name="book" size={16} color={theme.colors.text.muted} />
                <Text style={styles.statValue}>{member.booksIssued}</Text>
                <Text style={styles.statLabel}>Books Issued</Text>
              </View>
              
              <View style={styles.statItem}>
                <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
                <Text style={styles.statValue}>{member.joinDate}</Text>
                <Text style={styles.statLabel}>Joined</Text>
              </View>
              
              <View style={styles.statItem}>
                <Ionicons name="cash" size={16} color={member.totalFine > 0 ? '#EF4444' : theme.colors.text.muted} />
                <Text style={[styles.statValue, { color: member.totalFine > 0 ? '#EF4444' : theme.colors.text.primary }]}>
                  ₹{member.totalFine}
                </Text>
                <Text style={styles.statLabel}>Total Fine</Text>
              </View>
            </View>

            <View style={styles.memberActions}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.viewButton]}
                onPress={() => onViewMember(member)}
              >
                <Ionicons name="eye" size={16} color={theme.colors.primary} />
                <Text style={styles.viewText}>View</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.editButton]}
                onPress={() => onEditMember(member)}
              >
                <Ionicons name="create" size={16} color="#F59E0B" />
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.toggleButton]}
                onPress={() => onToggleStatus(member.id)}
              >
                <Ionicons 
                  name={member.status === 'active' ? 'pause-circle' : 'play-circle'} 
                  size={16} 
                  color={member.status === 'active' ? '#EF4444' : '#10B981'} 
                />
                <Text style={[
                  styles.toggleText,
                  { color: member.status === 'active' ? '#EF4444' : '#10B981' }
                ]}>
                  {member.status === 'active' ? 'Deactivate' : 'Activate'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredMembers.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No members found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search criteria or filters
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  filterSection: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: theme.spacing.sm,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
  },
  filterRow: {
    marginBottom: theme.spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterChipActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  filterChipText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
    marginLeft: 6,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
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
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  memberId: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.xs,
  },
  memberMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.sm,
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  department: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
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
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  memberStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginVertical: 2,
  },
  statLabel: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  memberActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
  },
  viewButton: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  editButton: {
    borderColor: '#F59E0B',
    backgroundColor: `${'#F59E0B'}10`,
  },
  toggleButton: {
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  viewText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  editText: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  toggleText: {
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

export default MemberDirectory;