// src/screens/PostDetailScreen.tsx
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

interface PostDetailScreenProps {
  onBack?: () => void;
  onViewReplies?: () => void;
}

const PostDetailScreen: React.FC<PostDetailScreenProps> = ({
  onBack,
  onViewReplies,
}) => {
  const comments = [
    {
      id: '1',
      user: 'Brain Jotter',
      time: '2 mins',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut het ade ajd eka sah fer mique.',
      replies: 10,
    },
    {
      id: '2',
      user: 'Brain Jotter',
      time: '2 mins',
      text: 'Lorem ipsum dolor sit amet...',
      replies: 0,
    },
    {
      id: '3',
      user: 'Brain Jotter',
      time: '2 mins',
      text: 'Lorem ipsum dolor sit amet...',
      replies: 10,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Post</Text>
        <View style={{ width: 28 }} />
      </View>
      <ScrollView>
        <View style={styles.post}>
          <View style={styles.postHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>B</Text>
            </View>
            <View>
              <Text style={styles.userName}>Brain Jotter</Text>
              <Text style={styles.time}>50 minutes ago</Text>
            </View>
            <Text style={styles.more}>⋮</Text>
          </View>
          <Text style={styles.postText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
            facilisi. Sed vitae justo ut het ade ajd eka sah fer mique.
          </Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionBtn}>
              <Text>👍 Like</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Text>💬 Comment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Text>↗ Share</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.commentsHeader}>👁️ All Comments</Text>
        </View>
        {comments.map(c => (
          <View key={c.id} style={styles.comment}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{c.user[0]}</Text>
            </View>
            <View style={styles.commentContent}>
              <View style={styles.commentHeader}>
                <Text style={styles.userName}>{c.user}</Text>
                <Text style={styles.more}>⋮</Text>
              </View>
              <Text style={styles.commentText}>{c.text}</Text>
              <View style={styles.commentActions}>
                <Text style={styles.commentTime}>{c.time}</Text>
                <TouchableOpacity>
                  <Text style={styles.commentAction}>Like</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.commentAction}>Reply</Text>
                </TouchableOpacity>
              </View>
              {c.replies > 0 && (
                <TouchableOpacity onPress={onViewReplies}>
                  <Text style={styles.replies}>{c.replies} replies</Text>
                </TouchableOpacity>
              )}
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
  );
};

const styles = StyleSheet.create({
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
  more: { fontSize: 20, color: COLORS.textSecondary },
  post: { padding: 20, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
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
  userName: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.text },
  time: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  postText: {
    fontSize: SIZES.small,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionBtn: { flexDirection: 'row', alignItems: 'center' },
  commentsHeader: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 12,
  },
  comment: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  commentContent: { flex: 1 },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  replies: { fontSize: 12, color: COLORS.textSecondary, marginTop: 8 },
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

export default PostDetailScreen;
