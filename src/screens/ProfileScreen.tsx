// src/screens/ProfileScreen.tsx
import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface ProfileScreenProps {
  onBack?: () => void;
  onEditProfile?: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onBack,
  onEditProfile,
}) => {
  const fields = [
    { label: 'Full Name', value: 'Cameron Williamson' },
    { label: 'Home address', value: "28 Bi, Lorem's Crescent Lagos" },
    { label: 'Phone Number', value: '+234 702 3124 905' },
    { label: 'Email address', value: 'Example@mail.com' },
    { label: 'Password', value: '••••••••' },
  ];

  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>Profile</Text>
        <View style={{ width: 28 }} />
      </View>
      <ScrollView>
        <View style={s.avatarSection}>
          <View style={s.avatar}>
            <Text style={s.avatarIcon}>👤</Text>
          </View>
          <Text style={s.name}>Cameron Williamson</Text>
          <Text style={s.email}>Wwillaimson@mail.com</Text>
          <TouchableOpacity style={s.editBtn} onPress={onEditProfile}>
            <Text style={s.editBtnText}>Edit profile</Text>
          </TouchableOpacity>
        </View>
        <View style={s.fieldsSection}>
          {fields.map((field, i) => (
            <View key={i} style={s.field}>
              <Text style={s.fieldLabel}>{field.label}</Text>
              <Text style={s.fieldValue}>{field.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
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
  avatarSection: { alignItems: 'center', paddingVertical: 32 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarIcon: { fontSize: 48 },
  name: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  email: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  editBtn: {
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  editBtnText: { fontSize: SIZES.small, color: COLORS.text, fontWeight: '600' },
  fieldsSection: { paddingHorizontal: 20 },
  field: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  fieldLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  fieldValue: { fontSize: SIZES.body, color: COLORS.text },
});

export default ProfileScreen;
