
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
  const [gameCards, setGameCards] = useState(
    () => [...cards].sort(() => Math.random() - 0.5)
  );

  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const totalPairs = cards.length / 2;
  const gameFinished = matchedCards.length === cards.length;

  useEffect(() => {
    if (gameFinished) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameFinished]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime =
    `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;

  function handleCardPress(card) {
    if (
      gameFinished ||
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

      if (firstCard.image === secondCard.image) {
        setMatchedCards(prev => [...prev, ...newFlipped]);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 800);
      }
    }
  }

  function restartGame() {
    setGameCards(
      [...cards].sort(() => Math.random() - 0.5)
    );
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setSeconds(0);
  }

  if (gameFinished) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.resultContainer}>
          <Text style={styles.trophy}>🏆</Text>

          <Text style={styles.resultTitle}>YOU WIN!</Text>

          <Text style={styles.subtitle}>
            Congratulations! You found all pairs.
          </Text>

          <View style={styles.resultBox}>
            <Text style={styles.statLabel}>COMPLETION TIME</Text>
            <Text style={styles.resultValue}>{formattedTime}</Text>

            <View style={styles.separator} />

            <Text style={styles.statLabel}>TOTAL MOVES</Text>
            <Text style={styles.resultValue}>{moves}</Text>
          </View>

          <TouchableOpacity
            style={styles.playButton}
            onPress={restartGame}
          >
            <Text style={styles.playText}>PLAY AGAIN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={onBack}
          >
            <Text style={styles.homeText}>BACK TO HOME</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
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
        <Text style={styles.smallTitle}>MEMORY MASTER</Text>
        <Text style={styles.title}>Memory Game</Text>
        <Text style={styles.subtitle}>
          Find all matching pairs!
        </Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>🎯</Text>
          <Text style={styles.statLabel}>MOVES</Text>
          <Text style={styles.statValue}>{moves}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statIcon}>⏱️</Text>
          <Text style={styles.statLabel}>TIME</Text>
          <Text style={styles.statValue}>{formattedTime}</Text>
        </View>
      </View>

      <View style={styles.gameInfo}>
        <Text style={styles.gameInfoText}>MATCH THE PAIRS</Text>
        <Text style={styles.gameInfoText}>
          {matchedCards.length / 2}/{totalPairs} FOUND
        </Text>
      </View>

      <View style={styles.grid}>
        {gameCards.map(card => (
          <MemoryCard
            key={card.id}
            image={card.image}
            isFlipped={flippedCards.includes(card.id)}
            isMatched={matchedCards.includes(card.id)}
            onPress={() => handleCardPress(card)}
          />
        ))}
      </View>

      <Text style={styles.progress}>
      </Text>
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
    paddingHorizontal: 17,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#454568',
  },
  backText: {
    color: '#A78BFA',
    fontWeight: 'bold',
    fontSize: 14,
  },
  header: {
    alignItems: 'center',
    marginTop: 18,
  },
  smallTitle: {
    color: '#A78BFA',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 7,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#A1A1B5',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: '#22223D',
    width: '47%',
    padding: 12,
    borderRadius: 17,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#454568',
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  statLabel: {
    color: '#A1A1B5',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statValue: {
    color: '#A78BFA',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 4,
  },
  gameInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  gameInfoText: {
    color: '#A78BFA',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  progress: {
    color: '#A1A1B5',
    textAlign: 'center',
    marginTop: 18,
    fontSize: 13,
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trophy: {
    fontSize: 75,
    marginBottom: 15,
  },
  resultTitle: {
    color: '#A78BFA',
    fontSize: 38,
    fontWeight: 'bold',
  },
  resultBox: {
    backgroundColor: '#22223D',
    width: '90%',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    marginVertical: 35,
    borderWidth: 1,
    borderColor: '#454568',
  },
  resultValue: {
    color: '#A78BFA',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#454568',
    width: '100%',
    marginVertical: 20,
  },
  playButton: {
    backgroundColor: '#8056E8',
    width: '90%',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  },
  playText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 17,
  },
  homeButton: {
    width: '90%',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#8056E8',
  },
  homeText: {
    color: '#A78BFA',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
