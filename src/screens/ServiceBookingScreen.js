// src/screens/ServiceBookingScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';

export default function ServiceBookingScreen({ route, navigation }) {
  const { service } = route.params;
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: service.name,
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.address) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setLoading(true);
    const result = await api.createServiceRequest(form);
    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Service request submitted successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Orders') },
      ]);
    } else {
      Alert.alert('Error', result.error || 'Failed to submit request');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Service</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.serviceCard}>
          <Text style={styles.serviceName}>{service.name}</Text>
          <Text style={styles.servicePrice}>₹{service.price}</Text>
          <Text style={styles.serviceDuration}>Duration: {service.duration} minutes</Text>
          <Text style={styles.serviceDescription}>{service.description}</Text>
        </View>

        <Text style={styles.sectionTitle}>Your Details</Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name *"
          value={form.name}
          onChangeText={(text) => setForm({ ...form, name: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Email Address *"
          value={form.email}
          onChangeText={(text) => setForm({ ...form, email: text })}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number *"
          value={form.phone}
          onChangeText={(text) => setForm({ ...form, phone: text })}
          keyboardType="phone-pad"
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Address *"
          value={form.address}
          onChangeText={(text) => setForm({ ...form, address: text })}
          multiline
          numberOfLines={3}
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Additional Message (Optional)"
          value={form.message}
          onChangeText={(text) => setForm({ ...form, message: text })}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading}>
          <LinearGradient colors={['#667eea', '#764ba2']} style={styles.buttonGradient}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit Request</Text>}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 50, paddingHorizontal: 20, paddingBottom: 15 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  content: { padding: 20 },
  serviceCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  serviceName: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  servicePrice: { fontSize: 24, fontWeight: 'bold', color: '#667eea', marginTop: 5 },
  serviceDuration: { fontSize: 14, color: '#ed8936', marginTop: 5 },
  serviceDescription: { fontSize: 14, color: '#666', marginTop: 10, lineHeight: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#e0e0e0', fontSize: 14 },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  submitButton: { borderRadius: 12, overflow: 'hidden', marginTop: 10, marginBottom: 30 },
  buttonGradient: { paddingVertical: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
