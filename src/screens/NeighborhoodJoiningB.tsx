// src/screens/NeighborhoodJoiningB.tsx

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

interface SubNeighborhood {
  id: string;
  name: string;
  members: string;
}

interface NeighborhoodJoiningBProps {
  locationTitle?: string;
  onJoin?: (subNeighborhood: SubNeighborhood) => void;
  onBack?: () => void;
}

const NeighborhoodJoiningB: React.FC<NeighborhoodJoiningBProps> = ({
  locationTitle = 'Ikeja',
  onJoin,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const subNeighborhoods: SubNeighborhood[] = [
    { id: '1', name: 'Alausa', members: '11k' },
    { id: '2', name: 'Ikeja GRA', members: '7k' },
    { id: '3', name: 'Computer Village', members: '12k' },
    { id: '4', name: 'Agidingbi', members: '10k' },
  ];

  const SubNeighborhoodCard = ({ item }: { item: SubNeighborhood }) => (
    <View style={styles.card}>
      <View style={styles.thumbnail} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardMembers}>{item.members} Members</Text>
      </View>
      <TouchableOpacity
        style={styles.joinButton}
        onPress={() => onJoin?.(item)}
      >
        <Text style={styles.joinButtonText}>Join</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{locationTitle}</Text>
        <View style={styles.placeholder} />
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

      <FlatList
        data={subNeighborhoods}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <SubNeighborhoodCard item={item} />}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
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
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
  },
  placeholder: {
    width: 40,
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
    width: 80,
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
  cardMembers: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  joinButton: {
    backgroundColor: COLORS.text,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  joinButtonText: {
    color: COLORS.background,
    fontSize: SIZES.small,
    fontWeight: '600',
  },
});

export default NeighborhoodJoiningB;
