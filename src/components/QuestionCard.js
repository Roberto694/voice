import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import SpeakButton from './SpeakButton';

const { width } = Dimensions.get('window');

export default function QuestionCard({
  question,
  description,
  onAnswerYes,
  onAnswerNo,
  isLoading,
}) {
  const [scale] = useState(new Animated.Value(1));

  const animatePress = (callback) => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => callback());
  };

  return (
    <View style={styles.container}>
      <View style={styles.questionSection}>
        <Text style={styles.description}>{description || 'Pregunta'}</Text>
        <Text style={styles.question}>{question || 'Sin pregunta disponible'}</Text>
        <SpeakButton text={question || 'Sin pregunta'} isActive={true} />
      </View>

      <View style={styles.answersContainer}>
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => animatePress(onAnswerYes)}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#10b981', '#059669']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.answerButton}
          >
            <Text style={styles.buttonEmoji}>✅</Text>
            <Text style={styles.buttonLabel}>Sí</Text>
            <Text style={styles.buttonSubtext}>Estoy de acuerdo</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => animatePress(onAnswerNo)}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#ef4444', '#dc2626']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.answerButton}
          >
            <Text style={styles.buttonEmoji}>❌</Text>
            <Text style={styles.buttonLabel}>No</Text>
            <Text style={styles.buttonSubtext}>No estoy de acuerdo</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {isLoading && (
        <View style={styles.loadingContainer}>
          <View style={styles.spinner} />
          <Text style={styles.loadingText}>Procesando respuesta...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  questionSection: {
    marginBottom: 50,
  },
  description: {
    fontSize: 13,
    color: '#a0aec0',
    marginBottom: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  question: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2d3748',
    lineHeight: 34,
  },
  answersContainer: {
    gap: 16,
  },
  buttonWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  answerButton: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  buttonLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  buttonSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },
  spinner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderTopColor: '#fff',
  },
  loadingText: {
    color: '#fff',
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
  },
});
