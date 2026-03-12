// src/screens/PostDiscussionScreen.tsx

import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface PostDiscussionScreenProps {
  onPost?: (postData: any) => void;
  onBack?: () => void;
}

const PostDiscussionScreen: React.FC<PostDiscussionScreenProps> = ({
  onPost,
  onBack,
}) => {
  const [selectedType, setSelectedType] = useState<
    'Discussion' | 'Alert' | 'Listing'
  >('Discussion');
  const [category, setCategory] = useState('General Discussion');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handlePost = () => {
    const postData = { selectedType, category, title, content };
    console.log('Posting:', postData);
    onPost?.(postData);
  };

  const PostTypeButton = ({
    type,
    icon,
    label,
  }: {
    type: 'Discussion' | 'Alert' | 'Listing';
    icon: string;
    label: string;
  }) => (
    <TouchableOpacity
      style={[
        styles.typeButton,
        selectedType === type && styles.typeButtonSelected,
      ]}
      onPress={() => setSelectedType(type)}
    >
      <Text style={styles.typeIcon}>{icon}</Text>
      <Text
        style={[
          styles.typeLabel,
          selectedType === type && styles.typeLabelSelected,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const OptionButton = ({ icon, label }: { icon: string; label: string }) => (
    <TouchableOpacity style={styles.optionButton}>
      <Text style={styles.optionIcon}>{icon}</Text>
      <Text style={styles.optionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create a post</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Post Type Selection */}
        <View style={styles.typeSelection}>
          <PostTypeButton type="Discussion" icon="💬" label="Discussion" />
          <PostTypeButton type="Alert" icon="🔔" label="Alert" />
          <PostTypeButton type="Listing" icon="🏷️" label="Listing" />
        </View>

        {/* Category Dropdown */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Category</Text>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownText}>{category}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Title Input */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Title</Text>
          <View style={styles.inputWithIcon}>
            <TextInput
              style={styles.input}
              placeholder="Give your post a clear title"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor={COLORS.textSecondary}
            />
            <Text style={styles.inputIcon}>▼</Text>
          </View>
        </View>

        {/* Content Text Area */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Content</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Share your thoughts, questions, or information..."
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* Additional Options Row 1 */}
        <View style={styles.optionsRow}>
          <OptionButton icon="📍" label="Add Location" />
          <OptionButton icon="🖼️" label="Add Image" />
        </View>

        {/* Additional Options Row 2 */}
        <View style={styles.optionsRow}>
          <OptionButton icon="#" label="Add Tags" />
          <OptionButton icon="👁️" label="Visibility" />
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.previewButton}>
          <Text style={styles.previewButtonText}>Show Preview</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.postButton} onPress={handlePost}>
          <Text style={styles.postButtonIcon}>📤</Text>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navLabel}>Lorem</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navLabel}>Lorem</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navLabel}>Lorem</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navLabel}>Lorem</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backText: {
    fontSize: 28,
    color: COLORS.text,
  },
  headerTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
  },
  placeholder: {
    width: 40,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 160,
  },
  typeSelection: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  typeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.background,
  },
  typeButtonSelected: {
    borderColor: COLORS.text,
    borderWidth: 2,
  },
  typeIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  typeLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  typeLabelSelected: {
    color: COLORS.text,
    fontWeight: '600',
  },
  field: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.background,
  },
  dropdownText: {
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  dropdownArrow: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.background,
  },
  input: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  inputIcon: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  textArea: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    fontSize: SIZES.body,
    color: COLORS.text,
    minHeight: 120,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  optionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.background,
  },
  optionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  optionLabel: {
    fontSize: SIZES.small,
    color: COLORS.text,
    fontWeight: '500',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  previewButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  previewButtonText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  postButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.text,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  postButtonIcon: {
    fontSize: 18,
  },
  postButtonText: {
    fontSize: SIZES.body,
    color: COLORS.background,
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
});

export default PostDiscussionScreen;
