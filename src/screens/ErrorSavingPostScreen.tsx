// src/screens/ErrorSavingPostScreen.tsx
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const ErrorSavingPostScreen: React.FC<{
  onBack?: () => void;
  onTryAgain?: () => void;
}> = ({ onBack, onTryAgain }) => (
  <View style={s.container}>
    <StatusBar barStyle="dark-content" />
    <View style={s.header}>
      <TouchableOpacity onPress={onBack}>
        <Text style={s.back}>←</Text>
      </TouchableOpacity>
      <Text style={s.title}>Posts</Text>
      <View style={{ width: 28 }} />
    </View>
    <View style={s.content}>
      <View style={s.icon}>
        <Text style={s.iconText}>⚠️</Text>
      </View>
      <Text style={s.message}>Error Saving your Post</Text>
      <Text style={s.submessage}>
        We couldn&apos;t save your post. Please try again or save it as a draft.
      </Text>
    </View>
    <TouchableOpacity style={s.button} onPress={onTryAgain}>
      <Text style={s.buttonText}>Try Again</Text>
    </TouchableOpacity>
  </View>
);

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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  icon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 3,
    borderColor: COLORS.text,
  },
  iconText: { fontSize: 60 },
  message: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  submessage: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: COLORS.text,
    marginHorizontal: 20,
    marginBottom: 32,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default ErrorSavingPostScreen;
