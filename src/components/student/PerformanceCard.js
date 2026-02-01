// src/components/student/PerformanceCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const PerformanceCard = ({ data, onPress }) => {
  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return theme.colors.status.success;
    if (percentage >= 75) return theme.colors.status.warning;
    return theme.colors.status.error;
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 85) return 'Good';
    if (percentage >= 75) return 'Average';
    return 'Low';
  };

  return (
    <TouchableOpacity 
      style={[globalStyles.card, styles.container]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Academic Performance</Text>
        <Ionicons name="trending-up" size={20} color={theme.colors.primary} />
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <View style={[styles.circle, { backgroundColor: getAttendanceColor(data.overallAttendance) }]}>
            <Text style={styles.percentage}>{data.overallAttendance}%</Text>
          </View>
          <Text style={styles.statLabel}>Attendance</Text>
          <Text style={[styles.statStatus, { color: getAttendanceColor(data.overallAttendance) }]}>
            {getAttendanceStatus(data.overallAttendance)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <View style={[styles.circle, { backgroundColor: theme.colors.accent }]}>
            <Text style={styles.percentage}>{data.pendingAssignments}</Text>
          </View>
          <Text style={styles.statLabel}>Pending</Text>
          <Text style={styles.statStatus}>Assignments</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <View style={[styles.circle, { backgroundColor: theme.colors.secondary }]}>
            <Text style={styles.percentage}>{data.unreadAnnouncements}</Text>
          </View>
          <Text style={styles.statLabel}>New</Text>
          <Text style={styles.statStatus}>Alerts</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>View detailed analytics</Text>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.text.muted} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  circle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    ...theme.shadows.md,
  },
  percentage: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 2,
  },
  statStatus: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  footerText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginRight: theme.spacing.xs,
  },
});

export default PerformanceCard;