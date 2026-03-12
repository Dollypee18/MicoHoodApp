// src/screens/AdminPendingPostsScreen.tsx
import React, { useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const AdminPendingPostsScreen: React.FC<{ onBack?: () => void }> = ({
  onBack,
}) => {
  const [tab, setTab] = useState('All Posts');
  const posts = [
    {
      id: '1',
      title: 'This is the Post Title',
      desc: 'Lorem ipsum dolor sit amet, consectetur.',
      type: 'Discussion',
    },
    {
      id: '2',
      title: 'This is the Post Title',
      desc: 'Lorem ipsum dolor sit amet, consectetur.',
      type: 'Alerts',
    },
  ];
  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>Pending Posts</Text>
        <View style={{ width: 28 }} />
      </View>
      <View style={s.tabs}>
        {['All Posts', 'Discussions', 'Alerts', 'Listings'].map(t => (
          <TouchableOpacity
            key={t}
            style={[s.tab, tab === t && s.tabActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[s.tabText, tab === t && s.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={posts}
        renderItem={({ item }) => (
          <View style={s.postCard}>
            <View style={s.postAvatar} />
            <View style={s.postContent}>
              <Text style={s.postTitle}>{item.title}</Text>
              <Text style={s.postDesc}>{item.desc}</Text>
              <Text style={s.postType}>{item.type}</Text>
              <View style={s.postActions}>
                <TouchableOpacity style={s.deleteBtn}>
                  <Text style={s.deleteBtnText}>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.approveBtn}>
                  <Text style={s.approveBtnText}>Approve</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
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
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
  },
  tabActive: { backgroundColor: COLORS.text },
  tabText: { fontSize: SIZES.small, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.background, fontWeight: '600' },
  postCard: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  postAvatar: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    marginRight: 12,
  },
  postContent: { flex: 1 },
  postTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  postDesc: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  postType: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 12 },
  postActions: { flexDirection: 'row', gap: 12 },
  deleteBtn: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  deleteBtnText: { fontSize: SIZES.small, color: COLORS.text },
  approveBtn: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.text,
  },
  approveBtnText: { fontSize: SIZES.small, color: COLORS.background },
});
export default AdminPendingPostsScreen;
