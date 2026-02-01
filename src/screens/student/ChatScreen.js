// // src/screens/student/ChatScreen.js
// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { globalStyles } from '../../styles/global';
// import { theme } from '../../styles/theme';

// const ChatScreen = () => {
//   return (
//     <View style={globalStyles.screenContainer}>
//       <Text style={styles.title}>Chat</Text>
//       <Text style={styles.subtitle}>Connect with your class and groups</Text>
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

// export default ChatScreen;
// src/screens/student/ChatScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';
import { Ionicons } from '@expo/vector-icons';
import ChatRoom from '../../components/student/ChatRoom';
import { useAuth } from '../../context/AuthContext';

const ChatScreen = () => {
  const { user } = useAuth();
  const [selectedGroup, setSelectedGroup] = useState(null);

  const groups = [
    {
      id: 1,
      name: "Data Structures - CS201",
      lastMessage: "Assignment due next Monday",
      unreadCount: 2,
      memberCount: 45,
      isReadOnly: false,
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: 2,
      name: "Class of 2024 - CS",
      lastMessage: "College fest meeting tomorrow",
      unreadCount: 0,
      memberCount: 120,
      isReadOnly: false,
      timestamp: new Date(Date.now() - 1800000)
    },
    {
      id: 3,
      name: "Official Announcements",
      lastMessage: "Library extended hours",
      unreadCount: 1,
      memberCount: 2000,
      isReadOnly: true,
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 4,
      name: "Database Systems - CS202",
      lastMessage: "SQL practice files uploaded",
      unreadCount: 0,
      memberCount: 48,
      isReadOnly: false,
      timestamp: new Date(Date.now() - 7200000)
    }
  ];

  const formatTime = (timestamp) => {
    const now = new Date();
    const diffHours = Math.floor((now - timestamp) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  const renderGroupItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.groupItem}
      onPress={() => setSelectedGroup(item)}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {item.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
        </Text>
      </View>

      <View style={styles.groupInfo}>
        <View style={styles.groupHeader}>
          <Text style={styles.groupName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.timestamp}>
            {formatTime(item.timestamp)}
          </Text>
        </View>
        
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
        
        <View style={styles.groupFooter}>
          <Text style={styles.memberCount}>
            {item.memberCount} members
          </Text>
          {item.isReadOnly && (
            <View style={styles.readOnlyBadge}>
              <Ionicons name="megaphone" size={12} color={theme.colors.text.muted} />
              <Text style={styles.readOnlyText}>Announcements</Text>
            </View>
          )}
        </View>
      </View>

      {item.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadCount}>{item.unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (selectedGroup) {
    return (
      <ChatRoom 
        group={selectedGroup}
        onBack={() => setSelectedGroup(null)}
        currentUser={user}
      />
    );
  }

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Chat Groups</Text>
        <Text style={styles.subtitle}>Connect with your classes and communities</Text>
      </View>

      <FlatList
        data={groups}
        renderItem={renderGroupItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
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
  listContent: {
    padding: theme.spacing.md,
  },
  groupItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  groupInfo: {
    flex: 1,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  groupName: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  timestamp: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  lastMessage: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 6,
  },
  groupFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberCount: {
    fontSize: 12,
    color: theme.colors.text.muted,
    marginRight: theme.spacing.md,
  },
  readOnlyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${theme.colors.accent}20`,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  readOnlyText: {
    fontSize: 10,
    color: theme.colors.accent,
    fontWeight: '500',
    marginLeft: 4,
  },
  unreadBadge: {
    backgroundColor: theme.colors.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default ChatScreen;