// src/screens/AdminMembersScreen.tsx
import React, { useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface AdminMembersScreenProps {
  onBack?: () => void;
  onMemberPress?: (id: string) => void;
}

const AdminMembersScreen: React.FC<AdminMembersScreenProps> = ({
  onBack,
  onMemberPress,
}) => {
  const [tab, setTab] = useState('all');
  const members = [
    {
      id: '1',
      name: 'Lionel Messi',
      desc: 'Lorem ipsum dolor sit amet, consectetur.',
    },
    {
      id: '2',
      name: 'Lionel Messi',
      desc: 'Lorem ipsum dolor sit amet, consectetur.',
    },
  ];
  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>Members</Text>
        <View style={{ width: 28 }} />
      </View>
      <View style={s.tabs}>
        <TouchableOpacity
          style={[s.tab, tab === 'all' && s.tabActive]}
          onPress={() => setTab('all')}
        >
          <Text style={[s.tabText, tab === 'all' && s.tabTextActive]}>
            All Members
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.tab, tab === 'mods' && s.tabActive]}
          onPress={() => setTab('mods')}
        >
          <Text style={[s.tabText, tab === 'mods' && s.tabTextActive]}>
            Moderators
          </Text>
        </TouchableOpacity>
      </View>
      <View style={s.searchBar}>
        <Text>🔍</Text>
        <TextInput style={s.searchInput} placeholder="Search members" />
      </View>
      <FlatList
        data={members}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={s.memberCard}
            onPress={() => onMemberPress?.(item.id)}
          >
            <View style={s.avatar}>
              <Text style={s.avatarText}>{item.name[0]}</Text>
            </View>
            <View style={s.memberInfo}>
              <Text style={s.memberName}>{item.name}</Text>
              <Text style={s.memberDesc}>{item.desc}</Text>
            </View>
            <Text style={s.more}>⋮</Text>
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
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: COLORS.text },
  tabText: { fontSize: SIZES.small, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.text, fontWeight: '600' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: SIZES.body },
  memberCard: {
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
  memberInfo: { flex: 1 },
  memberName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  memberDesc: { fontSize: SIZES.small, color: COLORS.textSecondary },
  more: { fontSize: 20, color: COLORS.textSecondary },
});
export default AdminMembersScreen;
