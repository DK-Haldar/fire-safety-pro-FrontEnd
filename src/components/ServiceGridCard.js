import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ServiceGridCard({ service, onPress }) {
  const getIcon = (category) => {
    switch(category?.toLowerCase()) {
      case 'maintenance': return 'construct-outline';
      case 'installation': return 'hardware-chip-outline';
      case 'training': return 'school-outline';
      case 'inspection': return 'clipboard-outline';
      default: return 'cog-outline';
    }
  };

  const getColor = (category) => {
    switch(category?.toLowerCase()) {
      case 'maintenance': return '#FF6B6B';
      case 'installation': return '#4ECDC4';
      case 'training': return '#45B7D1';
      case 'inspection': return '#96CEB4';
      default: return '#667eea';
    }
  };

  const iconColor = getColor(service.category);
  const bgColor = `${iconColor}15`;

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress} 
      activeOpacity={0.9}
    >
      <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
        <Ionicons name={getIcon(service.category)} size={32} color={iconColor} />
      </View>
      <Text style={styles.name} numberOfLines={2}>{service.name}</Text>
      <Text style={styles.category}>{service.category || 'Service'}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>₹{service.price}</Text>
        {service.duration && (
          <View style={styles.durationBadge}>
            <Ionicons name="time-outline" size={10} color="#999" />
            <Text style={styles.duration}>{service.duration}min</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 16,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  category: {
    fontSize: 11,
    color: '#999',
    marginBottom: 8,
    textAlign: 'center',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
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
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 2,
  },
  duration: {
    fontSize: 9,
    color: '#666',
  },
});
