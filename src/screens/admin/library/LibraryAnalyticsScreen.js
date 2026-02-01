// src/screens/admin/library/LibraryAnalyticsScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../../styles/global';
import { theme } from '../../../styles/theme';

const LibraryAnalyticsScreen = () => {
  const analyticsData = {
    overview: {
      totalBooks: 12547,
      issuedBooks: 892,
      activeMembers: 2845,
      totalFines: 12500,
      monthlyIssues: 345,
      monthlyReturns: 312
    },
    popularCategories: [
      { name: 'Computer Science', count: 3245, percentage: 26 },
      { name: 'Mathematics', count: 1876, percentage: 15 },
      { name: 'Physics', count: 1567, percentage: 12 },
      { name: 'Literature', count: 1345, percentage: 11 },
      { name: 'Chemistry', count: 987, percentage: 8 }
    ],
    monthlyStats: [
      { month: 'Jan', issues: 345, returns: 312 },
      { month: 'Feb', issues: 298, returns: 287 },
      { month: 'Mar', issues: 412, returns: 398 },
      { month: 'Apr', issues: 367, returns: 354 },
      { month: 'May', issues: 289, returns: 276 }
    ]
  };

  const StatCard = ({ title, value, icon, color, change }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          <Ionicons name={icon} size={20} color="#FFFFFF" />
        </View>
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
      {change && (
        <Text style={[styles.statChange, { color: change > 0 ? '#10B981' : '#EF4444' }]}>
          {change > 0 ? '+' : ''}{change}% from last month
        </Text>
      )}
    </View>
  );

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Library Analytics</Text>
        <Text style={styles.subtitle}>Comprehensive library usage statistics</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Overview Stats */}
        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard
            title="Total Books"
            value={analyticsData.overview.totalBooks}
            icon="library"
            color="#10B981"
          />
          <StatCard
            title="Issued Books"
            value={analyticsData.overview.issuedBooks}
            icon="book"
            color="#3B82F6"
            change={12}
          />
          <StatCard
            title="Active Members"
            value={analyticsData.overview.activeMembers}
            icon="people"
            color="#8B5CF6"
            change={8}
          />
          <StatCard
            title="Total Fines"
            value={`₹${analyticsData.overview.totalFines}`}
            icon="cash"
            color="#F59E0B"
            change={-5}
          />
        </View>

        {/* Monthly Activity */}
        <View style={[globalStyles.card, styles.monthlyCard]}>
          <Text style={styles.cardTitle}>Monthly Activity</Text>
          <View style={styles.monthlyHeader}>
            <Text style={styles.monthlyLabel}>Month</Text>
            <Text style={styles.monthlyLabel}>Books Issued</Text>
            <Text style={styles.monthlyLabel}>Books Returned</Text>
          </View>
          {analyticsData.monthlyStats.map((stat, index) => (
            <View key={index} style={styles.monthlyRow}>
              <Text style={styles.monthText}>{stat.month}</Text>
              <View style={styles.barContainer}>
                <View 
                  style={[styles.issueBar, { width: `${(stat.issues / 500) * 100}%` }]} 
                />
                <Text style={styles.barValue}>{stat.issues}</Text>
              </View>
              <View style={styles.barContainer}>
                <View 
                  style={[styles.returnBar, { width: `${(stat.returns / 500) * 100}%` }]} 
                />
                <Text style={styles.barValue}>{stat.returns}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Popular Categories */}
        <View style={[globalStyles.card, styles.categoriesCard]}>
          <Text style={styles.cardTitle}>Popular Categories</Text>
          {analyticsData.popularCategories.map((category, index) => (
            <View key={index} style={styles.categoryItem}>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryCount}>{category.count} books</Text>
              </View>
              <View style={styles.progressContainer}>
                <View 
                  style={[styles.progressBar, { width: `${category.percentage}%` }]} 
                />
                <Text style={styles.percentageText}>{category.percentage}%</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Insights */}
        <View style={[globalStyles.card, styles.insightsCard]}>
          <Text style={styles.cardTitle}>Quick Insights</Text>
          <View style={styles.insightItem}>
            <Ionicons name="trending-up" size={20} color="#10B981" />
            <Text style={styles.insightText}>
              Computer Science books are most popular (26% of total issues)
            </Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="time" size={20} color="#F59E0B" />
            <Text style={styles.insightText}>
              Average book return time: 12 days
            </Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="people" size={20} color="#3B82F6" />
            <Text style={styles.insightText}>
              78% of students are active library members
            </Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="cash" size={20} color="#EF4444" />
            <Text style={styles.insightText}>
              Fine collection efficiency: 92%
            </Text>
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
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: theme.spacing.lg,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
  },
  statTitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: '500',
    marginBottom: 4,
  },
  statChange: {
    fontSize: 10,
    fontWeight: '600',
  },
  monthlyCard: {
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  categoriesCard: {
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  insightsCard: {
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  cardTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  },
  monthlyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  monthlyLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  monthlyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  monthText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  barContainer: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: theme.spacing.sm,
  },
  issueBar: {
    height: 8,
    backgroundColor: '#10B981',
    borderRadius: 4,
    marginRight: theme.spacing.sm,
  },
  returnBar: {
    height: 8,
    backgroundColor: '#3B82F6',
    borderRadius: 4,
    marginRight: theme.spacing.sm,
  },
  barValue: {
    fontSize: 12,
    color: theme.colors.text.primary,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'right',
  },
  categoryItem: {
    marginBottom: theme.spacing.md,
  },
  categoryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  categoryName: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  categoryCount: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  progressContainer: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    position: 'relative',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
  },
  percentageText: {
    position: 'absolute',
    right: 0,
    top: -20,
    fontSize: 12,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  insightText: {
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
    lineHeight: 20,
  },
});

export default LibraryAnalyticsScreen;