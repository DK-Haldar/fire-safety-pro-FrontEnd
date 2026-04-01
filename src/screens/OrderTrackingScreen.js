import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const OrderTrackingScreen = ({ route }) => {
  const { order } = route.params;
  const steps = ['Order Placed', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];
  const currentStep = steps.indexOf(order.status);

  return (
    <View style={styles.container}>
      <Text style={styles.orderId}>Order #{order.id}</Text>
      <Text style={styles.date}>Placed on {order.date}</Text>
      
      {steps.map((step, index) => (
        <View key={step} style={styles.step}>
          <View style={[styles.dot, index <= currentStep && styles.activeDot]}>
            {index <= currentStep && <Icon name="check" size={12} color="#fff" />}
          </View>
          {index < steps.length - 1 && (
            <View style={[styles.line, index < currentStep && styles.activeLine]} />
          )}
          <Text style={[styles.stepText, index <= currentStep && styles.activeText]}>
            {step}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  orderId: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  date: { fontSize: 14, color: '#666', marginTop: 5, marginBottom: 30 },
  step: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, position: 'relative' },
  dot: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#ddd', justifyContent: 'center', alignItems: 'center', zIndex: 1 },
  activeDot: { backgroundColor: '#FF6B6B' },
  line: { position: 'absolute', left: 14, top: 30, width: 2, height: 40, backgroundColor: '#ddd' },
  activeLine: { backgroundColor: '#FF6B6B' },
  stepText: { marginLeft: 15, fontSize: 14, color: '#999', flex: 1 },
  activeText: { color: '#333', fontWeight: 'bold' },
});

export default OrderTrackingScreen;
