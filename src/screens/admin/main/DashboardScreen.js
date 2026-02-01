src/screens/admin/main/DashboardScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../../context/AuthContext';
import { getMainAdminData } from '../../../data/mockData/adminData';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';

// Import All Components
import DocumentVerificationQueue from '../../../components/admin/main/DocumentVerificationQueue';
import ElectiveRequests from '../../../components/admin/main/ElectiveRequests';
import ExamFormStatus from '../../../components/admin/main/ExamFormStatus';
import IssueQueue from '../../../components/admin/main/IssueQueue';
import ResultDiscrepancyQueue from '../../../components/admin/main/ResultDiscrepancyQueue';

const MainAdminDashboardScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const adminData = getMainAdminData();

  const StatCard = ({ title, value, icon, color, onPress }) => (
    <TouchableOpacity 
      style={[styles.statCard, { borderLeftColor: color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          <Ionicons name={icon} size={20} color="#FFFFFF" />
        </View>
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome, {user?.name}</Text>
            <Text style={styles.role}>Main Administrator</Text>
            <Text style={styles.department}>Administration Department</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={20} color={theme.colors.text.muted} />
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <Text style={styles.sectionTitle}>System Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard
            title="Pending Issues"
            value={adminData.stats.pendingIssues}
            icon="warning"
            color="#EF4444"
            onPress={() => navigation.navigate('Issues')}
          />
          <StatCard
            title="Elective Requests"
            value={adminData.stats.electiveRequests}
            icon="swap-horizontal"
            color="#8B5CF6"
            onPress={() => navigation.navigate('ElectiveManagement')}
          />
          <StatCard
            title="Exam Forms"
            value={adminData.stats.examFormIssues}
            icon="document-text"
            color="#F59E0B"
            onPress={() => navigation.navigate('ExamForms')}
          />
          <StatCard
            title="Result Issues"
            value={adminData.stats.resultDiscrepancies}
            icon="trophy"
            color="#10B981"
            onPress={() => navigation.navigate('ResultDiscrepancy')}
          />
          <StatCard
            title="Documents"
            value={adminData.stats.documentVerifications}
            icon="folder"
            color="#3B82F6"
            onPress={() => navigation.navigate('DocumentVerification')}
          />
          <StatCard
            title="Resolved Today"
            value={adminData.stats.resolvedToday}
            icon="checkmark-done"
            color="#06B6D4"
            onPress={() => navigation.navigate('ResolvedIssues')}
          />
        </View>

        {/* TOP PRIORITY: Most Urgent Items */}
        <View style={styles.prioritySection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="alert-circle" size={20} color="#EF4444" />
              <Text style={styles.priorityTitle}>Top Priority</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Issues')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {/* Issue Queue (Most Urgent) */}
          <IssueQueue
            onItemPress={(issueId) => navigation.navigate('Issues', { 
              selectedIssueId: issueId 
            })}
            maxItems={2}
          />
        </View>

        {/* ACADEMIC SECTION */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="school" size={20} color={theme.colors.primary} />
              <Text style={styles.sectionTitle}>Academic Management</Text>
            </View>
          </View>

          {/* Result Discrepancy Queue */}
          <ResultDiscrepancyQueue
            onItemPress={(discId) => navigation.navigate('ResultDiscrepancy', { 
              selectedDiscId: discId 
            })}
            maxItems={2}
          />

          {/* Exam Form Status */}
          <ExamFormStatus
            onViewAll={() => navigation.navigate('ExamForms')}
          />

          {/* Elective Requests */}
          <ElectiveRequests
            onItemPress={(reqId) => navigation.navigate('ElectiveManagement', { 
              selectedReqId: reqId 
            })}
            maxItems={2}
          />
        </View>

        {/* ADMINISTRATIVE SECTION */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="briefcase" size={20} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>Administrative Tasks</Text>
            </View>
          </View>

          {/* Document Verification Queue */}
          <DocumentVerificationQueue
            onItemPress={(docId) => navigation.navigate('DocumentVerification', { 
              selectedDocId: docId 
            })}
            maxItems={3}
          />
        </View>

        {/* Quick Links Section */}
        <View style={styles.quickLinksSection}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickLinks}>
            <TouchableOpacity 
              style={styles.quickLink}
              onPress={() => navigation.navigate('Issues')}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: '#EF444420' }]}>
                <Ionicons name="warning" size={24} color="#EF4444" />
              </View>
              <Text style={styles.quickLinkText}>Issue Management</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickLink}
              onPress={() => navigation.navigate('DocumentVerification')}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: '#3B82F620' }]}>
                <Ionicons name="folder" size={24} color="#3B82F6" />
              </View>
              <Text style={styles.quickLinkText}>Document Verification</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickLink}
              onPress={() => navigation.navigate('ExamForms')}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: '#F59E0B20' }]}>
                <Ionicons name="document-text" size={24} color="#F59E0B" />
              </View>
              <Text style={styles.quickLinkText}>Exam Forms</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickLink}
              onPress={() => navigation.navigate('ResultDiscrepancy')}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: '#10B98120' }]}>
                <Ionicons name="trophy" size={24} color="#10B981" />
              </View>
              <Text style={styles.quickLinkText}>Result Issues</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickLink}
              onPress={() => navigation.navigate('ElectiveManagement')}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: '#8B5CF620' }]}>
                <Ionicons name="swap-horizontal" size={24} color="#8B5CF6" />
              </View>
              <Text style={styles.quickLinkText}>Elective Management</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickLink}
              onPress={() => navigation.navigate('Reports')}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: '#06B6D420' }]}>
                <Ionicons name="bar-chart" size={24} color="#06B6D4" />
              </View>
              <Text style={styles.quickLinkText}>Reports</Text>
            </TouchableOpacity>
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
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  role: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  department: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  logoutButton: {
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
  },
  statCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    margin: '1%',
    marginBottom: theme.spacing.md,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
  },
  statTitle: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  prioritySection: {
    marginTop: theme.spacing.md,
  },
  section: {
    marginTop: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: '#EF4444',
    marginLeft: theme.spacing.sm,
  },
  seeAllText: {
    color: theme.colors.primary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  quickLinksSection: {
    margin: theme.spacing.lg,
    marginTop: theme.spacing.xl,
  },
  quickLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickLink: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  quickLinkIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  quickLinkText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default MainAdminDashboardScreen;