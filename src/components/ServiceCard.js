import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ServiceCard({ service, onPress }) {
  const getIcon = (category) => {
    switch(category?.toLowerCase()) {
      case 'maintenance': return 'construct-outline';
      case 'installation': return 'hardware-chip-outline';
      case 'training': return 'school-outline';
      case 'inspection': return 'clipboard-outline';
      default: return 'cog-outline';
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconContainer}>
        <Ionicons name={getIcon(service.category)} size={32} color="#667eea" />
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{service.name}</Text>
        <Text style={styles.category}>{service.category || 'Service'}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{service.price}</Text>
          {service.duration && (
            <View style={styles.durationBadge}>
              <Ionicons name="time-outline" size={12} color="#666" />
              <Text style={styles.duration}>{service.duration} min</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.arrow}>
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#f0f0ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#999',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#667eea',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 4,
  },
  duration: {
    fontSize: 10,
    color: '#666',
  },
  arrow: {
    marginLeft: 10,
  },
});
