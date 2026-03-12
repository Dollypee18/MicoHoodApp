// src/screens/KYCIntroScreen.tsx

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

interface KYCIntroScreenProps {
  onStartVerification?: () => void;
  onSkipForLater?: () => void;
}

const KYCIntroScreen: React.FC<KYCIntroScreenProps> = ({
  onStartVerification,
  onSkipForLater,
}) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Image */}
        <View style={styles.header}>
          <View style={styles.imageContainer}>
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

        {/* Title and Description */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>KYC Verification</Text>
          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc et
            lorem dui. Morbi eu eget cursus dui. Etiam vel dictum mi, posuere
            sagittis lorem quis amet.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onStartVerification}
          >
            <Text style={styles.primaryButtonText}>Start verification</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onSkipForLater}
          >
            <Text style={styles.secondaryButtonText}>Skip for later</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  imageContainer: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mountainIcon: {
    width: 120,
    height: 80,
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
  },
  mountain1: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 40,
    borderRightWidth: 40,
    borderBottomWidth: 60,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.gray,
    position: 'absolute',
    bottom: 0,
    left: 10,
  },
  mountain2: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 30,
    borderRightWidth: 30,
    borderBottomWidth: 50,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.textSecondary,
    position: 'absolute',
    bottom: 0,
    right: 10,
  },
  sunIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.gray,
    position: 'absolute',
    top: 0,
    right: 20,
  },
  contentContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  primaryButton: {
    backgroundColor: COLORS.text,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.text,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default KYCIntroScreen;
