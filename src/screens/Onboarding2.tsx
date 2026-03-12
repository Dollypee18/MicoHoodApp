// src/screens/Onboarding2.tsx

import React from 'react';
import {
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const { width, height } = Dimensions.get('window');

interface Onboarding2Props {
  onNext?: () => void;
  onSkip?: () => void;
}

const Onboarding2: React.FC<Onboarding2Props> = ({ onNext, onSkip }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Content Container */}
      <View style={styles.contentContainer}>
        {/* Illustration Circle */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationCircle}>
            {/* Placeholder for image - we'll add actual image later */}
            <View style={styles.imagePlaceholder}>
              <View style={styles.mountainIcon}>
                <View style={styles.mountain1} />
                <View style={styles.mountain2} />
              </View>
              <View style={styles.sunIcon} />
            </View>
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <View style={styles.textLine1} />
          <View style={styles.textLine2} />
        </View>

        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton} onPress={onSkip}>
          <Text style={styles.navButtonText}>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, styles.nextButton]}
          onPress={onNext}
        >
          <Text style={[styles.navButtonText, styles.nextButtonText]}>
            Next
          </Text>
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
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: 10,
  },
  skipText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  illustrationContainer: {
    marginBottom: 40,
  },
  illustrationCircle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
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
  textContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  textLine1: {
    width: '70%',
    height: 16,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    marginBottom: 12,
  },
  textLine2: {
    width: '50%',
    height: 16,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
  },
  paginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.lightGray,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.text,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  navButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  nextButton: {
    backgroundColor: COLORS.text,
  },
  navButtonText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    fontWeight: '600',
  },
  nextButtonText: {
    color: COLORS.background,
  },
});

export default Onboarding2;
