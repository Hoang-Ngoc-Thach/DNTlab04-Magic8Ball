import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

function App() {
  const [answer, setAnswer] = useState('Hãy hỏi tôi một câu!');

  const answers = [
    'Chắc chắn rồi!',
    'Có thể.',
    'Không nên.',
    'Hãy thử lại.',
    'Chắc chắn không!',
  ];

  const getAnswer = () => {
    const randomIndex = Math.floor(Math.random() * answers.length);
    setAnswer(answers[randomIndex]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Magic 8 Ball</Text>

      <Image source={require('./assets/images/mb.png')} style={styles.ball} />

      <Text style={styles.answer}>{answer}</Text>

      <Pressable style={styles.button} onPress={getAnswer}>
        <Text style={styles.buttonText}>HỎI MAGIC 8 BALL</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDE7F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  ball: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },

  answer: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#673AB7',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;
