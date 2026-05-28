import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const handleStartTest = () => {
    navigation.navigate('Quiz');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.headerSection}>
          <Text style={styles.title}>🎯 VOCATIO</Text>
          <Text style={styles.subtitle}>
            Descubre tu carrera ideal con Inteligencia Artificial Simbólica
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.contentSection}>
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>¿Qué es Vocatio?</Text>
          <Text style={styles.cardText}>
            Vocatio es una aplicación interactiva que utiliza un avanzado árbol de decisión con
            IA simbólica para ayudarte a descubrir tu carrera profesional ideal.
          </Text>
        </View>

        <View style={styles.featuresList}>
          <FeatureItem
            icon="🧠"
            title="IA Simbólica"
            description="Algoritmo inteligente basado en árboles binarios"
          />
          <FeatureItem
            icon="❓"
            title="Preguntas Inteligentes"
            description="Test personalizadas sobre tus intereses y valores"
          />
          <FeatureItem
            icon="🎯"
            title="Resultados Precisos"
            description="5 carreras diferentes con análisis detallado"
          />
          <FeatureItem
            icon="📊"
            title="Análisis Completo"
            description="Perfil, competencias y oportunidades laborales"
          />
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>🌟 Cómo Funciona</Text>
          <Text style={styles.cardText}>
            1. Responde preguntas simples de Sí/No{'\n'}
            2. El algoritmo analiza tus respuestas{'\n'}
            3. Recibe una carrera recomendada{'\n'}
            4. Descubre tu perfil vocacional
          </Text>
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartTest}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>🚀 Comenzar Test</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          ⏱️ El test toma aproximadamente 2-3 minutos
        </Text>
      </View>
    </ScrollView>
  );
}

function FeatureItem({ icon, title, description }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    paddingBottom: 40,
  },
  gradient: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  headerSection: {
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
    textAlign: 'center',
    lineHeight: 24,
  },
  contentSection: {
    padding: 20,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#667eea',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
  },
  featuresList: {
    marginVertical: 10,
  },
  featureItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 13,
    color: '#718096',
  },
  startButton: {
    marginVertical: 25,
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  footerText: {
    textAlign: 'center',
    color: '#a0aec0',
    fontSize: 12,
    marginTop: 15,
  },
});
