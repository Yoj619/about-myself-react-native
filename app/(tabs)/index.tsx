import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { AboutMe } from '@/components/portfolio/AboutMe';
import { ContactButton } from '@/components/portfolio/ContactButton';
import { Header } from '@/components/portfolio/Header';
import { ProjectsList } from '@/components/portfolio/ProjectsList';
import { Skills } from '@/components/portfolio/Skills';
import { BIO, HEADER_DATA, PROJECTS, SKILLS } from '@/constants/portfolioData';

export default function PortfolioScreen(): React.JSX.Element {
  return (
    <View style={styles.root}>
      <StatusBar style="light" backgroundColor="#0a7ea4" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header data={HEADER_DATA} />
        <AboutMe bio={BIO} />
        <Skills skills={SKILLS} />
        <ProjectsList projects={PROJECTS} />
        <ContactButton />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#07070f',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});
