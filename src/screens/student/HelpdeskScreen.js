// // src/screens/student/HelpdeskScreen.js
// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { globalStyles } from '../../styles/global';
// import { theme } from '../../styles/theme';

// const HelpdeskScreen = () => {
//   return (
//     <View style={globalStyles.screenContainer}>
//       <Text style={styles.title}>Helpdesk</Text>
//       <Text style={styles.subtitle}>Get support for academic and technical issues</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   title: {
//     fontSize: theme.typography.h2.fontSize,
//     fontWeight: theme.typography.h2.fontWeight,
//     color: theme.colors.text.primary,
//     marginBottom: theme.spacing.sm,
//   },
//   subtitle: {
//     fontSize: theme.typography.body.fontSize,
//     color: theme.colors.text.secondary,
//   },
// });

// export default HelpdeskScreen;
// src/screens/student/HelpdeskScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';
import { Ionicons } from '@expo/vector-icons';
import TicketForm from '../../components/student/TicketForm';

const HelpdeskScreen = () => {
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [tickets, setTickets] = useState([
    {
      id: '1',
      ticketNumber: 'TKT001234',
      category: 'academic',
      subject: 'Grade discrepancy in Algorithms',
      status: 'in-progress',
      priority: 'high',
      createdAt: '2024-01-10T14:30:00',
      lastUpdate: '2024-01-12T10:15:00'
    },
    {
      id: '2',
      ticketNumber: 'TKT001235',
      category: 'technical',
      subject: 'Cannot access online portal',
      status: 'resolved',
      priority: 'medium',
      createdAt: '2024-01-08T09:20:00',
      lastUpdate: '2024-01-09T16:45:00'
    },
    {
      id: '3',
      ticketNumber: 'TKT001236',
      category: 'library',
      subject: 'Book renewal issue',
      status: 'open',
      priority: 'low',
      createdAt: '2024-01-15T11:00:00',
      lastUpdate: '2024-01-15T11:00:00'
    }
  ]);

  const handleSubmitTicket = (ticketData) => {
    console.log('Submitting ticket:', ticketData);
    setTickets(prev => [ticketData, ...prev]);
    setShowTicketForm(false);
    Alert.alert('Success', 'Your ticket has been submitted successfully!');
  };

  const handleCancelTicket = () => {
    setShowTicketForm(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return theme.colors.status.warning;
      case 'in-progress': return theme.colors.status.info;
      case 'resolved': return theme.colors.status.success;
      case 'closed': return theme.colors.text.muted;
      default: return theme.colors.text.muted;
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'urgent': return 'warning';
      case 'high': return 'arrow-up';
      case 'medium': return 'remove';
      case 'low': return 'arrow-down';
      default: return 'help';
    }
  };

  const renderTicketItem = ({ item }) => (
    <TouchableOpacity style={styles.ticketItem}>
      <View style={styles.ticketHeader}>
        <View style={styles.ticketInfo}>
          <Text style={styles.ticketNumber}>{item.ticketNumber}</Text>
          <Text style={styles.ticketSubject}>{item.subject}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.replace('-', ' ').toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.ticketFooter}>
        <View style={styles.ticketMeta}>
          <Ionicons name={getPriorityIcon(item.priority)} size={14} color={theme.colors.text.muted} />
          <Text style={styles.metaText}>{item.priority}</Text>
          <Text style={styles.metaText}>•</Text>
          <Text style={styles.metaText}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.text.muted} />
      </View>
    </TouchableOpacity>
  );

  if (showTicketForm) {
    return (
      <TicketForm 
        onSubmit={handleSubmitTicket}
        onCancel={handleCancelTicket}
        isLoading={false}
      />
    );
  }

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Helpdesk</Text>
          <Text style={styles.subtitle}>Get support for academic and technical issues</Text>
        </View>
        <TouchableOpacity 
          style={styles.newTicketButton}
          onPress={() => setShowTicketForm(true)}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.newTicketText}>New Ticket</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{tickets.filter(t => t.status === 'open').length}</Text>
          <Text style={styles.statLabel}>Open</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{tickets.filter(t => t.status === 'in-progress').length}</Text>
          <Text style={styles.statLabel}>In Progress</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{tickets.filter(t => t.status === 'resolved').length}</Text>
          <Text style={styles.statLabel}>Resolved</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Recent Tickets</Text>

      <FlatList
        data={tickets}
        renderItem={renderTicketItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {tickets.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons name="help-buoy" size={64} color={theme.colors.text.muted} />
          <Text style={styles.emptyTitle}>No tickets yet</Text>
          <Text style={styles.emptySubtitle}>
            Create your first support ticket to get help
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  newTicketButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  newTicketText: {
    color: '#FFFFFF',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    margin: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  listContent: {
    padding: theme.spacing.md,
    paddingTop: 0,
  },
  ticketItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  ticketInfo: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  ticketNumber: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginBottom: 4,
  },
  ticketSubject: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: theme.typography.h3.fontSize,
    color: theme.colors.text.primary,
    marginTop: theme.spacing.md,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
});

export default HelpdeskScreen;