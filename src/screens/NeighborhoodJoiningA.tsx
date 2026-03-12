// src/screens/NeighborhoodJoiningA.tsx

import React, { useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface Neighborhood {
  id: string;
  name: string;
  members: string;
  neighborhoods: number;
}

interface NeighborhoodJoiningAProps {
  onSelectNeighborhood?: (neighborhood: Neighborhood) => void;
}

const NeighborhoodJoiningA: React.FC<NeighborhoodJoiningAProps> = ({
  onSelectNeighborhood,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('All');

  const neighborhoods: Neighborhood[] = [
    { id: '1', name: 'Surulere', members: '1.1k', neighborhoods: 9 },
    { id: '2', name: 'Ikorede', members: '1738', neighborhoods: 7 },
    { id: '3', name: 'Ikeja', members: '1738', neighborhoods: 6 },
    { id: '4', name: 'Ikeja', members: '1738', neighborhoods: 9 },
    { id: '5', name: 'Ikeja', members: '1738', neighborhoods: 6 },
  ];

  const NeighborhoodCard = ({ item }: { item: Neighborhood }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onSelectNeighborhood?.(item)}
    >
      <View style={styles.thumbnail} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardSubtitle}>
          {item.members} Members • {item.neighborhoods} Neighborhoods
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.greeting}>Hello, Sabinus</Text>
            <View style={styles.locationRow}>
              <Text style={styles.location}>Alausa, Ikeja</Text>
              <Text style={styles.dropdown}>▼</Text>
            </View>
          </View>
        </View>
        <View style={styles.notification}>
          <Text style={styles.notificationIcon}>🔔</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for Neighborhoods"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      <View style={styles.tabs}>
        {['All', 'Main-land', 'Island'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab && styles.tabTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={neighborhoods}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <NeighborhoodCard item={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
    paddingBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
  },
  greeting: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  dropdown: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  notification: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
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
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  tabActive: {
    backgroundColor: 'transparent',
  },
  tabText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '400',
  },
  tabTextActive: {
    color: COLORS.text,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: COLORS.lightGray,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  chevron: {
    fontSize: 32,
    color: COLORS.textSecondary,
  },
});

export default NeighborhoodJoiningA;
