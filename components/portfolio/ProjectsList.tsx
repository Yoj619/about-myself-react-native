import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Project } from '@/types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsListProps {
  projects: Project[];
}

export function ProjectsList({ projects }: ProjectsListProps): React.JSX.Element {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Projects</Text>
      </View>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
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
});
