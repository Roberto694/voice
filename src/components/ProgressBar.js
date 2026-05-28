import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ProgressBar({ current, total, currentLevel, maxLevel }) {
  const progress = (current / total) * 100;
  const animatedWidth = new Animated.Value(progress);

  React.useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [current, progress]);

  const levelPercentage = ((currentLevel / maxLevel) * 100).toFixed(0);

  return (
    <View style={styles.container}>
      <View style={styles.infoRow}>
        <Text style={styles.label}>
          Pregunta {current} de {total}
        </Text>
        <Text style={styles.percentage}>{progress.toFixed(0)}%</Text>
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
          {Array.from({ length: maxLevel }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.levelDot,
                index < currentLevel && styles.levelDotActive,
              ]}
            />
          ))}
        </View>
        <Text style={styles.levelText}>Nivel {currentLevel} de {maxLevel}</Text>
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
