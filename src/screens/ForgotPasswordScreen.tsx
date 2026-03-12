// src/screens/ForgotPasswordScreen.tsx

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

interface ForgotPasswordScreenProps {
  onContinue?: () => void;
  onBack?: () => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onContinue,
  onBack,
}) => {
  const [emailOrPhone, setEmailOrPhone] = useState('');

  const handleContinue = () => {
    console.log('Reset password for:', emailOrPhone);
    if (onContinue) {
      onContinue();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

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
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          If it happens, enter your Phone number or Email and we will send an
          OTP to reset your password.
        </Text>

        {/* Form */}
        <View style={styles.form}>
          {/* Email/Phone Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter your details</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              value={emailOrPhone}
              onChangeText={setEmailOrPhone}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.textSecondary}
            />
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 20,
  },
  backText: {
    fontSize: 28,
    color: COLORS.text,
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
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  form: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: SIZES.small,
    color: COLORS.text,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  continueButton: {
    backgroundColor: COLORS.text,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  continueButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default ForgotPasswordScreen;
