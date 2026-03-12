// src/screens/NotificationsScreen.tsx
import React from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const NotificationsScreen: React.FC<{
  onBack?: () => void;
  onNotificationPress?: (id: string) => void;
}> = ({ onBack, onNotificationPress }) => {
  const notifications = [
    {
      id: '1',
      type: 'comment',
      title: 'New Comment',
      message: 'Sarah commented on your post about the community garden',
      time: '2 minutes ago',
      icon: '💬',
    },
    {
      id: '2',
      type: 'message',
      title: 'New Message',
      message:
        'John sent you a message about the upcoming neighborhood watch meeting',
      time: '1 hour ago',
      icon: '✉️',
    },
    {
      id: '3',
      type: 'event',
      title: 'Event Reminder',
      message: 'Community cleanup event starts in 2 hours at Central Park',
      time: '2 hour ago',
      icon: '📅',
    },
    {
      id: '4',
      type: 'alert',
      title: 'Construction alert',
      message: 'Road maintenance scheduled for Alausa Street tomorrow',
      time: '3 hour ago',
      icon: '🚧',
    },
    {
      id: '5',
      type: 'alert',
      title: 'Construction alert',
      message: 'Road maintenance scheduled for Alausa Street tomorrow',
      time: '3 hour ago',
      icon: '🚧',
    },
    {
      id: '6',
      type: 'alert',
      title: 'Construction alert',
      message: 'Road maintenance scheduled for Alausa Street tomorrow',
      time: '3 hour ago',
      icon: '🚧',
    },
    {
      id: '7',
      type: 'alert',
      title: 'Construction alert',
      message: 'Road maintenance scheduled for Alausa Street tomorrow',
      time: '4 hour ago',
      icon: '🚧',
    },
  ];

  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>Notifications</Text>
        <TouchableOpacity>
          <Text style={s.settings}>⚙️</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={notifications}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={s.notifCard}
            onPress={() => onNotificationPress?.(item.id)}
          >
            <View style={s.notifIcon}>
              <Text style={s.notifIconText}>{item.icon}</Text>
            </View>
            <View style={s.notifContent}>
              <Text style={s.notifTitle}>{item.title}</Text>
              <Text style={s.notifMessage}>{item.message}</Text>
              <Text style={s.notifTime}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  back: { fontSize: 28, color: COLORS.text },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  settings: { fontSize: 20 },
  notifCard: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  notifIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notifIconText: { fontSize: 20 },
  notifContent: { flex: 1 },
  notifTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  notifMessage: {
    fontSize: SIZES.small,
    color: COLORS.text,
    lineHeight: 18,
    marginBottom: 4,
  },
  notifTime: { fontSize: 12, color: COLORS.textSecondary },
});

export default NotificationsScreen;
