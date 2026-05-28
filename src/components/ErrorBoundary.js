import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null,
      errorInfo: null,
      errorStack: '',
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error capturado por ErrorBoundary:', error);
    console.error('Error Info:', errorInfo);
    
    this.setState({
      error: error.toString(),
      errorInfo: errorInfo,
      errorStack: error.stack || 'No stack trace available',
    });
  }

  handleRestart = () => {
    this.setState({ 
      hasError: false, 
      error: null,
      errorInfo: null,
      errorStack: '',
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.header}
          >
            <Text style={styles.headerText}>⚠️ Error en la Aplicación</Text>
          </LinearGradient>

          <ScrollView style={styles.content}>
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>Detalles del Error:</Text>
              <Text style={styles.errorMessage}>{this.state.error}</Text>
            </View>

            {this.state.errorStack && (
              <View style={styles.stackBox}>
                <Text style={styles.stackTitle}>Stack Trace:</Text>
                <Text style={styles.stackTrace}>{this.state.errorStack}</Text>
              </View>
            )}

            {this.state.errorInfo && (
              <View style={styles.stackBox}>
                <Text style={styles.stackTitle}>Información Adicional:</Text>
                <Text style={styles.stackTrace}>
                  {JSON.stringify(this.state.errorInfo, null, 2)}
                </Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.button}
              onPress={this.handleRestart}
            >
              <LinearGradient
                colors={['#10b981', '#059669']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>🔄 Reintentar</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    paddingTop: 50,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#991b1b',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#7f1d1d',
    lineHeight: 20,
  },
  stackBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  stackTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  stackTrace: {
    fontSize: 11,
    color: '#6b7280',
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 30,
  },
  button: {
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

export default ErrorBoundary;
