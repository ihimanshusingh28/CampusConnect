// src/components/student/AttendanceChart.js
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const { width: screenWidth } = Dimensions.get('window');

const AttendanceChart = ({ data, course }) => {
  const maxAttendance = Math.max(...data);
  const chartWidth = screenWidth - 80;
  const barWidth = (chartWidth - 60) / data.length;

  return (
    <View style={[globalStyles.card, styles.container]}>
      <View style={styles.header}>
        <Text style={styles.title}>Attendance Trend</Text>
        <Text style={styles.subtitle}>Last 15 days</Text>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.yAxis}>
          <Text style={styles.yLabel}>100%</Text>
          <Text style={styles.yLabel}>75%</Text>
          <Text style={styles.yLabel}>50%</Text>
          <Text style={styles.yLabel}>25%</Text>
          <Text style={styles.yLabel}>0%</Text>
        </View>

        <View style={styles.chart}>
          {data.map((value, index) => {
            const height = (value / 100) * 120;
            const color = value >= 75 ? theme.colors.status.success : 
                         value >= 60 ? theme.colors.status.warning : 
                         theme.colors.status.error;

            return (
              <View key={index} style={styles.barContainer}>
                <View style={[styles.bar, { height, backgroundColor: color }]} />
                <Text style={styles.barLabel}>{value}%</Text>
                <Text style={styles.dayLabel}>{index + 1}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: theme.colors.status.success }]} />
          <Text style={styles.legendText}>Good (≥75%)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: theme.colors.status.warning }]} />
          <Text style={styles.legendText}>Average (60-74%)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: theme.colors.status.error }]} />
          <Text style={styles.legendText}>Low (&lt;60%)</Text>
        </View>
      </View>
    </View>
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
  subtitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  chartContainer: {
    flexDirection: 'row',
    height: 160,
  },
  yAxis: {
    justifyContent: 'space-between',
    marginRight: theme.spacing.sm,
    paddingVertical: 10,
  },
  yLabel: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  chart: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  barContainer: {
    alignItems: 'center',
  },
  bar: {
    width: 12,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 10,
    color: theme.colors.text.primary,
    marginTop: 4,
    fontWeight: '600',
  },
  dayLabel: {
    fontSize: 10,
    color: theme.colors.text.muted,
    marginTop: 2,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: theme.colors.text.secondary,
  },
});

export default AttendanceChart;