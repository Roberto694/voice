import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { shareAsync } from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

const { width } = Dimensions.get('window');

export default function ResultsScreen({ route, navigation }) {
  const { carrera, history } = route.params || {};
  const [expanded, setExpanded] = useState(false);

  // Validar que carrera existe
  if (!carrera) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: No se encontraron resultados</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Home')}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>Volver al inicio</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const safeCarrera = {
    carrera: carrera.carrera || 'Carrera desconocida',
    descripcion: carrera.descripcion || 'Sin descripción',
    perfil: carrera.perfil || 'Sin perfil',
    competencias: Array.isArray(carrera.competencias) ? carrera.competencias : [],
    salarioPromedio: carrera.salarioPromedio || 'No especificado',
    demanda: carrera.demanda || 'No especificada',
    mercado: carrera.mercado || 'No especificado',
    futuro: carrera.futuro || 'No especificado',
  };

  const safeHistory = Array.isArray(history) ? history : [];

  const handleShare = async () => {
    try {
      const careerInfo = `
🎯 VOCATIO - RESULTADOS DEL TEST

CARRERA RECOMENDADA:
${safeCarrera.carrera}

DESCRIPCIÓN:
${safeCarrera.descripcion}

PERFIL RECOMENDADO:
${safeCarrera.perfil}

COMPETENCIAS CLAVE:
${safeCarrera.competencias.join(', ')}

SALARIO PROMEDIO:
${safeCarrera.salarioPromedio}

DEMANDA LABORAL:
${safeCarrera.demanda}

MERCADO:
${safeCarrera.mercado}

PERSPECTIVA FUTURA:
${safeCarrera.futuro}

---
Descargado desde Vocatio - Orientación Vocacional con IA
      `;

      const fileName = `Vocatio-Resultados-${new Date().getTime()}.txt`;
      const filePath = `${FileSystem.documentDirectory}${fileName}`;

      await FileSystem.writeAsStringAsync(filePath, careerInfo);
      await shareAsync(filePath, {
        mimeType: 'text/plain',
        dialogTitle: 'Compartir resultados de Vocatio',
      });
    } catch (error) {
      Alert.alert('Error', 'No se pudo compartir los resultados');
    }
  };

  const handleRestartTest = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Header con gradiente */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <Text style={styles.congratulations}>🎉 ¡Excelente!</Text>
          <Text style={styles.subtitle}>Te recomendamos:</Text>
        </LinearGradient>

        {/* Tarjeta de carrera recomendada */}
        <View style={styles.careerCard}>
          <Text style={styles.careerEmoji}>🏆</Text>
          <Text style={styles.careerName}>{safeCarrera.carrera}</Text>
          <Text style={styles.careerDescription}>{safeCarrera.descripcion}</Text>

          {/* Badges de información */}
          <View style={styles.badgesContainer}>
            <Badge label="Demanda" value={safeCarrera.demanda} color="#10b981" />
            <Badge
              label="Salario"
              value={safeCarrera.salarioPromedio}
              color="#f59e0b"
            />
          </View>
        </View>

        {/* Sección de perfil */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 Perfil Ideal</Text>
          <View style={styles.sectionCard}>
            <Text style={styles.sectionText}>{safeCarrera.perfil}</Text>
          </View>
        </View>

        {/* Sección de competencias */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Competencias Clave</Text>
          <View style={styles.competenciesList}>
            {safeCarrera.competencias.map((competencia, index) => (
              <View key={index} style={styles.competencyTag}>
                <Text style={styles.competencyText}>{competencia}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Sección de mercado laboral */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💼 Mercado Laboral</Text>
          <View style={styles.sectionCard}>
            <Text style={styles.sectionText}>{safeCarrera.mercado}</Text>
          </View>
        </View>

        {/* Sección de perspectiva */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 Perspectiva Futura</Text>
          <View style={styles.sectionCard}>
            <Text style={styles.sectionText}>{safeCarrera.futuro}</Text>
          </View>
        </View>

        {/* Sección de historial de decisiones */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.sectionTitleButton}
            onPress={() => setExpanded(!expanded)}
          >
            <Text style={styles.sectionTitle}>📋 Tu Camino de Decisiones</Text>
            <Text style={styles.expandIcon}>{expanded ? '▼' : '▶'}</Text>
          </TouchableOpacity>

          {expanded && (
            <View style={styles.historyList}>
              {safeHistory.map((item, index) => (
                <View key={index} style={styles.historyItem}>
                  <View style={styles.historyNumber}>
                    <Text style={styles.historyNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.historyContent}>
                    <Text style={styles.historyQuestion}>{item.pregunta}</Text>
                    <View
                      style={[
                        styles.historyAnswer,
                        item.respuesta === 'si'
                          ? styles.answerYes
                          : styles.answerNo,
                      ]}
                    >
                      <Text style={styles.historyAnswerText}>
                        {item.respuesta === 'si' ? '✓ Sí' : '✗ No'}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Botones de acción */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShare}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#8b5cf6', '#6d28d9']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>📤 Compartir Resultados</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.restartButton}
            onPress={handleRestartTest}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>🔄 Realizar Otro Test</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Badge({ label, value, color }) {
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={styles.badgeLabel}>{label}</Text>
      <Text style={[styles.badgeValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f7fa',
  },
  errorText: {
    fontSize: 18,
    color: '#dc2626',
    fontWeight: '600',
    marginBottom: 20,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#667eea',
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 30,
  },
  headerGradient: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  congratulations: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
  },
  careerCard: {
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  careerEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  careerName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 12,
  },
  careerDescription: {
    fontSize: 14,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginTop: 12,
  },
  badge: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  badgeLabel: {
    fontSize: 12,
    color: '#718096',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  badgeValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitleButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 12,
  },
  expandIcon: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '700',
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
  },
  competenciesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  competencyTag: {
    backgroundColor: '#667eea',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  competencyText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '600',
  },
  historyList: {
    marginTop: 12,
  },
  historyItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  historyNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyNumberText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  historyContent: {
    flex: 1,
  },
  historyQuestion: {
    fontSize: 13,
    color: '#2d3748',
    fontWeight: '600',
    marginBottom: 6,
  },
  historyAnswer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  answerYes: {
    backgroundColor: '#dcfce7',
  },
  answerNo: {
    backgroundColor: '#fee2e2',
  },
  historyAnswerText: {
    fontSize: 12,
    fontWeight: '700',
  },
  actionButtons: {
    marginHorizontal: 20,
    gap: 12,
  },
  shareButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  restartButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});
