
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

export default function MemoryCard({ emoji, isFlipped, isMatched, onPress }) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isFlipped || isMatched ? styles.openCard : null
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={isMatched}
    >
      <Text style={styles.cardText}>
        {isFlipped || isMatched ? emoji : '?'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '22%',
    aspectRatio: 0.85,
    backgroundColor: '#8056E8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A78BFA',
  },
  openCard: {
    backgroundColor: '#29294A',
    borderColor: '#A78BFA',
  },
  cardText: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
