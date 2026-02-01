// src/components/admin/library/LibraryStats.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../../styles/theme';

const LibraryStats = ({ stats }) => {
  const StatItem = ({ title, value, icon, color, change, subtitle }) => (
    <View style={[styles.statItem, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          <Ionicons name={icon} size={20} color="#FFFFFF" />
        </View>
        <View style={styles.statValues}>
          <Text style={styles.statValue}>{value}</Text>
          {change && (
            <Text style={[styles.statChange, { color: change > 0 ? '#10B981' : '#EF4444' }]}>
              {change > 0 ? '↗' : '↘'} {Math.abs(change)}%
            </Text>
          )}
        </View>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Library Statistics</Text>
      
      <View style={styles.statsGrid}>
        <StatItem
          title="Total Books"
          value={stats.totalBooks.toLocaleString()}
          icon="library"
          color="#10B981"
          change={5}
          subtitle="Across all categories"
        />
        
        <StatItem
          title="Issued Books"
          value={stats.issuedBooks.toLocaleString()}
          icon="book"
          color="#3B82F6"
          change={12}
          subtitle="Currently with members"
        />
        
        <StatItem
          title="Active Members"
          value={stats.activeMembers.toLocaleString()}
          icon="people"
          color="#8B5CF6"
          change={8}
          subtitle="Students & Faculty"
        />
        
        <StatItem
          title="Monthly Issues"
          value={stats.monthlyIssues.toLocaleString()}
          icon="trending-up"
          color="#F59E0B"
          change={15}
          subtitle="This month"
        />
        
        <StatItem
          title="Overdue Books"
          value={stats.overdueBooks.toLocaleString()}
          icon="time"
          color="#EF4444"
          change={-3}
          subtitle="Past due date"
        />
        
        <StatItem
          title="Collection Rate"
          value={`${stats.collectionRate}%`}
          icon="checkmark-circle"
          color="#06B6D4"
          change={2}
          subtitle="Fine collection efficiency"
        />
      </View>

      {/* Quick Insights */}
      <View style={styles.insightsSection}>
        <Text style={styles.insightsTitle}>Quick Insights</Text>
        <View style={styles.insightsGrid}>
          <View style={styles.insightItem}>
            <Ionicons name="trophy" size={16} color="#10B981" />
            <Text style={styles.insightText}>Most Popular: Computer Science</Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="time" size={16} color="#F59E0B" />
            <Text style={styles.insightText}>Avg. Return Time: 12 days</Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="school" size={16} color="#3B82F6" />
            <Text style={styles.insightText}>78% Student Members</Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="calendar" size={16} color="#8B5CF6" />
            <Text style={styles.insightText}>Peak Hours: 2-4 PM</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    margin: theme.spacing.lg,
    ...theme.shadows.md,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: theme.spacing.lg,
  },
  statItem: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    margin: '1%',
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  statValues: {
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  statTitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  statSubtitle: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  insightsSection: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.lg,
  },
  insightsTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  insightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  insightItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    margin: '1%',
  },
  insightText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
    flex: 1,
  },
});

export default LibraryStats;