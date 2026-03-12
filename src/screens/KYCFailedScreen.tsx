// src/screens/KYCFailedScreen.tsx

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface KYCFailedScreenProps {
  onTryAgain?: () => void;
}

const KYCFailedScreen: React.FC<KYCFailedScreenProps> = ({ onTryAgain }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.content}>
        {/* Failed Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.failedCircle}>
            <Text style={styles.failedIcon}>✕</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>KYC Verification Failed</Text>

        {/* Message */}
        <Text style={styles.message}>
          Sorry your uploaded information seems incorrect, please check and try
          again.
        </Text>

        {/* Try Again Button */}
        <TouchableOpacity style={styles.tryAgainButton} onPress={onTryAgain}>
          <Text style={styles.tryAgainButtonText}>Try again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 40,
  },
  failedCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  failedIcon: {
    fontSize: 60,
    color: COLORS.background,
    fontWeight: 'bold',
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  message: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 60,
    paddingHorizontal: 20,
  },
  tryAgainButton: {
    backgroundColor: COLORS.text,
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 60,
    alignItems: 'center',
  },
  tryAgainButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default KYCFailedScreen;
