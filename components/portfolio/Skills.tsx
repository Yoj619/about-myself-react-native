import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Skill } from '@/types/portfolio';
import { SkillChip } from './SkillChip';

interface SkillsProps {
  skills: Skill[];
}

interface LegendItemProps {
  color: string;
  label: string;
}

function LegendItem({ color, label }: LegendItemProps): React.JSX.Element {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

export function Skills({ skills }: SkillsProps): React.JSX.Element {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Skills</Text>
      </View>
      <View style={styles.chipContainer}>
        {skills.map((skill) => (
          <SkillChip key={skill.id} skill={skill} />
        ))}
      </View>
      <View style={styles.legend}>
        <LegendItem color="#a5b4fc" label="Frontend" />
        <LegendItem color="#6ee7b7" label="Backend" />
        <LegendItem color="#c4b5fd" label="Mobile" />
        <LegendItem color="#fde047" label="Tools" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    backgroundColor: '#07070f',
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
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 18,
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: '#5a5a7a',
  },
});
