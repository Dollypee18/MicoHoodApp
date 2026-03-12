// src/screens/EventsScreen.tsx

import React from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const EventsScreen: React.FC = () => {
  const upcomingEvents = [
    { id: '1', name: 'Annual Party', date: 'Saturday, April 24 • 9:00AM' },
    { id: '2', name: 'Annual Party', date: 'Monday, April 29 • 9:00AM' },
    { id: '3', name: 'Annual Party', date: 'Tuesday, April 30 • 10:00AM' },
  ];

  const popularEvents = [
    { id: '4', name: 'Annual Party', date: 'Saturday, April 24 • 9:00AM' },
    { id: '5', name: 'Annual Party', date: 'Monday, April 29 • 9:00AM' },
    { id: '6', name: 'Annual Party', date: 'Saturday, May 4 • 9:00AM' },
  ];

  const EventCard = ({ item }: any) => (
    <View style={styles.eventCard}>
      <View style={styles.eventIcon}>
        <Text style={styles.eventIconText}>📅</Text>
      </View>
      <View style={styles.eventInfo}>
        <Text style={styles.eventName}>{item.name}</Text>
        <Text style={styles.eventDate}>{item.date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Events</Text>
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>+ Create Event</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={[{ key: 'content' }]}
        renderItem={() => (
          <>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Upcoming Events</Text>
                <Text style={styles.seeAll}>See All ›</Text>
              </View>
              {upcomingEvents.map(item => (
                <EventCard key={item.id} item={item} />
              ))}
            </View>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Popular Events</Text>
                <Text style={styles.seeAll}>See All ›</Text>
              </View>
              {popularEvents.map(item => (
                <EventCard key={item.id} item={item} />
              ))}
            </View>
          </>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  title: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.text },
  createButton: {
    backgroundColor: COLORS.text,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createButtonText: {
    color: COLORS.background,
    fontSize: SIZES.small,
    fontWeight: '600',
  },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text },
  seeAll: { fontSize: SIZES.small, color: COLORS.textSecondary },
  eventCard: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 16 },
  eventIcon: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.text,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventIconText: { fontSize: 24, color: COLORS.background },
  eventInfo: { flex: 1, justifyContent: 'center' },
  eventName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  eventDate: { fontSize: SIZES.small, color: COLORS.textSecondary },
});

export default EventsScreen;
