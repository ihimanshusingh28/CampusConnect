// src/components/student/TicketForm.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const TicketForm = ({ onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    category: '',
    subject: '',
    description: '',
    priority: 'medium',
    attachment: null
  });

  const categories = [
    { id: 'academic', label: 'Academic', icon: 'school' },
    { id: 'technical', label: 'Technical', icon: 'laptop' },
    { id: 'hostel', label: 'Hostel', icon: 'home' },
    { id: 'administration', label: 'Administration', icon: 'business' },
    { id: 'library', label: 'Library', icon: 'library' },
    { id: 'other', label: 'Other', icon: 'help-circle' }
  ];

  const priorities = [
    { id: 'low', label: 'Low', color: theme.colors.status.success },
    { id: 'medium', label: 'Medium', color: theme.colors.status.warning },
    { id: 'high', label: 'High', color: theme.colors.status.error },
    { id: 'urgent', label: 'Urgent', color: theme.colors.status.error }
  ];

  const handleSubmit = () => {
    if (!formData.category) {
      Alert.alert('Error', 'Please select a category');
      return;
    }
    if (!formData.subject.trim()) {
      Alert.alert('Error', 'Please enter a subject');
      return;
    }
    if (!formData.description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }

    onSubmit({
      ...formData,
      id: Date.now().toString(),
      status: 'open',
      createdAt: new Date().toISOString(),
      ticketNumber: `TKT${Date.now().toString().slice(-6)}`
    });
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Raise a Helpdesk Ticket</Text>
          <Text style={styles.subtitle}>
            Fill out the form below and our team will get back to you soon.
          </Text>
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category *</Text>
          <Text style={styles.sectionSubtitle}>Select the most relevant category</Text>
          
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryCard,
                  formData.category === category.id && styles.categoryCardSelected
                ]}
                onPress={() => updateFormData('category', category.id)}
              >
                <View style={[
                  styles.categoryIcon,
                  { backgroundColor: formData.category === category.id ? theme.colors.primary : theme.colors.surface }
                ]}>
                  <Ionicons 
                    name={category.icon} 
                    size={20} 
                    color={formData.category === category.id ? '#FFFFFF' : theme.colors.text.primary} 
                  />
                </View>
                <Text style={[
                  styles.categoryLabel,
                  formData.category === category.id && styles.categoryLabelSelected
                ]}>
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Priority Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Priority</Text>
          <Text style={styles.sectionSubtitle}>How urgent is your issue?</Text>
          
          <View style={styles.prioritiesContainer}>
            {priorities.map((priority) => (
              <TouchableOpacity
                key={priority.id}
                style={[
                  styles.priorityButton,
                  formData.priority === priority.id && styles.priorityButtonSelected,
                  { borderColor: priority.color }
                ]}
                onPress={() => updateFormData('priority', priority.id)}
              >
                <View style={[styles.priorityDot, { backgroundColor: priority.color }]} />
                <Text style={[
                  styles.priorityLabel,
                  formData.priority === priority.id && { color: priority.color }
                ]}>
                  {priority.label}
                </Text>
                {formData.priority === priority.id && (
                  <Ionicons name="checkmark" size={16} color={priority.color} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Subject Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subject *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Brief description of your issue"
            placeholderTextColor={theme.colors.text.muted}
            value={formData.subject}
            onChangeText={(text) => updateFormData('subject', text)}
            maxLength={100}
          />
          <Text style={styles.charCount}>
            {formData.subject.length}/100 characters
          </Text>
        </View>

        {/* Description Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description *</Text>
          <TextInput
            style={[styles.textInput, styles.textArea]}
            placeholder="Please provide detailed information about your issue..."
            placeholderTextColor={theme.colors.text.muted}
            value={formData.description}
            onChangeText={(text) => updateFormData('description', text)}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            maxLength={1000}
          />
          <Text style={styles.charCount}>
            {formData.description.length}/1000 characters
          </Text>
        </View>

        {/* Attachment Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Attachment (Optional)</Text>
          <TouchableOpacity style={styles.attachmentButton}>
            <Ionicons name="attach" size={20} color={theme.colors.primary} />
            <Text style={styles.attachmentText}>Add file or screenshot</Text>
          </TouchableOpacity>
          {formData.attachment && (
            <View style={styles.attachmentPreview}>
              <Ionicons name="document" size={16} color={theme.colors.text.primary} />
              <Text style={styles.attachmentName}>{formData.attachment.name}</Text>
              <TouchableOpacity onPress={() => updateFormData('attachment', null)}>
                <Ionicons name="close" size={16} color={theme.colors.status.error} />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]}
          onPress={onCancel}
          disabled={isLoading}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.button, 
            styles.submitButton,
            (!formData.category || !formData.subject || !formData.description) && styles.submitButtonDisabled
          ]}
          onPress={handleSubmit}
          disabled={!formData.category || !formData.subject || !formData.description || isLoading}
        >
          {isLoading ? (
            <Text style={styles.submitButtonText}>Submitting...</Text>
          ) : (
            <Text style={styles.submitButtonText}>Submit Ticket</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
  },
  container: {
    flex: 1,
  },
  header: {
    marginBottom: theme.spacing.xl,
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
    lineHeight: 20,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  sectionSubtitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -theme.spacing.xs,
  },
  categoryCard: {
    width: '30%',
    alignItems: 'center',
    padding: theme.spacing.md,
    margin: theme.spacing.xs,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...theme.shadows.sm,
  },
  categoryCardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  categoryLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
    textAlign: 'center',
  },
  categoryLabelSelected: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  prioritiesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.sm,
    marginHorizontal: theme.spacing.xs,
    borderWidth: 2,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
  },
  priorityButtonSelected: {
    backgroundColor: `${theme.colors.primary}10`,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: theme.spacing.xs,
  },
  priorityLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
    marginRight: theme.spacing.xs,
  },
  textInput: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    textAlign: 'right',
    marginTop: theme.spacing.xs,
  },
  attachmentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
  },
  attachmentText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.primary,
    fontWeight: '500',
    marginLeft: theme.spacing.sm,
  },
  attachmentPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.sm,
  },
  attachmentName: {
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  button: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.md,
  },
  cancelButtonText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    ...theme.shadows.md,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontSize: theme.typography.body.fontSize,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default TicketForm;