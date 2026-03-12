// src/screens/CreatePostScreen.tsx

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

type PostType = 'discussion' | 'alert' | 'listing';

interface CreatePostScreenProps {
  onBack?: () => void;
  onPost?: () => void;
  initialType?: PostType;
}

const CreatePostScreen: React.FC<CreatePostScreenProps> = ({
  onBack,
  onPost,
  initialType = 'discussion',
}) => {
  const [postType, setPostType] = useState<PostType>(initialType);
  const [category] = useState('General Discussion');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const postTypes = [
    { id: 'discussion' as PostType, label: 'Discussion', icon: '💬' },
    { id: 'alert' as PostType, label: 'Alert', icon: '🔔' },
    { id: 'listing' as PostType, label: 'Listing', icon: '🏷️' },
  ];

  const handlePost = () => {
    console.log('Posting:', { postType, category, title, content });
    onPost?.();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create a post</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Post Type Selection */}
          <View style={styles.postTypeSection}>
            {postTypes.map(type => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.postTypeButton,
                  postType === type.id && styles.postTypeButtonActive,
                ]}
                onPress={() => setPostType(type.id)}
              >
                <Text style={styles.postTypeIcon}>{type.icon}</Text>
                <Text
                  style={[
                    styles.postTypeLabel,
                    postType === type.id && styles.postTypeLabelActive,
                  ]}
                >
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Category Dropdown */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Category</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>{category}</Text>
              <Text style={styles.dropdownIcon}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Title Input */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Title</Text>
            <View style={styles.inputWithIcon}>
              <TextInput
                style={styles.input}
                placeholder="Give your post a clear title"
                placeholderTextColor={COLORS.textSecondary}
                value={title}
                onChangeText={setTitle}
              />
              <Text style={styles.inputIcon}>▼</Text>
            </View>
          </View>

          {/* Content Text Area */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Content</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Share your thoughts, questions, or information..."
              placeholderTextColor={COLORS.textSecondary}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              value={content}
              onChangeText={setContent}
            />
          </View>

          {/* Additional Options */}
          <View style={styles.optionsSection}>
            <View style={styles.optionRow}>
              <TouchableOpacity style={styles.optionButton}>
                <Text style={styles.optionIcon}>📍</Text>
                <Text style={styles.optionText}>Add Location</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionButton}>
                <Text style={styles.optionIcon}>🖼️</Text>
                <Text style={styles.optionText}>Add Image</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.optionRow}>
              <TouchableOpacity style={styles.optionButton}>
                <Text style={styles.optionIcon}>🏷️</Text>
                <Text style={styles.optionText}>Add Tags</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionButton}>
                <Text style={styles.optionIcon}>👁️</Text>
                <Text style={styles.optionText}>Visibility</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Action Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity>
            <Text style={styles.previewText}>Show Preview</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.postButton} onPress={handlePost}>
            <Text style={styles.postButtonIcon}>➤</Text>
            <Text style={styles.postButtonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  backIcon: {
    fontSize: 28,
    color: COLORS.text,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  scrollView: {
    flex: 1,
  },
  postTypeSection: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  postTypeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  postTypeButtonActive: {
    borderColor: COLORS.text,
    borderWidth: 2,
    backgroundColor: COLORS.lightGray,
  },
  postTypeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  postTypeLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  postTypeLabelActive: {
    color: COLORS.text,
    fontWeight: '600',
  },
  formSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.background,
  },
  dropdownText: {
    fontSize: 15,
    color: COLORS.text,
  },
  dropdownIcon: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: COLORS.background,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    paddingVertical: 14,
  },
  inputIcon: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  textArea: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 16,
    fontSize: 15,
    color: COLORS.text,
    minHeight: 120,
    backgroundColor: COLORS.background,
  },
  optionsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  optionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  optionIcon: {
    fontSize: 18,
  },
  optionText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    backgroundColor: COLORS.background,
  },
  previewText: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  postButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.text,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  postButtonIcon: {
    fontSize: 16,
    color: COLORS.background,
  },
  postButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.background,
  },
});

export default CreatePostScreen;
