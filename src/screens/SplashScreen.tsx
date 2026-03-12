// src/screens/SplashScreen.tsx

import React from 'react';
import { Dimensions, StatusBar, StyleSheet, Text, View } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  // Navigation is now handled by OnboardingFlow component

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Logo Circle */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          {/* Replace this with your actual logo/icon */}
          <Text style={styles.logoText}>M</Text>
        </View>
      </View>

      {/* Splash Screen Text */}
      <Text style={styles.title}>MicoHood</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 20,
  },
});

export default SplashScreen;
