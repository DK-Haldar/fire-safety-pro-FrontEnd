import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  const handleBookNow = () => {
    navigation.navigate('Checkout', { item: service, type: 'service' });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="construct" size={80} color="#667eea" />
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.price}>₹{service.price}</Text>
        <Text style={styles.duration}>Duration: {service.duration} minutes</Text>
        <Text style={styles.description}>{service.description || 'No description available'}</Text>
        <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  iconContainer: { alignItems: 'center', marginTop: 40, marginBottom: 20 },
  content: { padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#333', textAlign: 'center' },
  price: { fontSize: 20, fontWeight: 'bold', color: '#667eea', marginTop: 10, textAlign: 'center' },
  duration: { fontSize: 14, color: '#666', marginTop: 8, textAlign: 'center' },
  description: { fontSize: 14, color: '#666', marginTop: 20, lineHeight: 22 },
  bookButton: { backgroundColor: '#667eea', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 30 },
  bookButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
