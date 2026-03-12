// src/screens/MessagesListScreen.tsx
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

interface MessagesListScreenProps {
  onChatPress?: (chatId: string) => void;
  onNewMessage?: () => void;
}

const MessagesListScreen: React.FC<MessagesListScreenProps> = ({
  onChatPress,
  onNewMessage,
}) => {
  const chats = [
    {
      id: '1',
      name: 'John Doe',
      msg: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.',
      time: '3 min',
      unread: true,
    },
    {
      id: '2',
      name: 'John Doe',
      msg: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.',
      time: '3 min',
      unread: false,
    },
    {
      id: '3',
      name: 'John Doe',
      msg: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.',
      time: '3 min',
      unread: false,
    },
    {
      id: '4',
      name: 'John Doe',
      msg: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.',
      time: '3 min',
      unread: false,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.bigTitle}>Messages</Text>
      </View>
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput style={styles.searchInput} placeholder="Search" />
      </View>
      <ScrollView>
        {chats.map(c => (
          <TouchableOpacity
            key={c.id}
            style={styles.chatItem}
            onPress={() => onChatPress?.(c.id)}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{c.name[0]}</Text>
            </View>
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>{c.name}</Text>
              <Text style={styles.chatMsg} numberOfLines={1}>
                {c.msg}
              </Text>
            </View>
            <View style={styles.chatRight}>
              <Text style={styles.chatTime}>{c.time}</Text>
              {c.unread && <View style={styles.unreadBadge} />}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.fab} onPress={onNewMessage}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 16 },
  bigTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.text },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchIcon: { fontSize: 20, marginRight: 8 },
  searchInput: { flex: 1, fontSize: SIZES.body },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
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
  chatInfo: { flex: 1 },
  chatName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  chatMsg: { fontSize: SIZES.small, color: COLORS.textSecondary },
  chatRight: { alignItems: 'flex-end' },
  chatTime: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 4 },
  unreadBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.text,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  fabText: { fontSize: 28, color: COLORS.background },
});

export default MessagesListScreen;
