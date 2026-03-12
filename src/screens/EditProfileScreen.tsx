// src/screens/EditProfileScreen.tsx
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface EditProfileScreenProps {
  onBack?: () => void;
  onSave?: () => void;
}

const EditProfileScreen: React.FC<EditProfileScreenProps> = ({
  onBack,
  onSave,
}) => {
  const [fullName, setFullName] = useState('Cameron Williamson');
  const [homeAddress, setHomeAddress] = useState(
    "28 Bi, Lorem's Crescent Lagos"
  );
  const [phoneNumber, setPhoneNumber] = useState('+234 702 3124 905');
  const [email, setEmail] = useState('Example@mail.com');
  const [password, setPassword] = useState('••••••••');

  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={s.keyboardView}
      >
        <View style={s.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={s.back}>←</Text>
          </TouchableOpacity>
          <Text style={s.title}>Profile</Text>
          <TouchableOpacity onPress={onSave}>
            <Text style={s.save}>✓</Text>
          </TouchableOpacity>
        </View>
        <ScrollView>
          <View style={s.avatarSection}>
            <View style={s.avatar}>
              <Text style={s.avatarIcon}>👤</Text>
            </View>
            <Text style={s.name}>Cameron Williamson</Text>
            <Text style={s.email}>Wwillaimson@mail.com</Text>
          </View>
          <View style={s.form}>
            <View style={s.inputGroup}>
              <Text style={s.label}>Full Name</Text>
              <TextInput
                style={s.input}
                value={fullName}
                onChangeText={setFullName}
              />
            </View>
            <View style={s.inputGroup}>
              <Text style={s.label}>Home address</Text>
              <TextInput
                style={s.input}
                value={homeAddress}
                onChangeText={setHomeAddress}
              />
            </View>
            <View style={s.inputGroup}>
              <Text style={s.label}>Phone Number</Text>
              <TextInput
                style={s.input}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>
            <View style={s.inputGroup}>
              <Text style={s.label}>Email address</Text>
              <TextInput
                style={s.input}
                value={email}
                onChangeText={setEmail}
              />
            </View>
            <View style={s.inputGroup}>
              <Text style={s.label}>Password</Text>
              <TextInput
                style={s.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  keyboardView: { flex: 1 },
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
  save: { fontSize: 28, color: COLORS.text },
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
  email: { fontSize: SIZES.small, color: COLORS.textSecondary },
  form: { paddingHorizontal: 20 },
  inputGroup: { marginBottom: 20 },
  label: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: SIZES.body,
    color: COLORS.text,
    backgroundColor: COLORS.lightGray,
  },
});

export default EditProfileScreen;
