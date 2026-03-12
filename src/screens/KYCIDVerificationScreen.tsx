// src/screens/KYCIDVerificationScreen.tsx

import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface KYCIDVerificationScreenProps {
  onContinue?: (idType: string) => void;
}

type IDType = 'nationalId' | 'driverLicense' | 'passport' | null;

const KYCIDVerificationScreen: React.FC<KYCIDVerificationScreenProps> = ({
  onContinue,
}) => {
  const [selectedID, setSelectedID] = useState<IDType>(null);

  const handleContinue = () => {
    if (selectedID && onContinue) {
      console.log('Selected ID type:', selectedID);
      onContinue(selectedID);
    }
  };

  const IDOption = ({
    type,
    title,
    isSelected,
  }: {
    type: IDType;
    title: string;
    isSelected: boolean;
  }) => (
    <TouchableOpacity
      style={[styles.idOption, isSelected && styles.idOptionSelected]}
      onPress={() => setSelectedID(type)}
    >
      <View style={styles.idOptionContent}>
        {/* Placeholder icon */}
        <View style={styles.idIcon}>
          <View style={styles.idIconPlaceholder}>
            <View style={styles.idIconInner} />
          </View>
        </View>

        <Text style={[styles.idTitle, isSelected && styles.idTitleSelected]}>
          {title}
        </Text>
      </View>

      {/* Radio button */}
      <View style={styles.radioOuter}>
        {isSelected && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>KYC Verification</Text>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, styles.progressActive]} />
            <View style={[styles.progressBar, styles.progressActive]} />
          </View>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>ID Verification</Text>
        <Text style={styles.sectionSubtitle}>
          In Verification, please select one of the options below to confirm
          your identity
        </Text>

        {/* ID Options */}
        <View style={styles.optionsContainer}>
          <IDOption
            type="nationalId"
            title="National ID Card"
            isSelected={selectedID === 'nationalId'}
          />

          <IDOption
            type="driverLicense"
            title="Driver's License"
            isSelected={selectedID === 'driverLicense'}
          />

          <IDOption
            type="passport"
            title="International Passport"
            isSelected={selectedID === 'passport'}
          />
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedID && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedID}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.lightGray,
    borderRadius: 2,
  },
  progressActive: {
    backgroundColor: COLORS.text,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 24,
    lineHeight: 20,
  },
  optionsContainer: {
    marginBottom: 30,
  },
  idOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: COLORS.background,
  },
  idOptionSelected: {
    borderColor: COLORS.text,
    backgroundColor: COLORS.lightGray,
  },
  idOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  idIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  idIconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  idIconInner: {
    width: 12,
    height: 12,
    backgroundColor: COLORS.gray,
    borderRadius: 2,
  },
  idTitle: {
    fontSize: SIZES.body,
    fontWeight: '500',
    color: COLORS.text,
  },
  idTitleSelected: {
    fontWeight: '600',
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.text,
  },
  continueButton: {
    backgroundColor: COLORS.text,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: COLORS.gray,
    opacity: 0.5,
  },
  continueButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default KYCIDVerificationScreen;
