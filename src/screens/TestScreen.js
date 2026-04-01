// src/screens/TestScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../services/api';

export default function TestScreen({ navigation }) {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testLogin = async () => {
    setLoading(true);
    setResult('Testing login...');
    try {
      const res = await api.login('admin@omenterprises.tech', 'Admin@123');
      setResult(JSON.stringify(res, null, 2));
      if (res.success) {
        Alert.alert('Success', 'Login successful! Token saved.');
      } else {
        Alert.alert('Error', res.error || 'Login failed');
      }
    } catch (error) {
      setResult('Error: ' + error.message);
      Alert.alert('Error', error.message);
    }
    setLoading(false);
  };

  const testProducts = async () => {
    setLoading(true);
    setResult('Fetching products...');
    try {
      const res = await api.getProducts();
      setResult(JSON.stringify(res, null, 2));
      if (res.success) {
        Alert.alert('Success', `${res.products?.length || 0} products found`);
      }
    } catch (error) {
      setResult('Error: ' + error.message);
    }
    setLoading(false);
  };

  const testServices = async () => {
    setLoading(true);
    setResult('Fetching services...');
    try {
      const res = await api.getServices();
      setResult(JSON.stringify(res, null, 2));
      if (res.success) {
        Alert.alert('Success', `${res.services?.length || 0} services found`);
      }
    } catch (error) {
      setResult('Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <Text style={styles.headerTitle}>🧪 API Test Screen</Text>
        <Text style={styles.headerSubtitle}>Test your backend connection</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.button} onPress={testLogin} disabled={loading}>
          <Ionicons name="log-in-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Test Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={testProducts} disabled={loading}>
          <Ionicons name="cube-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Test Products</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={testServices} disabled={loading}>
          <Ionicons name="construct-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Test Services</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.loginButton]} onPress={() => navigation.navigate('Login')}>
          <Ionicons name="arrow-forward-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Go to Login Screen</Text>
        </TouchableOpacity>

        {loading && <ActivityIndicator size="large" color="#667eea" style={styles.loader} />}

        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Result:</Text>
          <ScrollView style={styles.resultScroll}>
            <Text style={styles.resultText}>{result || 'Click a button to test'}</Text>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { paddingTop: 60, paddingBottom: 30, paddingHorizontal: 20, alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  content: { padding: 20, paddingBottom: 40 },
  button: { flexDirection: 'row', backgroundColor: '#48bb78', padding: 15, borderRadius: 12, marginBottom: 15, alignItems: 'center', justifyContent: 'center', gap: 10 },
  loginButton: { backgroundColor: '#667eea' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  loader: { marginVertical: 20 },
  resultContainer: { marginTop: 20, padding: 15, backgroundColor: '#fff', borderRadius: 12, minHeight: 200 },
  resultTitle: { fontWeight: 'bold', marginBottom: 10, color: '#333', fontSize: 16 },
  resultScroll: { maxHeight: 300 },
  resultText: { fontFamily: 'monospace', fontSize: 11, color: '#666', lineHeight: 16 },
});
