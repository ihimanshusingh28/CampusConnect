import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { theme } from '../../styles/theme';

const EngagementChart = ({ data = [] }) => {
  // Default data if none provided
  const chartData = data.length > 0 ? data : [
    { course: 'CS101', engagement: 85 },
    { course: 'CS301', engagement: 76 },
    { course: 'CS450', engagement: 92 }
  ];

  const maxEngagement = Math.max(...chartData.map(item => item.engagement));
  const chartHeight = 150;

  const getBarColor = (engagement) => {
    if (engagement >= 80) return '#10B981'; // Green
    if (engagement >= 60) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  return (
    <View style={styles.container}>
      <View style={styles.chartContainer}>
        {chartData.map((item, index) => {
          const barHeight = (item.engagement / maxEngagement) * chartHeight;
          return (
            <View key={index} style={styles.barWrapper}>
              <View style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar,
                    { 
                      height: barHeight,
                      backgroundColor: getBarColor(item.engagement)
                    }
                  ]} 
                />
              </View>
              <View style={styles.labels}>
                <Text style={styles.percentageLabel}>{item.engagement}%</Text>
                <Text style={styles.courseLabel}>{item.course}</Text>
              </View>
            </View>
          );
        })}
      </View>
      
      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#10B981' }]} />
          <Text style={styles.legendText}>High (80-100%)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#F59E0B' }]} />
          <Text style={styles.legendText}>Medium (60-79%)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#EF4444' }]} />
          <Text style={styles.legendText}>Low (Below 60%)</Text>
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
    ...theme.shadows.sm,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 180,
    marginBottom: theme.spacing.lg,
  },
  barWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 150,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  bar: {
    width: 30,
    borderRadius: theme.borderRadius.sm,
    minHeight: 10,
  },
  labels: {
    alignItems: 'center',
  },
  percentageLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  courseLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: theme.colors.text.secondary,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.xs,
    marginHorizontal: theme.spacing.sm,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: theme.spacing.xs,
  },
  legendText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
});

export default EngagementChart;