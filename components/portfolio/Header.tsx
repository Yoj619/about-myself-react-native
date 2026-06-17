import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HeaderData } from '@/types/portfolio';

interface HeaderProps {
  data: HeaderData;
}

export function Header({ data }: HeaderProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.glow} />

      <View style={styles.avatarOuter}>
        <View style={styles.avatarInner}>
          <Image
            source={require('@/assets/images/icon 2.png')}
            style={styles.avatarImage}
          />
        </View>
      </View>

      <Text style={styles.name}>{data.name}</Text>

      <View style={styles.taglineRow}>
        <View style={styles.taglinePill} />
        <Text style={styles.tagline}>{data.tagline}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 64,
    paddingBottom: 48,
    paddingHorizontal: 24,
    backgroundColor: '#07070f',
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    top: 10,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(139,92,246,0.07)',
  },
  avatarOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: 'rgba(139,92,246,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
    borderWidth: 1.5,
    borderColor: 'rgba(139,92,246,0.5)',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 10,
  },
  avatarInner: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#f0f0fa',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: 0.4,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  taglinePill: {
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#8b5cf6',
  },
  tagline: {
    fontSize: 13,
    color: '#7a7a9a',
    letterSpacing: 0.5,
  },
});
