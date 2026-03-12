// src/screens/NeighborhoodLeavingE.tsx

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

interface NeighborhoodLeavingEProps {
  onLeave?: () => void;
  onBack?: () => void;
  onTabChange?: (tab: string) => void;
  onAdminPress?: () => void;
}

const NeighborhoodLeavingE: React.FC<NeighborhoodLeavingEProps> = ({
  onLeave,
  onBack,
  onTabChange,
  onAdminPress,
}) => {
  const [activeTab, setActiveTab] = useState('About');

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    // Call the parent's onTabChange to navigate to different screens
    if (onTabChange) {
      onTabChange(tab.toLowerCase());
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover Image */}
        <View style={styles.coverImage}>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={onBack} style={styles.iconButton}>
              <Text style={styles.iconText}>←</Text>
            </TouchableOpacity>
            <View style={styles.rightIcons}>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>ℹ️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>↗</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Neighborhood Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>Alausa</Text>
              <Text style={styles.members}>11k Members</Text>
            </View>
            <View style={styles.joinedButton}>
              <Text style={styles.joinedButtonText}>Joined</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
            facilisi. Sed vitae justo ut...
          </Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {['About', 'Discussions', 'Alerts', 'Listings'].map(tab => (
            <TouchableOpacity
              key={tab}
              style={styles.tab}
              onPress={() => handleTabPress(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}
              >
                {tab}
              </Text>
              {activeTab === tab && <View style={styles.tabUnderline} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Neighborhood Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Neighborhood Info</Text>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>📅</Text>
              <Text style={styles.infoText}>Created 13 Jan 25</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>📍</Text>
              <Text style={styles.infoText}>Ikeja, Lagos</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>👥</Text>
              <Text style={styles.infoText}>
                Only neighborhood members can post
              </Text>
            </View>
          </View>

          {/* Rules */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rules</Text>
            <Text style={styles.rulesIntro}>Lorem ipsum dolor sit amet.</Text>

            <View style={styles.rule}>
              <Text style={styles.ruleNumber}>1. </Text>
              <View style={styles.ruleContent}>
                <Text style={styles.ruleTitle}>Respectful Communication</Text>
                <Text style={styles.ruleText}>
                  Be polite, language, personal attacks, or any form of
                  harassment. Keep discussions civil and supportive.
                </Text>
              </View>
            </View>

            <View style={styles.rule}>
              <Text style={styles.ruleNumber}>2. </Text>
              <View style={styles.ruleContent}>
                <Text style={styles.ruleTitle}>Relevant Posts Only</Text>
                <Text style={styles.ruleText}>
                  Share content, alerts, and discussions that concern your
                  neighborhood directly. Posts may be removed.
                </Text>
              </View>
            </View>

            <View style={styles.rule}>
              <Text style={styles.ruleNumber}>3. </Text>
              <View style={styles.ruleContent}>
                <Text style={styles.ruleTitle}>No Unauthorized Promotions</Text>
                <Text style={styles.ruleText}>
                  Only verified businesses can post ads or promotional content.
                  Unsolicited adverts will be flagged.
                </Text>
              </View>
            </View>
          </View>

          {/* Admin */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin</Text>
            <TouchableOpacity style={styles.adminRow} onPress={onAdminPress}>
              <Text style={styles.adminText}>2 Moderators</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Leave Button */}
      <View style={styles.bottomButton}>
        <TouchableOpacity style={styles.leaveButton} onPress={onLeave}>
          <Text style={styles.leaveButtonText}>Leave</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  coverImage: {
    height: 200,
    backgroundColor: '#2a2a2a',
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  rightIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 24,
    color: COLORS.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  members: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
  },
  joinedButton: {
    backgroundColor: COLORS.gray,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  joinedButtonText: {
    color: COLORS.textSecondary,
    fontSize: SIZES.small,
    fontWeight: '600',
  },
  description: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 20,
  },
  tab: {
    marginRight: 24,
    paddingBottom: 12,
  },
  tabText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.text,
    fontWeight: '600',
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: COLORS.text,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoText: {
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  rulesIntro: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  rule: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  ruleNumber: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  ruleContent: {
    flex: 1,
  },
  ruleTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  ruleText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  adminRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  adminText: {
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  chevron: {
    fontSize: 24,
    color: COLORS.textSecondary,
  },
  bottomButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  leaveButton: {
    backgroundColor: COLORS.text,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  leaveButtonText: {
    color: COLORS.background,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});

export default NeighborhoodLeavingE;
