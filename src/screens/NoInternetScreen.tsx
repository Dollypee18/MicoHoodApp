// src/screens/NoInternetScreen.tsx
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const NoInternetScreen: React.FC<{ onTryAgain?: () => void }> = ({
  onTryAgain,
}) => (
  <View style={s.container}>
    <StatusBar barStyle="dark-content" />
    <View style={s.content}>
      <View style={s.icon}>
        <Text style={s.iconText}>📡</Text>
      </View>
      <Text style={s.message}>No Internet connection</Text>
      <Text style={s.submessage}>
        It looks like you are offline. Please check your connection and try
        again. Your journey will resume once you are back online.
      </Text>
    </View>
    <TouchableOpacity style={s.button} onPress={onTryAgain}>
      <Text style={s.buttonText}>Try Again</Text>
    </TouchableOpacity>
  </View>
);

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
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

export default NoInternetScreen;
