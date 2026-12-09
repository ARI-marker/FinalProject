
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ onPlay }) {
  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Ionicons name="bulb" size={35} color="#A78BFA" />
        <Text style={styles.logo}>MEMORY MASTER</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Train Your</Text>
        <Text style={styles.highlight}>Memory!</Text>

        <Text style={styles.description}>
          
        </Text>

        <View style={styles.cardPreview}>
          <Text style={styles.emoji}>🧠</Text>
          <Text style={styles.previewText}>
            Challenge your brain
          </Text>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          onPress={onPlay}
          activeOpacity={0.7}
        >
          <Text style={styles.playText}>PLAY NOW</Text>
          <Ionicons
            name="arrow-forward"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        MEMORY MASTER 
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111124',
    padding: 25,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 25,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
  },
  highlight: {
    color: '#A78BFA',
    fontSize: 46,
    fontWeight: 'bold',
  },
  description: {
    color: '#A1A1B5',
    fontSize: 16,
    lineHeight: 25,
    marginTop: 15,
  },
  cardPreview: {
    backgroundColor: '#22223D',
    height: 180,
    borderRadius: 25,
    marginVertical: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#454568',
  },
  emoji: {
    fontSize: 65,
  },
  previewText: {
    color: '#FFFFFF',
    fontSize: 17,
    marginTop: 12,
    fontWeight: '600',
  },
  playButton: {
    backgroundColor: '#8056E8',
    padding: 19,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  playText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 17,
    letterSpacing: 1,
  },
  footer: {
    color: '#666681',
    textAlign: 'center',
    fontSize: 11,
    marginBottom: 15,
    letterSpacing: 1,
  },
});
