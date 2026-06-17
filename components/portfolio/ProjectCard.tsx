import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Project } from '@/types/portfolio';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.topAccent} />
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{project.title}</Text>
        <View style={styles.yearBadge}>
          <Text style={styles.yearText}>{project.year}</Text>
        </View>
      </View>
      <Text style={styles.description}>{project.description}</Text>
      <View style={styles.techRow}>
        {project.technologies.map((tech) => (
          <View key={tech} style={styles.techBadge}>
            <Text style={styles.techText}>{tech}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#12121f',
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1e1e33',
    overflow: 'hidden',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  topAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#8b5cf6',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
    marginTop: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#f0f0fa',
    flex: 1,
    marginRight: 10,
  },
  yearBadge: {
    backgroundColor: 'rgba(139,92,246,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  yearText: {
    fontSize: 12,
    color: '#c4b5fd',
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#7a7a9a',
    lineHeight: 22,
    marginBottom: 14,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  techBadge: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: '#2a2a40',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  techText: {
    fontSize: 12,
    color: '#7a7a9a',
    fontWeight: '500',
  },
});
