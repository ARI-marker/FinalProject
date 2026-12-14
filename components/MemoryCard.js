
import React from 'react';
import {
  TouchableOpacity,
  Image,
  StyleSheet,
  View,
  Text
} from 'react-native';

export default function MemoryCard({
  image,
  isFlipped,
  isMatched,
  onPress
}) {
  const isOpen = isFlipped || isMatched;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isOpen && styles.openCard,
        isMatched && styles.matchedCard
      ]}
      onPress={onPress}
      activeOpacity={0.85}
      disabled={isMatched}
    >
      {isOpen ? (
        <Image
          source={image}
          style={styles.image}
          resizeMode="contain"
        />
      ) : (
        <View style={styles.hiddenCard}>
          <Text style={styles.question}>?</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '22%',
    aspectRatio: 0.85,
    backgroundColor: '#8056E8',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#A78BFA',
    padding: 6,
    elevation: 5,
  },

  openCard: {
    backgroundColor: '#29294A',
    borderColor: '#A78BFA',
  },

  matchedCard: {
    backgroundColor: '#22223D',
    borderColor: '#6EE7B7',
    borderWidth: 2,
  },

  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  hiddenCard: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  question: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
});
