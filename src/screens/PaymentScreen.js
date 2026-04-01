import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  TextInput,
  Modal
} from 'react-native';
import MockWebView from "../components/MockWebView";
import { Ionicons } from '@expo/vector-icons';
import paymentService from '../services/paymentService';
import api from '../services/api';

export default function PaymentScreen({ route, navigation }) {
  const { amount, orderDetails } = route.params;
  const [loading, setLoading] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState('');
  const [activeGateway, setActiveGateway] = useState(null);
  const [gatewayInitialized, setGatewayInitialized] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  useEffect(() => {
    initializePayment();
  }, []);

  const initializePayment = async () => {
    setLoading(true);
    const initialized = await paymentService.init();
    if (initialized) {
      setActiveGateway(paymentService.activeGateway);
    } else {
      Alert.alert(
        'Payment Not Available',
        'No payment gateway is currently configured. Please contact support.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
    setLoading(false);
    setGatewayInitialized(true);
  };

  const handleProceedToPay = async () => {
    setLoading(true);
    
    const result = await paymentService.createOrder(amount, {
      customerName: orderDetails.name,
      customerEmail: orderDetails.email,
      customerPhone: orderDetails.phone,
      customerAddress: orderDetails.address
    });
    
    setLoading(false);
    
    if (result.success) {
      // Open payment gateway webview
      setPaymentUrl(result.payment_url || getGatewayUrl(result));
      setShowWebView(true);
    } else {
      Alert.alert('Payment Error', result.error || 'Failed to initiate payment');
    }
  };

  const getGatewayUrl = (result) => {
    // Return appropriate payment URL based on gateway
    switch (activeGateway) {
      case 'razorpay':
        return `https://checkout.razorpay.com/v1/checkout.js?order_id=${result.order_id}`;
      case 'cashfree':
        return `https://test.cashfree.com/billpay/checkout/post/submit?order_id=${result.order_id}`;
      case 'phonepe':
        return `https://mercury-uat.phonepe.com/transaction/init?merchantId=${result.merchant_id}&orderId=${result.order_id}`;
      default:
        return null;
    }
  };

  const handleWebViewNavigationStateChange = (navState) => {
    // Check if payment is completed
    if (navState.url.includes('payment-success') || navState.url.includes('success')) {
      setShowWebView(false);
      Alert.alert(
        'Payment Successful',
        'Your payment has been processed successfully!',
        [{ text: 'OK', onPress: () => navigation.replace('OrderConfirmation') }]
      );
    } else if (navState.url.includes('payment-failed') || navState.url.includes('failure')) {
      setShowWebView(false);
      Alert.alert(
        'Payment Failed',
        'Your payment could not be processed. Please try again.',
        [{ text: 'OK', onPress: () => setShowWebView(false) }]
      );
    }
  };

  if (!gatewayInitialized || loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Initializing payment gateway...</Text>
      </View>
    );
  }

  if (showWebView && paymentUrl) {
    return (
      <WebView
        source={{ uri: paymentUrl }}
        onNavigationStateChange={handleWebViewNavigationStateChange}
        startInLoadingState={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Payment Details</Text>
        <Text style={styles.subtitle}>Complete your payment securely</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Total Amount</Text>
          <Text style={styles.amount}>₹{amount}</Text>
        </View>
        <View style={styles.divider} />
        
        <Text style={styles.sectionTitle}>Customer Details</Text>
        <Text style={styles.detailText}>Name: {orderDetails.name}</Text>
        <Text style={styles.detailText}>Email: {orderDetails.email}</Text>
        <Text style={styles.detailText}>Phone: {orderDetails.phone}</Text>
        {orderDetails.address && (
          <Text style={styles.detailText}>Address: {orderDetails.address}</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.gatewayInfo}>
          <Ionicons name="card-outline" size={24} color="#667eea" />
          <Text style={styles.gatewayText}>
            Pay with {activeGateway?.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.secureText}>
          🔒 Secure payment powered by {activeGateway?.toUpperCase()}
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.payButton} 
        onPress={handleProceedToPay}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.payButtonText}>Pay ₹{amount}</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, color: '#666' },
  header: { padding: 20, backgroundColor: '#fff', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  card: { backgroundColor: '#fff', margin: 10, padding: 15, borderRadius: 10, elevation: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5 },
  label: { fontSize: 14, color: '#666' },
  amount: { fontSize: 24, fontWeight: 'bold', color: '#667eea' },
  divider: { height: 1, backgroundColor: '#e0e0e0', marginVertical: 15 },
  detailText: { fontSize: 14, color: '#333', marginBottom: 5 },
  gatewayInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  gatewayText: { fontSize: 16, fontWeight: '600', color: '#333', marginLeft: 10 },
  secureText: { fontSize: 12, color: '#4caf50', marginTop: 10, textAlign: 'center' },
  payButton: { backgroundColor: '#667eea', margin: 20, padding: 15, borderRadius: 10, alignItems: 'center' },
  payButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
