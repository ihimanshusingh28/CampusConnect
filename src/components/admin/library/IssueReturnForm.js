// src/components/admin/library/IssueReturnForm.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../../styles/theme';
import { globalStyles } from '../../../../styles/global';

const IssueReturnForm = ({ type, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    memberId: '',
    bookId: '',
    memberName: '',
    bookTitle: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!formData.memberId.trim() || !formData.bookId.trim()) {
      Alert.alert('Error', 'Please enter both Member ID and Book ID');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call to validate and process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const transactionData = {
        ...formData,
        type: type,
        date: new Date().toISOString().split('T')[0],
        transactionId: `TXN${Date.now().toString().slice(-6)}`
      };

      if (type === 'issue') {
        transactionData.dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      }

      onSubmit(transactionData);
      
      // Reset form
      setFormData({
        memberId: '',
        bookId: '',
        memberName: '',
        bookTitle: ''
      });
      
      Alert.alert('Success', `${type === 'issue' ? 'Book issued' : 'Book returned'} successfully!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to process transaction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLookup = async (field, value) => {
    if (value.length < 3) return;

    // Simulate member/book lookup
    if (field === 'memberId') {
      const mockMembers = {
        'STU2024001': 'Aarav Sharma',
        'STU2024003': 'Rohan Kumar',
        'FAC2024001': 'Dr. Priya Patel'
      };
      
      const memberName = mockMembers[value];
      if (memberName) {
        setFormData(prev => ({ ...prev, memberName }));
      }
    } else if (field === 'bookId') {
      const mockBooks = {
        'BK001': 'Data Structures and Algorithms',
        'BK002': 'Advanced Database Systems',
        'BK003': 'Operating System Concepts'
      };
      
      const bookTitle = mockBooks[value];
      if (bookTitle) {
        setFormData(prev => ({ ...prev, bookTitle }));
      }
    }
  };

  return (
    <View style={[globalStyles.card, styles.container]}>
      <View style={styles.header}>
        <View style={styles.typeIndicator}>
          <Ionicons 
            name={type === 'issue' ? 'arrow-down-circle' : 'arrow-up-circle'} 
            size={24} 
            color={type === 'issue' ? '#10B981' : '#3B82F6'} 
          />
          <Text style={styles.typeText}>
            {type === 'issue' ? 'Issue Book' : 'Return Book'}
          </Text>
        </View>
        <TouchableOpacity onPress={onCancel} style={styles.closeButton}>
          <Ionicons name="close" size={24} color={theme.colors.text.muted} />
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        {/* Member Information */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Member ID *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter member ID (e.g., STU2024001)"
            placeholderTextColor={theme.colors.text.muted}
            value={formData.memberId}
            onChangeText={(text) => {
              setFormData(prev => ({ ...prev, memberId: text, memberName: '' }));
              handleLookup('memberId', text);
            }}
            autoCapitalize="characters"
          />
          {formData.memberName ? (
            <Text style={styles.lookupResult}>Member: {formData.memberName}</Text>
          ) : formData.memberId.length > 0 && (
            <Text style={styles.lookupError}>Member not found</Text>
          )}
        </View>

        {/* Book Information */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Book ID *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter book ID (e.g., BK001)"
            placeholderTextColor={theme.colors.text.muted}
            value={formData.bookId}
            onChangeText={(text) => {
              setFormData(prev => ({ ...prev, bookId: text, bookTitle: '' }));
              handleLookup('bookId', text);
            }}
            autoCapitalize="characters"
          />
          {formData.bookTitle ? (
            <Text style={styles.lookupResult}>Book: {formData.bookTitle}</Text>
          ) : formData.bookId.length > 0 && (
            <Text style={styles.lookupError}>Book not found</Text>
          )}
        </View>

        {/* Additional Information */}
        {type === 'issue' && (
          <View style={styles.infoSection}>
            <View style={styles.infoItem}>
              <Ionicons name="calendar" size={16} color={theme.colors.text.muted} />
              <Text style={styles.infoText}>
                Due Date: {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="time" size={16} color={theme.colors.text.muted} />
              <Text style={styles.infoText}>Loan Period: 14 days</Text>
            </View>
          </View>
        )}

        {type === 'return' && formData.memberName && formData.bookTitle && (
          <View style={styles.returnInfo}>
            <Text style={styles.returnTitle}>Return Details</Text>
            <View style={styles.returnDetails}>
              <Text style={styles.returnText}>
                {formData.memberName} is returning "{formData.bookTitle}"
              </Text>
              <View style={styles.fineSection}>
                <Ionicons name="cash" size={16} color="#10B981" />
                <Text style={styles.fineText}>No overdue fines</Text>
              </View>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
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
              (!formData.memberId || !formData.bookId) && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            disabled={!formData.memberId || !formData.bookId || isLoading}
          >
            {isLoading ? (
              <Text style={styles.submitButtonText}>Processing...</Text>
            ) : (
              <>
                <Ionicons 
                  name={type === 'issue' ? 'arrow-down' : 'arrow-up'} 
                  size={20} 
                  color="#FFFFFF" 
                />
                <Text style={styles.submitButtonText}>
                  {type === 'issue' ? 'Issue Book' : 'Accept Return'}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  typeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeText: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
  },
  closeButton: {
    padding: theme.spacing.xs,
  },
  form: {
    // Form styles
  },
  inputGroup: {
    marginBottom: theme.spacing.lg,
  },
  inputLabel: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  textInput: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  lookupResult: {
    fontSize: theme.typography.caption.fontSize,
    color: '#10B981',
    marginTop: theme.spacing.xs,
    fontWeight: '500',
  },
  lookupError: {
    fontSize: theme.typography.caption.fontSize,
    color: '#EF4444',
    marginTop: theme.spacing.xs,
  },
  infoSection: {
    backgroundColor: `${theme.colors.primary}10`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  infoText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
  },
  returnInfo: {
    backgroundColor: `${'#10B981'}10`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  returnTitle: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  returnDetails: {
    // Details styles
  },
  returnText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  fineSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fineText: {
    fontSize: theme.typography.caption.fontSize,
    color: '#10B981',
    marginLeft: theme.spacing.sm,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: theme.spacing.xs,
  },
  cancelButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  submitButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  cancelButtonText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.sm,
  },
});

export default IssueReturnForm;