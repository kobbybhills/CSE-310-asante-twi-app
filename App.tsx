import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Core Vocabulary Dataset
const vocabularyData = {
  Animals: [
    { id: '1', twi: 'Prɛkɛse', english: 'Prekese (Soup Fruit)' },
    { id: '2', twi: 'Kraman', english: 'Dog' },
    { id: '3', twi: 'Agyinamoa', english: 'Cat' },
  ],
  Greetings: [
    { id: '4', twi: 'Agoo', english: 'Knock knock / Anyone home?' },
    { id: '5', twi: 'Mema wo akye', english: 'Good morning' },
    { id: '6', twi: 'Mema wo aha', english: 'Good afternoon' },
  ]
};

export default function App() {
  const [currentCategory, setCurrentCategory] = useState<null | 'Animals' | 'Greetings'>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showEnglish, setShowEnglish] = useState(false);
  const [highScore, setHighScore] = useState(0);

  // 2. Local Persistent Storage Feature
  useEffect(() => {
    loadSavedScore();
  }, []);

  const loadSavedScore = async () => {
    try {
      const savedScore = await AsyncStorage.getItem('@twi_high_score');
      if (savedScore !== null) setHighScore(parseInt(savedScore));
    } catch (e) {
      console.log('Error loading progress data sandbox');
    }
  };

  const saveNewScore = async (score: number) => {
    try {
      await AsyncStorage.setItem('@twi_high_score', score.toString());
      setHighScore(score);
    } catch (e) {
      console.log('Error saving data to filesystem sandbox');
    }
  };

  // 3. Simple Flow Logic
  const handleNextCard = () => {
    const totalItems = currentCategory ? vocabularyData[currentCategory].length : 0;
    if (currentIndex + 1 < totalItems) {
      setCurrentIndex(currentIndex + 1);
      setShowEnglish(false);
    } else {
      const updatedScore = highScore + 10;
      saveNewScore(updatedScore);
      alert(`Category completed! High score updated to: ${updatedScore}`);
      setCurrentCategory(null);
      setCurrentIndex(0);
      setShowEnglish(false);
    }
  };

  // Screen 1: Category Selection Architecture
  if (!currentCategory) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Asante Twi Vocabulary</Text>
        <Text style={styles.subtitle}>Persistent High Score: {highScore} pts</Text>
        <TouchableOpacity style={styles.button} onPress={() => setCurrentCategory('Animals')}>
          <Text style={styles.buttonText}>Learn Animals</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setCurrentCategory('Greetings')}>
          <Text style={styles.buttonText}>Learn Greetings</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Screen 2: Interactive Flashcard Architecture
  const currentWord = vocabularyData[currentCategory][currentIndex];
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Category: {currentCategory}</Text>
      
      <TouchableOpacity style={styles.flashcard} onPress={() => setShowEnglish(!showEnglish)}>
        <Text style={styles.cardLabel}>{showEnglish ? 'English' : 'Asante Twi'}</Text>
        <Text style={styles.wordText}>{showEnglish ? currentWord.english : currentWord.twi}</Text>
        <Text style={styles.hintText}>(Tap to flip card)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton} onPress={handleNextCard}>
        <Text style={styles.nextButtonText}>Mark as Learned & Next</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => setCurrentCategory(null)}>
        <Text style={styles.backButtonText}>Exit Category</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  subtitle: { fontSize: 18, color: '#666', marginBottom: 40 },
  headerText: { fontSize: 20, fontWeight: '600', marginBottom: 20 },
  button: { backgroundColor: '#007aff', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 8, marginVertical: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '500' },
  flashcard: { width: '90%', height: 250, backgroundColor: '#fff', borderRadius: 15, padding: 20, alignItems: 'center', justifyContent: 'space-between', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, marginBottom: 30 },
  cardLabel: { fontSize: 12, textTransform: 'uppercase', color: '#999', fontWeight: 'bold' },
  wordText: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#222' },
  hintText: { fontSize: 12, color: '#bbb', fontStyle: 'italic' },
  nextButton: { backgroundColor: '#34c759', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 8, width: '90%', alignItems: 'center' },
  nextButtonText: { color: '#fff', fontSize: 18, fontWeight: '500' },
  backButton: { marginTop: 20 },
  backButtonText: { color: '#ff3b30', fontSize: 16 }
});