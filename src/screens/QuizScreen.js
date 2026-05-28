import React, { useState, useEffect } from 'react';
import {
  View,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { vocationalTree, getTreeDepth } from '../data/vocationalTree';

export default function QuizScreen({ navigation }) {
  const [currentNode, setCurrentNode] = useState(vocationalTree);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totalQuestions, setTotalQuestions] = useState(7);
  const [error, setError] = useState(null);

  const maxLevel = getTreeDepth(vocationalTree);

  useEffect(() => {
    try {
      // Calcular el total de preguntas basado en la estructura del árbol
      const countQuestions = (node) => {
        if (!node) return 0;
        if (node.carrera) return 0; // Es una hoja (carrera)
        let count = 1;
        if (node.si) count += countQuestions(node.si);
        if (node.no) count += countQuestions(node.no);
        return count;
      };
      const total = countQuestions(vocationalTree);
      setTotalQuestions(total > 0 ? total : 7);
      console.log('Total de preguntas calculadas:', total);
    } catch (err) {
      console.error('Error al calcular preguntas:', err);
      Alert.alert('Error', 'Error al calcular el total de preguntas');
      setError(err.message);
    }
  }, []);

  const currentLevel = calculateLevel(currentNode);

  const handleAnswer = (answer) => {
    try {
      setIsLoading(true);

      // Simular pequeño delay para mejorar UX
      setTimeout(() => {
        try {
          // Guardar en historial
          const newHistory = [
            ...history,
            {
              pregunta: currentNode?.pregunta || 'Sin pregunta',
              respuesta: answer,
            },
          ];
          setHistory(newHistory);

          // Navegar al siguiente nodo
          const nextNode = answer === 'si' ? currentNode?.si : currentNode?.no;

          if (!nextNode) {
            Alert.alert('Error', 'No se encontró el siguiente nodo');
            setIsLoading(false);
            return;
          }

          if (nextNode.carrera) {
            // Llegamos a una carrera - ir a resultados
            console.log('Carrera encontrada:', nextNode.carrera);
            navigation.navigate('Results', {
              carrera: nextNode,
              history: newHistory,
            });
          } else {
            // Continuar al siguiente nodo
            setCurrentNode(nextNode);
          }

          setIsLoading(false);
        } catch (err) {
          console.error('Error en handleAnswer:', err);
          Alert.alert('Error', 'Error al procesar tu respuesta: ' + err.message);
          setError(err.message);
          setIsLoading(false);
        }
      }, 300);
    } catch (err) {
      console.error('Error en handleAnswer outer:', err);
      setError(err.message);
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    try {
      if (history.length > 0) {
        const newHistory = history.slice(0, -1);
        setHistory(newHistory);

        // Reconstruir el árbol hasta la posición anterior
        let node = vocationalTree;
        for (const item of newHistory) {
          node = item.respuesta === 'si' ? node.si : node.no;
        }
        setCurrentNode(node);
      } else {
        navigation.goBack();
      }
    } catch (err) {
      console.error('Error en handleGoBack:', err);
      Alert.alert('Error', 'Error al navegar atrás');
    }
  };

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 18, color: '#dc2626', fontWeight: 'bold', marginBottom: 20 }}>
            ⚠️ Error: {error}
          </Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ backgroundColor: '#667eea', padding: 12, borderRadius: 8 }}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Volver</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!currentNode) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Error: Nodo no disponible</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        {/* Header con botón atrás */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleGoBack}
            style={styles.backButton}
            disabled={isLoading}
          >
            <Text style={styles.backButtonText}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Vocatio Test</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Progress Bar */}
        <ProgressBar
          current={history.length + 1}
          total={totalQuestions}
          currentLevel={currentLevel}
          maxLevel={maxLevel}
        />

        {/* Question Card */}
        <QuestionCard
          question={currentNode.pregunta}
          description={currentNode.descripcion || ''}
          onAnswerYes={() => handleAnswer('si')}
          onAnswerNo={() => handleAnswer('no')}
          isLoading={isLoading}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

/**
 * Función helper para calcular el nivel actual en el árbol
 */
function calculateLevel(node, startNode = vocationalTree) {
  if (!node || !startNode) return 1;
  if (node === startNode) return 1;

  let currentLevel = 1;
  let found = false;

  const traverse = (n, currentL) => {
    if (found) return; // Detener búsqueda una vez encontrado
    
    if (n === node) {
      currentLevel = currentL;
      found = true;
      return;
    }
    
    if (n && n.si && !found) {
      traverse(n.si, currentL + 1);
    }
    if (n && n.no && !found) {
      traverse(n.no, currentL + 1);
    }
  };

  traverse(startNode, 1);
  return currentLevel;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingTop: 8,
  },
  backButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  placeholder: {
    width: 60,
  },
});
