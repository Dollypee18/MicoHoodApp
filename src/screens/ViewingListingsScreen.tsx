// src/screens/ViewingListingsScreen.tsx

import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

interface Listing {
  id: string;
  title: string;
  timestamp: string;
  description: string;
  price: string;
}

interface ViewingListingsScreenProps {
  onBack?: () => void;
  onCreatePost?: () => void;
  onTabChange?: (tab: string) => void;
}

const ViewingListingsScreen: React.FC<ViewingListingsScreenProps> = ({
  onBack,
  onCreatePost,
  onTabChange,
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const listings: Listing[] = [
    {
      id: '1',
      title: 'Furniture for sale',
      timestamp: '24 hours ago',
      description: 'This furniture is in a very good condition...',
      price: '₦500,000.00',
    },
    {
      id: '2',
      title: 'Toyota Camry 2016 for sale',
      timestamp: '24 hours ago',
      description: 'This car is in a very good condition a...',
      price: '₦8,000,000.00',
    },
    {
      id: '3',
      title: 'Furniture for sale',
      timestamp: '24 hours ago',
      description: 'This furniture is in a very good condition and...',
      price: '₦500,000.00',
    },
    {
      id: '4',
      title: 'iPhone 13 Pro Max',
      timestamp: '24 hours ago',
      description: 'Brand new, still in box...',
      price: '₦650,000.00',
    },
  ];

  const ListingCardList = ({ item }: { item: Listing }) => (
    <View style={styles.listCard}>
      <View style={styles.listImage} />
      <View style={styles.listContent}>
        <View style={styles.listHeader}>
          <View style={styles.listInfo}>
            <Text style={styles.listTitle}>{item.title}</Text>
            <Text style={styles.listTimestamp}>{item.timestamp}</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.moreIcon}>⋮</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.listDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.listPrice}>{item.price}</Text>
      </View>
    </View>
  );

  const ListingCardGrid = ({ item }: { item: Listing }) => (
    <View style={[styles.gridCard, { width: CARD_WIDTH }]}>
      <View style={styles.gridImage} />
      <View style={styles.gridContent}>
        <View style={styles.gridHeader}>
          <Text style={styles.gridTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <TouchableOpacity>
            <Text style={styles.gridMoreIcon}>⋮</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.gridTimestamp}>{item.timestamp}</Text>
        <Text style={styles.gridDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.gridPrice}>{item.price}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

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

      <ScrollView showsVerticalScrollIndicator={false}>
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
                    tab === 'Listings' && styles.tabTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Filters and Sort */}
        <View style={styles.filterSection}>
          <TouchableOpacity style={styles.categoriesDropdown}>
            <Text style={styles.dropdownIcon}>▼</Text>
            <Text style={styles.categoriesText}>All Categories</Text>
          </TouchableOpacity>

          <View style={styles.filterButtons}>
            <TouchableOpacity style={styles.filterButton}>
              <Text style={styles.filterIcon}>⚡</Text>
              <Text style={styles.filterButtonText}>Sort by</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton}>
              <Text style={styles.filterIcon}>⚙</Text>
              <Text style={styles.filterButtonText}>Filters</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.viewToggle}>
            <TouchableOpacity onPress={() => setViewMode('list')}>
              <Text
                style={[
                  styles.viewIcon,
                  viewMode === 'list' && styles.viewIconActive,
                ]}
              >
                ☰
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setViewMode('grid')}>
              <Text
                style={[
                  styles.viewIcon,
                  viewMode === 'grid' && styles.viewIconActive,
                ]}
              >
                ⊞
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Listings */}
        {viewMode === 'list' ? (
          <View style={styles.listContainer}>
            {listings.map(listing => (
              <ListingCardList key={listing.id} item={listing} />
            ))}
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {listings.map(listing => (
              <ListingCardGrid key={listing.id} item={listing} />
            ))}
          </View>
        )}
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
  filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 8,
  },
  categoriesDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  dropdownIcon: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  categoriesText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.text,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  filterIcon: {
    fontSize: 14,
    color: COLORS.background,
  },
  filterButtonText: {
    fontSize: SIZES.small,
    color: COLORS.background,
  },
  viewToggle: {
    flexDirection: 'row',
    gap: 12,
  },
  viewIcon: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },
  viewIconActive: {
    color: COLORS.text,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  listCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  listImage: {
    width: 90,
    height: 90,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    marginRight: 12,
  },
  listContent: {
    flex: 1,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  listInfo: {
    flex: 1,
  },
  listTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  listTimestamp: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  moreIcon: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },
  listDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 8,
  },
  listPrice: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingBottom: 80,
    gap: 16,
  },
  gridCard: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: 140,
    backgroundColor: COLORS.lightGray,
  },
  gridContent: {
    padding: 12,
  },
  gridHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  gridTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  gridMoreIcon: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  gridTimestamp: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  gridDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
    marginBottom: 8,
  },
  gridPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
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

export default ViewingListingsScreen;
