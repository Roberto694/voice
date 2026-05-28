import React, { useState, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import * as Speech from 'expo-speech';

export default function SpeakButton({ text, isActive = true, onSpeakStart, onSpeakEnd }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      // Cleanup: detener speech si el componente se desmonta
      Speech.stop().catch(() => {});
    };
  }, []);

  const handleSpeak = async () => {
    try {
      if (isSpeaking) {
        await Speech.stop();
        setIsSpeaking(false);
      } else {
        setIsSpeaking(true);
        onSpeakStart?.();

        await Speech.speak(text, {
          language: 'es-ES',
          pitch: 1.0,
          rate: 0.9,
          onDone: () => {
            setIsSpeaking(false);
            onSpeakEnd?.();
          },
          onError: (error) => {
            console.error('Error en Text-to-Speech:', error);
            setIsSpeaking(false);
            onSpeakEnd?.();
          },
        });
      }
    } catch (error) {
      console.error('Error al reproducir audio:', error);
      setIsSpeaking(false);
    }
  };

  if (!isActive) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[styles.button, isSpeaking && styles.buttonActive]}
      onPress={handleSpeak}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>{isSpeaking ? '🔊 Escuchando...' : '🔉 Escuchar'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 12,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 2,
    borderColor: '#fff',
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
