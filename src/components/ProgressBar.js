import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ProgressBar({ current = 0, total = 1, currentLevel = 1, maxLevel = 1 }) {
  const animatedWidth = useRef(new Animated.Value(0)).current;
  
  // Validar valores
  const safeCurrent = Math.max(0, current || 0);
  const safeTotal = Math.max(total || 1, 1);
  const progress = Math.min((safeCurrent / safeTotal) * 100, 100);

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progress, animatedWidth]);

  const safeLevelTotal = Math.max(maxLevel || 1, 1);
  const safeCurrentLevel = Math.min(currentLevel || 1, safeLevelTotal);

  return (
    <View style={styles.container}>
      <View style={styles.infoRow}>
        <Text style={styles.label}>
          Pregunta {current} de {safeTotal}
        </Text>
        <Text style={styles.percentage}>{Math.round(progress)}%</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: animatedWidth.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>

      <View style={styles.levelIndicator}>
        <View style={styles.levelDots}>
          {Array.from({ length: safeLevelTotal }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.levelDot,
                index < safeCurrentLevel && styles.levelDotActive,
              ]}
            />
          ))}
        </View>
        <Text style={styles.levelText}>Nivel {safeCurrentLevel} de {safeLevelTotal}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b5563',
  },
  percentage: {
    fontSize: 14,
    fontWeight: '700',
    color: '#667eea',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#667eea',
    borderRadius: 4,
  },
  levelIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelDots: {
    flexDirection: 'row',
    gap: 6,
  },
  levelDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#cbd5e0',
  },
  levelDotActive: {
    backgroundColor: '#667eea',
  },
  levelText: {
    fontSize: 12,
    color: '#718096',
    fontWeight: '500',
  },
});
