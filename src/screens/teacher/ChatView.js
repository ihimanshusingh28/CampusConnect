import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTeacherData } from '../../data/mockData/teacherData';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const ChatRoom = ({ navigation }) => {
  const teacherData = getTeacherData();
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState(teacherData.recentChats);

  // Mock messages for demonstration
  const [messages, setMessages] = useState({
    CHAT001: [
      { id: 1, text: 'Hi Professor, I have a question about the assignment due next week.', sender: 'student', time: '2024-03-20 14:30' },
      { id: 2, text: 'Sure John, what would you like to know?', sender: 'teacher', time: '2024-03-20 14:32' },
      { id: 3, text: 'I\'m confused about the requirements for the final project submission.', sender: 'student', time: '2024-03-20 14:33' },
    ],
    CHAT002: [
      { id: 1, text: 'Thank you for clarifying the project requirements', sender: 'student', time: '2024-03-19 11:15' },
      { id: 2, text: 'You\'re welcome! Let me know if you have any other questions.', sender: 'teacher', time: '2024-03-19 11:16' },
    ],
    CHAT003: [
      { id: 1, text: 'Can I schedule a meeting to discuss my grade?', sender: 'student', time: '2024-03-18 16:45' },
    ]
  });

  const handleSendMessage = () => {
    if (message.trim() && selectedChat) {
      const newMessage = {
        id: Date.now(),
        text: message,
        sender: 'teacher',
        time: new Date().toISOString()
      };
      
      setMessages(prev => ({
        ...prev,
        [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage]
      }));
      
      setMessage('');
    }
  };

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    // Mark as read
    setChats(prev => prev.map(c => 
      c.id === chat.id ? { ...c, unread: false } : c
    ));
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <View style={globalStyles.container}>
      {!selectedChat ? (
        /* Chat List View */
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Messages</Text>
            <Text style={styles.subtitle}>Communicate with students</Text>
          </View>

          <ScrollView style={styles.chatList}>
            {chats.map((chat, index) => (
              <TouchableOpacity
                key={chat.id}
                style={styles.chatItem}
                onPress={() => handleSelectChat(chat)}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {chat.studentName.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.chatInfo}>
                  <View style={styles.chatHeader}>
                    <Text style={styles.studentName}>{chat.studentName}</Text>
                    <Text style={styles.chatTime}>
                      {new Date(chat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                  <Text style={styles.courseName}>{chat.course}</Text>
                  <Text style={styles.lastMessage} numberOfLines={1}>
                    {chat.lastMessage}
                  </Text>
                </View>
                {chat.unread && <View style={styles.unreadIndicator} />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      ) : (
        /* Chat Conversation View */
        <View style={styles.container}>
          <View style={styles.chatHeaderBar}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => setSelectedChat(null)}
            >
              <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
            <View style={styles.chatHeaderInfo}>
              <Text style={styles.chatStudentName}>{selectedChat.studentName}</Text>
              <Text style={styles.chatCourse}>{selectedChat.course}</Text>
            </View>
          </View>

          <ScrollView style={styles.messagesContainer}>
            {(messages[selectedChat.id] || []).map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageBubble,
                  msg.sender === 'teacher' ? styles.teacherMessage : styles.studentMessage
                ]}
              >
                <Text style={[
                  styles.messageText,
                  msg.sender === 'teacher' && styles.teacherMessageText
                ]}>
                  {msg.text}
                </Text>
                <Text style={styles.messageTime}>
                  {formatTime(msg.time)}
                </Text>
              </View>
            ))}
          </ScrollView>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.messageInput}
              value={message}
              onChangeText={setMessage}
              placeholder="Type a message..."
              placeholderTextColor={theme.colors.text.muted}
              multiline
            />
            <TouchableOpacity 
              style={styles.sendButton}
              onPress={handleSendMessage}
            >
              <Ionicons name="send" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
  chatList: {
    flex: 1,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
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
    fontWeight: '600',
  },
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  chatTime: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  courseName: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginLeft: theme.spacing.sm,
  },
  chatHeaderBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  backButton: {
    marginRight: theme.spacing.md,
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatStudentName: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  chatCourse: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  messagesContainer: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
  },
  teacherMessage: {
    alignSelf: 'flex-end',
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: theme.borderRadius.xs,
  },
  studentMessage: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderBottomLeftRadius: theme.borderRadius.xs,
    ...theme.shadows.sm,
  },
  messageText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  teacherMessageText: {
    color: '#FFFFFF',
  },
  messageTime: {
    fontSize: 10,
    color: theme.colors.text.muted,
    alignSelf: 'flex-end',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  messageInput: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: theme.spacing.sm,
  },
});

export default ChatRoom;