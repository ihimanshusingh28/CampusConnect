import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTeacherData } from '../../data/mockData/teacherData';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const ScheduleScreen = ({ navigation }) => {
  const teacherData = getTeacherData();
  const [selectedDay, setSelectedDay] = useState('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const getClassesForDay = (day) => {
    return teacherData.upcomingClasses.filter(classItem => {
      const classDay = classItem.date ? new Date(classItem.date).toLocaleDateString('en-US', { weekday: 'long' }) : 'Monday';
      return classDay === day;
    });
  };

  const getDayClasses = getClassesForDay(selectedDay);

  return (
    <View style={globalStyles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Teaching Schedule</Text>
          <Text style={styles.subtitle}>View your weekly class schedule</Text>
        </View>

        {/* Day Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.daySelector}
        >
          {days.map((day) => (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayButton,
                selectedDay === day && styles.dayButtonActive
              ]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[
                styles.dayButtonText,
                selectedDay === day && styles.dayButtonTextActive
              ]}>
                {day.slice(0, 3)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Selected Day Classes */}
        <View style={styles.classesSection}>
          <Text style={styles.sectionTitle}>{selectedDay}'s Classes</Text>
          
          {getDayClasses.length > 0 ? (
            <View style={styles.classesList}>
              {getDayClasses.map((classItem, index) => (
                <View key={index} style={styles.classCard}>
                  <View style={styles.classHeader}>
                    <Text style={styles.classCourse}>{classItem.course}</Text>
                    <Text style={styles.classTime}>{classItem.time}</Text>
                  </View>
                  
                  <Text style={styles.classTitle}>{classItem.title}</Text>
                  
                  <View style={styles.classDetails}>
                    <View style={styles.detailItem}>
                      <Ionicons name="location" size={16} color={theme.colors.text.muted} />
                      <Text style={styles.detailText}>{classItem.room}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Ionicons name="document" size={16} color={theme.colors.text.muted} />
                      <Text style={styles.detailText}>{classItem.topic}</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>View Details</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={64} color={theme.colors.text.muted} />
              <Text style={styles.emptyStateText}>No classes scheduled for {selectedDay}</Text>
            </View>
          )}
        </View>

        {/* Weekly Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Overview</Text>
          <View style={styles.weeklyOverview}>
            {days.map((day) => {
              const dayClasses = getClassesForDay(day);
              return (
                <View key={day} style={styles.weekDay}>
                  <Text style={styles.weekDayName}>{day.slice(0, 3)}</Text>
                  <View style={styles.classCount}>
                    <Text style={styles.classCountText}>{dayClasses.length}</Text>
                  </View>
                </View>
              );
            })}
          </View>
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
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
  },
  daySelector: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  dayButton: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  dayButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  dayButtonText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  dayButtonTextActive: {
    color: '#FFFFFF',
  },
  classesSection: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  section: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  classesList: {
    // Styles will be added for class cards
  },
  classCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  classCourse: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  classTime: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  classTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  classDetails: {
    marginBottom: theme.spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  detailText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginLeft: theme.spacing.sm,
  },
  actionButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  emptyStateText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.muted,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  weeklyOverview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  weekDay: {
    alignItems: 'center',
    flex: 1,
  },
  weekDayName: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
    fontWeight: '500',
  },
  classCount: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  classCountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default ScheduleScreen;