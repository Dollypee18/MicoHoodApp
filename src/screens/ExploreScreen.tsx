// src/screens/ExploreScreen.tsx

import React from 'react';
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

const ExploreScreen: React.FC = () => {
  const categories = [
    { id: '1', name: 'Food', icon: '🍔' },
    { id: '2', name: 'Repair', icon: '🔧' },
    { id: '3', name: 'Repair', icon: '🔨' },
    { id: '4', name: 'Fashion', icon: '👗' },
    { id: '5', name: 'Real Estate', icon: '🏠' },
    { id: '6', name: 'Real Estate', icon: '🏢' },
  ];

  const recommended = [
    { id: '1', name: 'Iya Rebecca', category: 'Service • Alausa, Ikeja' },
    { id: '2', name: 'Emirate', category: 'Service • Alausa, Ikeja' },
    {
      id: '3',
      name: 'Owambe autos repair',
      category: 'Repair • Alausa, Ikeja',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
      </View>

      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All ›</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.categoriesGrid}>
            {categories.map(cat => (
              <TouchableOpacity key={cat.id} style={styles.categoryCard}>
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All ›</Text>
            </TouchableOpacity>
          </View>
          {recommended.map(item => (
            <View key={item.id} style={styles.recommendedCard}>
              <View style={styles.recommendedImage} />
              <View style={styles.recommendedInfo}>
                <Text style={styles.recommendedName}>{item.name}</Text>
                <Text style={styles.recommendedCategory}>{item.category}</Text>
              </View>
            </View>
          ))}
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
  },
  seeAll: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryCard: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: SIZES.small,
    color: COLORS.text,
  },
  recommendedCard: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  recommendedImage: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    marginRight: 12,
  },
  recommendedInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  recommendedName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  recommendedCategory: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
});

export default ExploreScreen;
