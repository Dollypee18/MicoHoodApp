// src/screens/EmptyStateScreen.tsx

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

interface EmptyStateScreenProps {
  type: 'discussions' | 'alerts' | 'listings';
  onBack?: () => void;
  onCreatePost?: () => void;
  onTabChange?: (tab: string) => void;
}

const EmptyStateScreen: React.FC<EmptyStateScreenProps> = ({
  type,
  onBack,
  onCreatePost,
  onTabChange,
}) => {
  const getEmptyMessage = () => {
    switch (type) {
      case 'discussions':
        return 'No discussions yet\nGet the discussion started in your neighborhood.';
      case 'alerts':
        return 'No alerts yet\nNo alerts have been posted in your neighborhood.';
      case 'listings':
        return 'No listings yet\nThere are currently no listings in your neighborhood.';
    }
  };

  const getActiveTab = () => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIconButton}>
              <Text style={styles.headerIcon}>🔍</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIconButton}>
              <Text style={styles.headerIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Cover Image */}
        <View style={styles.coverImage}>
          <Text style={styles.coverImagePlaceholder}>🏙️</Text>
        </View>

        {/* Neighborhood Info */}
        <View style={styles.neighborhoodInfo}>
          <View style={styles.neighborhoodHeader}>
            <View>
              <Text style={styles.neighborhoodTitle}>Alausa</Text>
              <Text style={styles.memberCount}>11k Members</Text>
            </View>
            <TouchableOpacity style={styles.joinedButton}>
              <Text style={styles.joinedButtonText}>Joined</Text>
              <Text style={styles.joinedDropdown}>▼</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
            facilisi. Sed vitae justo ut.
          </Text>

          {/* Tabs */}
          <View style={styles.tabs}>
            {['About', 'Discussions', 'Alerts', 'Listings'].map(tab => (
              <TouchableOpacity
                key={tab}
                style={styles.tab}
                onPress={() => onTabChange?.(tab.toLowerCase())}
              >
                <Text
                  style={[
                    styles.tabText,
                    tab === getActiveTab() && styles.tabTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Empty State */}
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Text style={styles.emptyIconText}>🖼️</Text>
          </View>
          <Text style={styles.emptyText}>{getEmptyMessage()}</Text>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={onCreatePost}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
  },
  backIcon: {
    fontSize: 28,
    color: COLORS.text,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 16,
  },
  headerIconButton: {
    padding: 4,
  },
  headerIcon: {
    fontSize: 24,
    color: COLORS.text,
  },
  coverImage: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverImagePlaceholder: {
    fontSize: 80,
  },
  neighborhoodInfo: {
    padding: 20,
  },
  neighborhoodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  neighborhoodTitle: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
  },
  memberCount: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  joinedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  joinedButtonText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  joinedDropdown: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  description: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.text,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 120,
    height: 120,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyIconText: {
    fontSize: 60,
  },
  emptyText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 28,
    color: COLORS.background,
    fontWeight: '300',
  },
});

export default EmptyStateScreen;
