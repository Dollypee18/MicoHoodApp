// src/screens/RepliesViewScreen.tsx
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface RepliesViewScreenProps {
  onClose?: () => void;
}

const RepliesViewScreen: React.FC<RepliesViewScreenProps> = ({ onClose }) => {
  const replies = [
    {
      id: '1',
      user: 'Brain Jotter',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut het ade',
      time: '2 mins',
    },
    {
      id: '2',
      user: 'Shanks comics',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut het ade',
      time: '2 mins',
    },
    {
      id: '3',
      user: 'Portable',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut het ade',
      time: '2 mins',
    },
  ];

  return (
    <View style={styles.modal}>
      <View style={styles.modalContent}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Replies</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.close}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView>
          {replies.map(r => (
            <View key={r.id} style={styles.comment}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{r.user[0]}</Text>
              </View>
              <View style={styles.commentContent}>
                <Text style={styles.userName}>{r.user}</Text>
                <Text style={styles.commentText}>{r.text}</Text>
                <View style={styles.commentActions}>
                  <Text style={styles.commentTime}>{r.time}</Text>
                  <TouchableOpacity>
                    <Text style={styles.commentAction}>Like</Text>
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Text style={styles.commentAction}>Reply</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
        <View style={styles.inputBar}>
          <View style={styles.inputAvatar} />
          <TextInput style={styles.input} placeholder="Type comment..." />
          <TouchableOpacity>
            <Text style={styles.send}>➤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  back: { fontSize: 28, color: COLORS.text },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  close: { fontSize: 24, color: COLORS.textSecondary },
  comment: {
    flexDirection: 'row',
    padding: 20,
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
  commentContent: { flex: 1 },
  userName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  commentText: {
    fontSize: SIZES.small,
    color: COLORS.text,
    lineHeight: 18,
    marginBottom: 8,
  },
  commentActions: { flexDirection: 'row', gap: 12 },
  commentTime: { fontSize: 12, color: COLORS.textSecondary },
  commentAction: { fontSize: 12, color: COLORS.textSecondary },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
    marginRight: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  send: { fontSize: 20, marginLeft: 8, color: COLORS.text },
});

export default RepliesViewScreen;
