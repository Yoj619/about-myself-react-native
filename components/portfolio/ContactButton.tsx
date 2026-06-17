import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function ContactButton(): React.JSX.Element {
  const handlePress = (): void => {
    Alert.alert(
      'Get In Touch',
      'Thank you for your interest!\n\nYou can reach me at:\n22-00873@g.batstate-u.edu.ph\n\nI will get back to you as soon as possible.',
      [{ text: 'OK', style: 'default' }],
    );
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionTitle}>Contact</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.subtitle}>
          Interested in working together?{'\n'}Let us build something great.
        </Text>
        <TouchableOpacity style={styles.button} onPress={handlePress} activeOpacity={0.75}>
          <Text style={styles.buttonText}>Get In Touch</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 52,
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
  card: {
    backgroundColor: '#12121f',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#1e1e33',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#7a7a9a',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#8b5cf6',
    paddingVertical: 15,
    paddingHorizontal: 52,
    borderRadius: 12,
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
