import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Skill, SkillCategory } from '@/types/portfolio';

interface SkillChipProps {
  skill: Skill;
}

const CATEGORY_COLORS: Record<SkillCategory, { bg: string; border: string; text: string }> = {
  frontend: {
    bg: 'rgba(99,102,241,0.12)',
    border: 'rgba(99,102,241,0.35)',
    text: '#a5b4fc',
  },
  backend: {
    bg: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.35)',
    text: '#6ee7b7',
  },
  mobile: {
    bg: 'rgba(139,92,246,0.12)',
    border: 'rgba(139,92,246,0.35)',
    text: '#c4b5fd',
  },
  tools: {
    bg: 'rgba(234,179,8,0.12)',
    border: 'rgba(234,179,8,0.35)',
    text: '#fde047',
  },
};

export function SkillChip({ skill }: SkillChipProps): React.JSX.Element {
  const colors = CATEGORY_COLORS[skill.category];
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: colors.bg, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.label, { color: colors.text }]}>{skill.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    margin: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
