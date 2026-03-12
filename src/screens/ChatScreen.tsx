// src/screens/ChatScreen.tsx
import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface ChatScreenProps {
  onBack?: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ onBack }) => {
  const messages = [
    {
      id: '1',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut',
      time: '12:00 PM',
      sent: false,
    },
    {
      id: '2',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut',
      time: '12:00 PM',
      sent: true,
    },
    {
      id: '3',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut',
      time: '12:00 PM',
      sent: true,
    },
    { id: '4', voice: '02:35', time: '12:00 PM', sent: true },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>J</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.chatHeaderName}>John Doe</Text>
          <Text style={styles.chatHeaderStatus}>Active now</Text>
        </View>
        <Text style={styles.more}>⋮</Text>
      </View>
      <Text style={styles.dateLabel}>Today</Text>
      <ScrollView style={styles.messagesContainer}>
        {messages.map(m => (
          <View
            key={m.id}
            style={[styles.messageBubble, m.sent && styles.sentBubble]}
          >
            {m.voice ? (
              <View style={styles.voiceMsg}>
                <Text>🎤</Text>
                <View style={styles.waveform} />
                <Text>{m.voice}</Text>
                <TouchableOpacity>
                  <Text>▶</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={[styles.messageText, m.sent && styles.sentText]}>
                {m.text}
              </Text>
            )}
            <Text style={[styles.messageTime, m.sent && styles.sentTime]}>
              {m.time}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.chatInputBar}>
        <TouchableOpacity>
          <Text style={styles.inputIcon}>😊</Text>
        </TouchableOpacity>
        <TextInput style={styles.chatInput} placeholder="Type a message" />
        <TouchableOpacity>
          <Text style={styles.inputIcon}>📎</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendIcon}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  back: { fontSize: 28, color: COLORS.text, marginRight: 12 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: { color: COLORS.background, fontSize: 16, fontWeight: '700' },
  chatHeaderName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  chatHeaderStatus: { fontSize: 12, color: COLORS.textSecondary },
  more: { fontSize: 20, color: COLORS.textSecondary },
  dateLabel: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textSecondary,
    paddingVertical: 12,
  },
  messagesContainer: { flex: 1, paddingHorizontal: 20 },
  messageBubble: {
    maxWidth: '75%',
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  sentBubble: { backgroundColor: COLORS.text, alignSelf: 'flex-end' },
  messageText: { fontSize: SIZES.small, color: COLORS.text, lineHeight: 18 },
  sentText: { color: COLORS.background },
  messageTime: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'right',
  },
  sentTime: { color: COLORS.background },
  voiceMsg: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  waveform: {
    flex: 1,
    height: 30,
    backgroundColor: COLORS.border,
    borderRadius: 4,
  },
  chatInputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  inputIcon: { fontSize: 24, marginHorizontal: 8 },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  sendIcon: { fontSize: 18, color: COLORS.background },
});

export default ChatScreen;
