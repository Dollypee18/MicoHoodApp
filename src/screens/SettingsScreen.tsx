// src/screens/SettingsScreen.tsx
import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface SettingsScreenProps {
  onBack?: () => void;
  onProfilePress?: () => void;
  onChangePasswordPress?: () => void;
  onPrivacyPress?: () => void;
  onHelpPress?: () => void;
  onLogout?: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onBack,
  onProfilePress,
  onChangePasswordPress,
  onPrivacyPress,
  onHelpPress,
  onLogout,
}) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const settings = [
    { id: 'profile', label: 'Profile', icon: '👤', onPress: onProfilePress },
    { id: 'notification', label: 'Notification', icon: '🔔', hasSwitch: true },
    {
      id: 'password',
      label: 'Change Password',
      icon: '🔒',
      onPress: onChangePasswordPress,
    },
    {
      id: 'privacy',
      label: 'Privacy & Security',
      icon: '🔐',
      onPress: onPrivacyPress,
    },
    { id: 'help', label: 'Help', icon: '❓', onPress: onHelpPress },
    { id: 'rate', label: 'Rate & Review', icon: '⭐' },
    { id: 'delete', label: 'Delete Account', icon: '🗑️' },
    { id: 'logout', label: 'Logout', icon: '🚪', onPress: onLogout },
  ];

  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>App Settings</Text>
        <View style={{ width: 28 }} />
      </View>
      <ScrollView>
        {settings.map(item => (
          <TouchableOpacity
            key={item.id}
            style={s.item}
            onPress={item.onPress}
            disabled={item.hasSwitch}
          >
            <View style={s.itemLeft}>
              <View style={s.iconCircle}>
                <Text style={s.icon}>{item.icon}</Text>
              </View>
              <Text style={s.label}>{item.label}</Text>
            </View>
            {item.hasSwitch ? (
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            ) : (
              <Text style={s.chevron}>›</Text>
            )}
          </TouchableOpacity>
        ))}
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
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { fontSize: 20 },
  label: { fontSize: SIZES.body, color: COLORS.text },
  chevron: { fontSize: 24, color: COLORS.textSecondary },
});

export default SettingsScreen;
