import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTeacherData } from '../../data/mockData/teacherData';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const AnnouncementScreen = ({ navigation }) => {
  const teacherData = getTeacherData();
  const [activeTab, setActiveTab] = useState('view');
  const [announcementForm, setAnnouncementForm] = useState({
    title: '',
    content: '',
    course: 'all',
    priority: 'medium'
  });

  const handleCreateAnnouncement = () => {
    // Handle announcement creation
    console.log('Creating announcement:', announcementForm);
    setActiveTab('view');
    setAnnouncementForm({ title: '', content: '', course: 'all', priority: 'medium' });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Announcements</Text>
          <Text style={styles.subtitle}>Communicate with your students</Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'view' && styles.tabActive]}
            onPress={() => setActiveTab('view')}
          >
            <Text style={[styles.tabText, activeTab === 'view' && styles.tabTextActive]}>
              View All
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'create' && styles.tabActive]}
            onPress={() => setActiveTab('create')}
          >
            <Text style={[styles.tabText, activeTab === 'create' && styles.tabTextActive]}>
              Create New
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'view' ? (
          /* View Announcements */
          <View style={styles.announcementsList}>
            {teacherData.announcements.map((announcement, index) => (
              <View key={announcement.id} style={styles.announcementCard}>
                <View style={styles.announcementHeader}>
                  <View style={styles.announcementTitleSection}>
                    <Text style={styles.announcementTitle}>{announcement.title}</Text>
                    <View style={[
                      styles.priorityBadge,
                      { backgroundColor: getPriorityColor(announcement.priority) }
                    ]}>
                      <Text style={styles.priorityText}>{announcement.priority}</Text>
                    </View>
                  </View>
                  <Text style={styles.announcementDate}>{announcement.date}</Text>
                </View>
                
                <Text style={styles.announcementContent}>{announcement.content}</Text>
                
                <View style={styles.announcementFooter}>
                  <View style={styles.courseTag}>
                    <Ionicons name="school" size={14} color={theme.colors.text.muted} />
                    <Text style={styles.courseTagText}>{announcement.course}</Text>
                  </View>
                  <View style={styles.actions}>
                    <TouchableOpacity style={styles.actionButton}>
                      <Ionicons name="pencil" size={16} color={theme.colors.primary} />
                      <Text style={styles.actionText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                      <Ionicons name="trash" size={16} color="#EF4444" />
                      <Text style={[styles.actionText, { color: '#EF4444' }]}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ) : (
          /* Create Announcement */
          <View style={styles.createForm}>
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Title</Text>
              <TextInput
                style={styles.textInput}
                value={announcementForm.title}
                onChangeText={(text) => setAnnouncementForm({...announcementForm, title: text})}
                placeholder="Enter announcement title"
                placeholderTextColor={theme.colors.text.muted}
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Content</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                value={announcementForm.content}
                onChangeText={(text) => setAnnouncementForm({...announcementForm, content: text})}
                placeholder="Enter announcement content"
                placeholderTextColor={theme.colors.text.muted}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Course</Text>
              <View style={styles.courseOptions}>
                <TouchableOpacity
                  style={[
                    styles.courseOption,
                    announcementForm.course === 'all' && styles.courseOptionActive
                  ]}
                  onPress={() => setAnnouncementForm({...announcementForm, course: 'all'})}
                >
                  <Text style={[
                    styles.courseOptionText,
                    announcementForm.course === 'all' && styles.courseOptionTextActive
                  ]}>
                    All Courses
                  </Text>
                </TouchableOpacity>
                {teacherData.courses.map((course) => (
                  <TouchableOpacity
                    key={course.id}
                    style={[
                      styles.courseOption,
                      announcementForm.course === course.id && styles.courseOptionActive
                    ]}
                    onPress={() => setAnnouncementForm({...announcementForm, course: course.id})}
                  >
                    <Text style={[
                      styles.courseOptionText,
                      announcementForm.course === course.id && styles.courseOptionTextActive
                    ]}>
                      {course.code}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Priority</Text>
              <View style={styles.priorityOptions}>
                {['high', 'medium', 'low'].map((priority) => (
                  <TouchableOpacity
                    key={priority}
                    style={[
                      styles.priorityOption,
                      announcementForm.priority === priority && styles.priorityOptionActive,
                      { borderColor: getPriorityColor(priority) }
                    ]}
                    onPress={() => setAnnouncementForm({...announcementForm, priority})}
                  >
                    <Text style={[
                      styles.priorityOptionText,
                      announcementForm.priority === priority && { color: getPriorityColor(priority) }
                    ]}>
                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity 
              style={styles.submitButton}
              onPress={handleCreateAnnouncement}
            >
              <Text style={styles.submitButtonText}>Publish Announcement</Text>
            </TouchableOpacity>
          </View>
        )}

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
  tabContainer: {
    flexDirection: 'row',
    margin: theme.spacing.lg,
    marginTop: 0,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: 4,
    ...theme.shadows.sm,
  },
  tab: {
    flex: 1,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderRadius: theme.borderRadius.sm,
  },
  tabActive: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  announcementsList: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  announcementCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  announcementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  announcementTitleSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  announcementTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  priorityBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  announcementDate: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  announcementContent: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  announcementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary + '20',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  courseTagText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.primary,
    fontWeight: '500',
    marginLeft: theme.spacing.xs,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: theme.spacing.lg,
  },
  actionText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.primary,
    fontWeight: '500',
    marginLeft: theme.spacing.xs,
  },
  createForm: {
    padding: theme.spacing.lg,
  },
  formSection: {
    marginBottom: theme.spacing.lg,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  textInput: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  courseOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  courseOption: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  courseOptionActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  courseOptionText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  courseOptionTextActive: {
    color: '#FFFFFF',
  },
  priorityOptions: {
    flexDirection: 'row',
  },
  priorityOption: {
    flex: 1,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    marginRight: theme.spacing.sm,
    alignItems: 'center',
  },
  priorityOptionActive: {
    backgroundColor: theme.colors.primary + '10',
  },
  priorityOptionText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.md,
    ...theme.shadows.sm,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default AnnouncementScreen;