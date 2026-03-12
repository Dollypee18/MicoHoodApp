// src/screens/ViewingAlertsScreen.tsx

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

interface Alert {
  id: string;
  userName: string;
  timestamp: string;
  content: string;
}

interface ViewingAlertsScreenProps {
  onBack?: () => void;
  onCreatePost?: () => void;
  onTabChange?: (tab: string) => void;
  onPostPress?: (alertId: string) => void;
}

const ViewingAlertsScreen: React.FC<ViewingAlertsScreenProps> = ({
  onBack,
  onCreatePost,
  onTabChange,
  onPostPress,
}) => {
  const alerts: Alert[] = [
    {
      id: '1',
      userName: 'Brain Jotter',
      timestamp: '50 minutes ago',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut het ade ajd eka sah fer mique.',
    },
    {
      id: '2',
      userName: 'Sabinus',
      timestamp: '50 minutes ago',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed vitae justo ut het ade eka sah fer mique.',
    },
  ];

  const AlertCard = ({ item }: { item: Alert }) => (
    <View style={styles.alertCard}>
      <View style={styles.alertHeader}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {item.userName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.userName}>{item.userName}</Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        </View>
        <TouchableOpacity>
          <Text style={styles.moreIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.alertContent}>{item.content}</Text>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>👍</Text>
          <Text style={styles.actionText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>↗</Text>
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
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
                    tab === 'Alerts' && styles.tabTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Alerts Feed */}
        <View style={styles.alertsFeed}>
          {alerts.map(alert => (
            <TouchableOpacity
              key={alert.id}
              onPress={() => onPostPress?.(alert.id)}
            >
              <AlertCard item={alert} />
            </TouchableOpacity>
          ))}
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
  alertsFeed: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  alertCard: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '700',
  },
  userName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  timestamp: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  moreIcon: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },
  alertContent: {
    fontSize: SIZES.small,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionIcon: {
    fontSize: 18,
  },
  actionText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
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

export default ViewingAlertsScreen;
