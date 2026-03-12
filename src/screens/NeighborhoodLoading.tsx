// src/screens/NeighborhoodLoading.tsx

import React from 'react';
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const NeighborhoodLoading: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ActivityIndicator size="large" color={COLORS.text} />

      <Text style={styles.loadingText}>Fetching Neighbourhoods...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    marginTop: 16,
  },
});

export default NeighborhoodLoading;
