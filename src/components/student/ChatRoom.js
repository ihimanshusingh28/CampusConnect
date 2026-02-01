
import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const ChatRoom = ({ group, onBack, currentUser }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Welcome to the Data Structures group! Feel free to ask questions.',
      sender: 'Dr. VS Dixit',
      timestamp: new Date(Date.now() - 3600000),
      isTeacher: true,
      isSystem: false
    },
    {
      id: '2',
      text: 'When is the next assignment due?',
      sender: 'HK Singh',
      timestamp: new Date(Date.now() - 1800000),
      isTeacher: false,
      isSystem: false
    },
    {
      id: '3',
      text: 'The assignment is due next Monday, 23:59.',
      sender: 'DR VS Dixit',
      timestamp: new Date(Date.now() - 1200000),
      isTeacher: true,
      isSystem: false
    },
    {
      id: '4',
      text: 'Class cancelled tomorrow due to college event.',
      sender: 'System',
      timestamp: new Date(Date.now() - 600000),
      isTeacher: false,
      isSystem: true
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const flatListRef = useRef(null);

  const sendMessage = () => {
    if (newMessage.trim() === '') return;

    const message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: currentUser?.name || 'You',
      timestamp: new Date(),
      isTeacher: false,
      isSystem: false
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (timestamp.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (timestamp.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return timestamp.toLocaleDateString();
    }
  };

  const renderMessage = ({ item, index }) => {
    const showDate = index === 0 || 
      formatDate(item.timestamp) !== formatDate(messages[index - 1].timestamp);

    return (
      <View>
        {showDate && (
          <View style={styles.dateSeparator}>
            <Text style={styles.dateText}>{formatDate(item.timestamp)}</Text>
          </View>
        )}
        
        <View style={[
          styles.messageContainer,
          item.isSystem ? styles.systemMessage : 
          item.isTeacher ? styles.teacherMessage : styles.studentMessage
        ]}>
          {!item.isSystem && (
            <View style={styles.messageHeader}>
              <Text style={[
                styles.senderName,
                item.isTeacher && { color: theme.colors.secondary }
              ]}>
                {item.sender}
              </Text>
              <Text style={styles.messageTime}>
                {formatTime(item.timestamp)}
              </Text>
            </View>
          )}
          
          <Text style={[
            styles.messageText,
            item.isSystem && styles.systemMessageText
          ]}>
            {item.text}
          </Text>

          {!item.isSystem && item.isTeacher && (
            <View style={styles.teacherBadge}>
              <Ionicons name="school" size={12} color="#FFFFFF" />
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={globalStyles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
        </TouchableOpacity>
        
        <View style={styles.groupInfo}>
          <Text style={styles.groupName}>{group?.name || 'Class Group'}</Text>
          <Text style={styles.memberCount}>
            {group?.memberCount || '25'} members • {group?.isReadOnly ? 'Read Only' : 'Everyone can chat'}
          </Text>
        </View>

        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={20} color={theme.colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Message Input */}
      {!group?.isReadOnly && (
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.inputContainer}
        >
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor={theme.colors.text.muted}
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
            maxLength={500}
          />
          
          <TouchableOpacity 
            style={[
              styles.sendButton,
              !newMessage.trim() && styles.sendButtonDisabled
            ]}
            onPress={sendMessage}
            disabled={!newMessage.trim()}
          >
            <Ionicons 
              name="send" 
              size={20} 
              color={newMessage.trim() ? theme.colors.primary : theme.colors.text.muted} 
            />
          </TouchableOpacity>
        </KeyboardAvoidingView>
      )}

      {group?.isReadOnly && (
        <View style={styles.readOnlyNotice}>
          <Ionicons name="megaphone" size={20} color={theme.colors.text.muted} />
          <Text style={styles.readOnlyText}>This is a read-only group for announcements</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backButton: {
    padding: theme.spacing.xs,
  },
  groupInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  groupName: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
  },
  memberCount: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginTop: 2,
  },
  menuButton: {
    padding: theme.spacing.xs,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: theme.spacing.md,
  },
  dateSeparator: {
    alignItems: 'center',
    marginVertical: theme.spacing.md,
  },
  dateText: {
    fontSize: 12,
    color: theme.colors.text.muted,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
  },
  messageContainer: {
    maxWidth: '80%',
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  studentMessage: {
    alignSelf: 'flex-end',
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: theme.borderRadius.sm,
  },
  teacherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderBottomLeftRadius: theme.borderRadius.sm,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.secondary,
  },
  systemMessage: {
    alignSelf: 'center',
    backgroundColor: `${theme.colors.accent}20`,
    maxWidth: '90%',
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  senderName: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
  messageTime: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  messageText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    lineHeight: 20,
  },
  systemMessageText: {
    textAlign: 'center',
    color: theme.colors.accent,
    fontWeight: '500',
  },
  teacherBadge: {
    position: 'absolute',
    top: -6,
    left: -6,
    backgroundColor: theme.colors.secondary,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  textInput: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.sm,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: theme.colors.border,
  },
  readOnlyNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  readOnlyText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: theme.spacing.sm,
  },
});

export default ChatRoom;