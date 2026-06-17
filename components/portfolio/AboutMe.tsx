import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface AboutMeProps {
  bio: string;
}

export function AboutMe({ bio }: AboutMeProps): React.JSX.Element {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>About Me</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.bio}>{bio}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    backgroundColor: '#0d0d1a',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  accentBar: {
    width: 4,
    height: 22,
    borderRadius: 2,
    backgroundColor: '#8b5cf6',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f0f0fa',
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: '#12121f',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1e1e33',
  },
  bio: {
    fontSize: 15,
    color: '#94a3b8',
    lineHeight: 26,
  },
});
