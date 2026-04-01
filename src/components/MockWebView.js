import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MockWebView({ source, onNavigationStateChange, ...props }) {
  const handleSimulateSuccess = () => {
    if (onNavigationStateChange) {
      onNavigationStateChange({ url: 'https://payment-success' });
    }
  };

  const handleSimulateFailure = () => {
    if (onNavigationStateChange) {
      onNavigationStateChange({ url: 'https://payment-failed' });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Payment Gateway (Test Mode)</Text>
        <Text style={styles.url}>{source?.uri || 'Payment URL'}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.message}>This is a mock WebView for testing.</Text>
        <Text style={styles.message}>In production, actual payment gateway would appear here.</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.button, styles.successButton]} onPress={handleSimulateSuccess}>
            <Text style={styles.buttonText}>Simulate Payment Success</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.button, styles.failureButton]} onPress={handleSimulateFailure}>
            <Text style={styles.buttonText}>Simulate Payment Failure</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => onNavigationStateChange({ url: 'cancel' })}>
            <Text style={styles.buttonText}>Cancel Payment</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#667eea',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  url: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 10,
  },
  buttonContainer: {
    marginTop: 30,
    width: '100%',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  successButton: {
    backgroundColor: '#4caf50',
  },
  failureButton: {
    backgroundColor: '#f44336',
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
