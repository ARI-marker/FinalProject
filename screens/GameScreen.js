
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity
} from 'react-native';

import cards from '../constants/cards';
import MemoryCard from '../components/MemoryCard';

export default function GameScreen({ onBack }) {
  const [gameCards] = useState(
    [...cards].sort(() => Math.random() - 0.5)
  );

  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (matchedCards.length === 16) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [matchedCards]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime =
    `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;

  function handleCardPress(card) {
    if (
      flippedCards.length === 2 ||
      flippedCards.includes(card.id) ||
      matchedCards.includes(card.id)
    ) {
      return;
    }

    const newFlipped = [...flippedCards, card.id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);

      const firstCard = gameCards.find(
        item => item.id === newFlipped[0]
      );

      const secondCard = gameCards.find(
        item => item.id === newFlipped[1]
      );

      if (firstCard.emoji === secondCard.emoji) {
        setMatchedCards(prev => [...prev, ...newFlipped]);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 800);
      }
    }
  }

  return (
    <SafeAreaView style={styles.container}>

      <TouchableOpacity
        onPress={onBack}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← BACK</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Memory Game</Text>
        <Text style={styles.subtitle}>
          Find all matching pairs!
        </Text>
      </View>

      <View style={styles.stats}>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>MOVES</Text>
          <Text style={styles.statValue}>{moves}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>TIME</Text>
          <Text style={styles.statValue}>{formattedTime}</Text>
        </View>

      </View>

      <View style={styles.grid}>
        {gameCards.map(card => (
          <MemoryCard
            key={card.id}
            emoji={card.emoji}
            isFlipped={flippedCards.includes(card.id)}
            isMatched={matchedCards.includes(card.id)}
            onPress={() => handleCardPress(card)}
          />
        ))}
      </View>

      {matchedCards.length === 16 && (
        <Text style={styles.winner}>
          YOU WIN! 🎉
        </Text>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111124',
    padding: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#22223D',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  backText: {
    color: '#A78BFA',
    fontWeight: 'bold',
    fontSize: 14,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#A1A1B5',
    fontSize: 15,
    marginTop: 8,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 25,
  },
  statBox: {
    backgroundColor: '#22223D',
    width: '47%',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#454568',
  },
  statLabel: {
    color: '#A1A1B5',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statValue: {
    color: '#A78BFA',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  winner: {
    color: '#A78BFA',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25,
  },
});
