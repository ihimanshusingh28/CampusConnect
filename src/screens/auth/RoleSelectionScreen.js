

// src/screens/auth/RoleSelectionScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const RoleSelectionScreen = ({ navigation }) => {
  const roles = [
    {
      id: 'student',
      title: 'Student',
      description: 'Access courses, assignments, and campus resources',
      icon: 'school',
      color: theme.colors.primary
    },
    {
      id: 'teacher',
      title: 'Teacher',
      description: 'Manage classes, mark attendance, and grade assignments',
      icon: 'person',
      color: theme.colors.secondary
    },
    {
      id: 'main_admin',
      title: 'Main Admin',
      description: 'Manage academic issues, electives, and student documents',
      icon: 'settings',
      color: '#8B5CF6' // Purple
    },
    {
      id: 'library_admin',
      title: 'Library Admin',
      description: 'Manage books, issue/return, and library operations',
      icon: 'library',
      color: '#10B981' // Green
    }
  ];

  const handleRoleSelect = (role) => {
    navigation.navigate('Login', { role });
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Campus Connect</Text>
          <Text style={styles.subtitle}>Choose your role to continue</Text>
        </View>

        {/* Role Cards */}
        <View style={styles.rolesContainer}>
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              style={[styles.roleCard, { borderLeftColor: role.color }]}
              onPress={() => handleRoleSelect(role.id)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: role.color }]}>
                <Ionicons name={role.icon} size={32} color="#FFFFFF" />
              </View>
              <View style={styles.roleContent}>
                <Text style={styles.roleTitle}>{role.title}</Text>
                <Text style={styles.roleDescription}>{role.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={theme.colors.text.muted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Demo Access */}
        <View style={styles.demoSection}>
          <Text style={styles.demoText}>Just exploring?</Text>
          <TouchableOpacity 
            style={styles.demoButton}
            onPress={() => navigation.navigate('Login', { role: 'student' })}
          >
            <Text style={styles.demoButtonText}>Try Demo Version</Text>
          </TouchableOpacity>
        </View>

        {/* Footer with Image and Developed By */}
        <View style={styles.footer}>
          {/* Image above the footer text */}
          <View style={styles.footerImageContainer}>
            <Image 
              source={require('../../../assets/images/Support.png')} // Replace with your image path
              style={styles.footerImage}
              resizeMode="contain"
            />
          </View>
          
          {/* Developed By Text */}
          <View style={styles.developedByContainer}>
            <Text style={styles.developedByText}>Developed by</Text>
            <Text style={styles.developerName}>HKS</Text>
            <Text style={styles.footerSubtext}>Campus Connect</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.xxl,
  },
  title: {
    fontSize: theme.typography.h1.fontSize,
    fontWeight: theme.typography.h1.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  rolesContainer: {
    gap: theme.spacing.md,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderLeftWidth: 4,
    ...theme.shadows.md,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: theme.borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  roleDescription: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.caption.lineHeight,
  },
  demoSection: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  demoText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  demoButton: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  demoButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
  },
footer: {
  alignItems: 'center',
  paddingVertical: theme.spacing.lg,
  borderTopWidth: 1,
  borderTopColor: theme.colors.border,
  marginTop: theme.spacing.lg,
},
footerImageContainer: {
  marginBottom: theme.spacing.lg,
  width: 200, // Bigger size
  height: 140, // Bigger size
  borderRadius: 20, // Square with slight rounded corners
  backgroundColor: theme.colors.surface, // Fallback background
  justifyContent: 'center',
  alignItems: 'center',
  ...theme.shadows.lg, // Add shadow for depth
  borderWidth: 2,
  borderColor: theme.colors.primary, // Border color
  overflow: 'hidden', // Ensure image stays within border
},
footerImage: {
  width: '100%', // Fill the container
  height: '100%', // Fill the container
  // Remove borderRadius from image since container handles it
},
developedByContainer: {
  alignItems: 'center',
},
developedByText: {
  fontSize: theme.typography.caption.fontSize,
  color: theme.colors.text.muted,
  marginBottom: 4,
},
developerName: {
  fontSize: theme.typography.body.fontSize,
  color: theme.colors.text.primary,
  fontWeight: '600',
  marginBottom: 2,
},
footerSubtext: {
  fontSize: theme.typography.caption.fontSize,
  color: theme.colors.text.muted,
}
});

export default RoleSelectionScreen;