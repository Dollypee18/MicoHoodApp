// src/screens/ModeratorActionsScreen.tsx
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const ModeratorActionsScreen: React.FC<{
  onClose?: () => void;
  onAction?: (action: string) => void;
}> = ({ onClose, onAction }) => {
  const actions = [
    { id: 'profile', label: 'View profile', icon: '👤' },
    { id: 'message', label: 'Send message', icon: '💬' },
    { id: 'mute', label: 'Mute', icon: '🔇' },
    { id: 'moderator', label: 'Make moderator', icon: '⭐' },
    { id: 'remove', label: 'Remove', icon: '🗑️' },
  ];
  return (
    <View style={s.modal}>
      <StatusBar barStyle="dark-content" />
      <TouchableOpacity style={s.modalOverlay} onPress={onClose} />
      <View style={s.modalContent}>
        <View style={s.modalUser}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>L</Text>
          </View>
          <Text style={s.modalUserName}>Lionel Messi</Text>
        </View>
        {actions.map(a => (
          <TouchableOpacity
            key={a.id}
            style={s.actionItem}
            onPress={() => onAction?.(a.id)}
          >
            <Text style={s.actionIcon}>{a.icon}</Text>
            <Text style={s.actionText}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
const s = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalOverlay: { flex: 1 },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalUser: { alignItems: 'center', marginBottom: 20 },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: COLORS.background, fontSize: 24, fontWeight: '700' },
  modalUserName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 12,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  actionIcon: { fontSize: 20, marginRight: 16 },
  actionText: { fontSize: SIZES.body, color: COLORS.text },
});
export default ModeratorActionsScreen;
