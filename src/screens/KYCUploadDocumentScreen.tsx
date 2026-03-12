// src/screens/KYCUploadDocumentScreen.tsx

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

interface KYCUploadDocumentScreenProps {
  idType?: string;
  onUpload?: () => void;
  onCancel?: () => void;
}

const KYCUploadDocumentScreen: React.FC<KYCUploadDocumentScreenProps> = ({
  idType = 'National ID Card',
  onUpload,
  onCancel,
}) => {
  const [documentUploaded, setDocumentUploaded] = useState(false);

  const handleSelectDocument = () => {
    // Simulate document selection
    console.log('Document selected');
    setDocumentUploaded(true);
  };

  const handleUpload = () => {
    if (onUpload) {
      onUpload();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Upload Document</Text>
          <Text style={styles.subtitle}>
            Please upload a clear photo of your {idType}
          </Text>
        </View>

        {/* Upload Area */}
        <TouchableOpacity
          style={styles.uploadArea}
          onPress={handleSelectDocument}
        >
          {!documentUploaded ? (
            <>
              {/* Upload Icon Placeholder */}
              <View style={styles.uploadIcon}>
                <View style={styles.uploadIconBorder}>
                  <Text style={styles.uploadIconText}>📄</Text>
                </View>
              </View>

              <Text style={styles.uploadText}>Tap to upload document</Text>
              <Text style={styles.uploadSubtext}>JPG, PNG, PDF (Max 5MB)</Text>
            </>
          ) : (
            <>
              <View style={styles.uploadedIcon}>
                <Text style={styles.uploadedIconText}>✓</Text>
              </View>
              <Text style={styles.uploadedText}>Document uploaded</Text>
              <TouchableOpacity onPress={handleSelectDocument}>
                <Text style={styles.changeText}>Change document</Text>
              </TouchableOpacity>
            </>
          )}
        </TouchableOpacity>

        {/* Information Text */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Make sure your document:</Text>
          <View style={styles.infoList}>
            <Text style={styles.infoItem}>• Is clear and easy to read</Text>
            <Text style={styles.infoItem}>• Shows all four corners</Text>
            <Text style={styles.infoItem}>• Is not blurry or damaged</Text>
            <Text style={styles.infoItem}>
              • Matches your personal information
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.uploadButton,
              !documentUploaded && styles.uploadButtonDisabled,
            ]}
            onPress={handleUpload}
            disabled={!documentUploaded}
          >
            <Text style={styles.uploadButtonText}>Upload</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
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
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 60,
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: COLORS.lightGray,
  },
  uploadIcon: {
    marginBottom: 16,
  },
  uploadIconBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadIconText: {
    fontSize: 40,
  },
  uploadText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  uploadSubtext: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  uploadedIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadedIconText: {
    fontSize: 40,
    color: COLORS.background,
  },
  uploadedText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  changeText: {
    fontSize: SIZES.small,
    color: COLORS.text,
    textDecorationLine: 'underline',
  },
  infoContainer: {
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  infoList: {
    marginLeft: 8,
  },
  infoItem: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 8,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 20,
  },
  uploadButton: {
    backgroundColor: COLORS.text,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  uploadButtonDisabled: {
    backgroundColor: COLORS.gray,
    opacity: 0.5,
  },
  uploadButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.text,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default KYCUploadDocumentScreen;
