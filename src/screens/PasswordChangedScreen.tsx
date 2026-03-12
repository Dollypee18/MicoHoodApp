// src/screens/PasswordChangedScreen.tsx

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface PasswordChangedScreenProps {
  onBackToLogin?: () => void;
}

const PasswordChangedScreen: React.FC<PasswordChangedScreenProps> = ({
  onBackToLogin,
}) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header with Image/Icon */}
      <View style={styles.header}>
        <View style={styles.imageCircle}>
          {/* Placeholder for illustration */}
          <View style={styles.imagePlaceholder}>
            <View style={styles.mountainIcon}>
              <View style={styles.mountain1} />
              <View style={styles.mountain2} />
            </View>
            <View style={styles.sunIcon} />
          </View>
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Password Changed!</Text>
      <Text style={styles.subtitle}>
        Your password has been changed successfully.
      </Text>

      {/* Back to Login Button */}
      <TouchableOpacity style={styles.loginButton} onPress={onBackToLogin}>
        <Text style={styles.loginButtonText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  imageCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mountainIcon: {
    width: 100,
    height: 70,
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
  },
  mountain1: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 35,
    borderRightWidth: 35,
    borderBottomWidth: 50,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.gray,
    position: 'absolute',
    bottom: 0,
    left: 8,
  },
  mountain2: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 25,
    borderRightWidth: 25,
    borderBottomWidth: 40,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.textSecondary,
    position: 'absolute',
    bottom: 0,
    right: 8,
  },
  sunIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.gray,
    position: 'absolute',
    top: 0,
    right: 15,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  loginButton: {
    backgroundColor: COLORS.text,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default PasswordChangedScreen;
