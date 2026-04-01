// src/screens/ServiceRequestScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { api } from '../services/api';

export default function ServiceRequestScreen({ route, navigation }) {
  const { service } = route.params;
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: service.name,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.address) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setSubmitting(true);
    const result = await api.createServiceRequest(form);
    setSubmitting(false);

    if (result.success) {
      Alert.alert('Success', 'Service request submitted successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Error', result.error || 'Failed to submit request');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.serviceInfo}>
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

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={submitting}>
        {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitButtonText}>Submit Request</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f5f5' },
  serviceInfo: { backgroundColor: '#fff', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  serviceName: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  servicePrice: { fontSize: 24, fontWeight: 'bold', color: '#667eea', marginBottom: 5 },
  serviceDuration: { fontSize: 14, color: '#ed8936', marginBottom: 10 },
  serviceDescription: { fontSize: 14, color: '#666', lineHeight: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: '#ddd', fontSize: 16 },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  submitButton: { backgroundColor: '#667eea', borderRadius: 10, padding: 15, alignItems: 'center', marginTop: 10, marginBottom: 30 },
  submitButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
