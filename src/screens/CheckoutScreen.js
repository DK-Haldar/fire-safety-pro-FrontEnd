import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePayment } from '../hooks/usePayment';
import { CashfreeWebView } from '../components/CashfreeWebView';
import cashfreeService from '../services/cashfreeService';

const GST_RATE = 0.18; // 18% GST

export default function CheckoutScreen({ route, navigation }) {
  const { item, type } = route.params;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [savedAddress, setSavedAddress] = useState(null);
  
  // Address fields
  const [houseNo, setHouseNo] = useState('');
  const [area, setArea] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [landmark, setLandmark] = useState('');
  
  // Contact info (for logged-in users from profile)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Calculate prices
  const totalInclusive = item.price;
  const basePrice = totalInclusive / (1 + GST_RATE);
  const gstAmount = totalInclusive - basePrice;

  const {
    loading: paymentLoading,
    showPayment,
    paymentSessionId,
    currentOrderId,
    initiatePayment,
    closePayment,
  } = usePayment();

  useEffect(() => {
    loadUserData();
    loadSavedAddress();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsLoggedIn(true);
        setName(parsedUser.name || '');
        setEmail(parsedUser.email || '');
        setPhone(parsedUser.phone || '');
      }
    } catch (error) {
      console.error('Load user error:', error);
    }
  };

  const loadSavedAddress = async () => {
    try {
      const savedAddr = await AsyncStorage.getItem('userAddress');
      if (savedAddr) {
        setSavedAddress(JSON.parse(savedAddr));
      }
    } catch (error) {
      console.error('Load address error:', error);
    }
  };

  const saveAddress = async () => {
    const addressData = {
      houseNo,
      area,
      pinCode,
      city,
      state,
      landmark,
    };
    await AsyncStorage.setItem('userAddress', JSON.stringify(addressData));
    setSavedAddress(addressData);
  };

  const useSavedAddress = () => {
    if (savedAddress) {
      setHouseNo(savedAddress.houseNo);
      setArea(savedAddress.area);
      setPinCode(savedAddress.pinCode);
      setCity(savedAddress.city);
      setState(savedAddress.state);
      setLandmark(savedAddress.landmark);
      setShowAddressForm(false);
    }
  };

  const updateAddress = () => {
    setShowAddressForm(true);
    setHouseNo('');
    setArea('');
    setPinCode('');
    setCity('');
    setState('');
    setLandmark('');
  };

  const validateAddress = () => {
    if (!houseNo.trim()) {
      Alert.alert('Error', 'Please enter House/Flat number');
      return false;
    }
    if (!area.trim()) {
      Alert.alert('Error', 'Please enter Road/Area/Colony');
      return false;
    }
    if (!pinCode.trim() || pinCode.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit PIN code');
      return false;
    }
    if (!city.trim()) {
      Alert.alert('Error', 'Please enter City');
      return false;
    }
    if (!state.trim()) {
      Alert.alert('Error', 'Please enter State');
      return false;
    }
    if (!landmark.trim()) {
      Alert.alert('Error', 'Please enter Landmark');
      return false;
    }
    return true;
  };

  const validateContact = () => {
    if (isLoggedIn) {
      const missingFields = [];
      if (!name || name.trim() === '') missingFields.push('Name');
      if (!email || email.trim() === '') missingFields.push('Email');
      if (!phone || phone.trim() === '') missingFields.push('Phone');
      
      if (missingFields.length > 0) {
        Alert.alert(
          'Incomplete Profile',
          `Your profile is missing: ${missingFields.join(', ')}\n\nPlease update your profile to continue.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Update Profile', onPress: () => navigation.navigate('Profile') }
          ]
        );
        return false;
      }
      
      if (!email.includes('@')) {
        Alert.alert('Error', 'Please update your profile with a valid email address');
        return false;
      }
      
      if (phone.length < 10) {
        Alert.alert('Error', 'Please update your profile with a valid 10-digit phone number');
        return false;
      }
      
      return true;
    }
    
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return false;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email');
      return false;
    }
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return false;
    }
    return true;
  };

  const handleProceedToPay = async () => {
    if (!validateContact()) return;
    
    if (showAddressForm) {
      if (!validateAddress()) return;
      await saveAddress();
    } else if (!savedAddress) {
      setShowAddressForm(true);
      return;
    }

    const result = await initiatePayment({
      amount: totalInclusive,
      email: email,
      phone: phone,
      name: name,
      orderNote: `${type === 'product' ? 'Purchase' : 'Booking'}: ${item.name}`,
    });

    if (!result.success) {
      Alert.alert('Payment Error', result.error || 'Failed to initiate payment');
    }
  };

  const handlePaymentSuccess = async (orderId) => {
    try {
      const verification = await cashfreeService.verifyPayment(orderId);
      if (verification.payment_status === 'SUCCESS') {
        Alert.alert(
          'Payment Successful!',
          `Your ${type === 'product' ? 'product' : 'service'} has been booked successfully.\n\nOrder ID: ${orderId}\nTotal Amount: ₹${totalInclusive.toFixed(2)}`,
          [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
        );
      } else {
        Alert.alert('Success', `Your ${type === 'product' ? 'purchase' : 'booking'} is being processed.`);
        navigation.navigate('Home');
      }
    } catch (error) {
      Alert.alert('Success', `Your ${type === 'product' ? 'purchase' : 'booking'} is complete!`);
      navigation.navigate('Home');
    }
  };

  const handlePaymentFailure = () => {
    Alert.alert('Payment Failed', 'Please try again with a different payment method.');
  };

  // Render saved address card
  const renderSavedAddress = () => (
    <View style={styles.savedAddressCard}>
      <View style={styles.savedAddressHeader}>
        <Ionicons name="location-outline" size={20} color="#667eea" />
        <Text style={styles.savedAddressTitle}>Saved Delivery Address</Text>
      </View>
      <Text style={styles.savedAddressText}>
        {savedAddress.houseNo}, {savedAddress.area}
      </Text>
      <Text style={styles.savedAddressText}>
        {savedAddress.city}, {savedAddress.state} - {savedAddress.pinCode}
      </Text>
      <Text style={styles.savedAddressText}>Landmark: {savedAddress.landmark}</Text>
      <View style={styles.savedAddressActions}>
        <TouchableOpacity style={styles.useAddressButton} onPress={useSavedAddress}>
          <Text style={styles.useAddressButtonText}>Use This Address</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.updateAddressButton} onPress={updateAddress}>
          <Text style={styles.updateAddressButtonText}>Update Address</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={{ width: 40 }} />
        </LinearGradient>

        {/* Item Card */}
        <View style={styles.itemCard}>
          <Image 
            source={{ uri: item.image || 'https://via.placeholder.com/100' }} 
            style={styles.itemImage} 
          />
          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>₹{item.price}</Text>
            {type === 'service' && item.duration && (
              <Text style={styles.itemDuration}>Duration: {item.duration} mins</Text>
            )}
          </View>
        </View>

        {/* Saved Address or Address Form */}
        {!showAddressForm && savedAddress ? (
          renderSavedAddress()
        ) : (
          <View style={styles.form}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>House/Flat No. *</Text>
              <TextInput
                style={styles.input}
                placeholder="House number / Building name"
                value={houseNo}
                onChangeText={setHouseNo}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Road/Area/Colony *</Text>
              <TextInput
                style={styles.input}
                placeholder="Road name / Area / Colony"
                value={area}
                onChangeText={setArea}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>PIN Code *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="6-digit PIN code"
                  value={pinCode}
                  onChangeText={setPinCode}
                  keyboardType="numeric"
                  maxLength={6}
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>City *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="City"
                  value={city}
                  onChangeText={setCity}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>State *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="State"
                  value={state}
                  onChangeText={setState}
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Landmark *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Nearby landmark"
                  value={landmark}
                  onChangeText={setLandmark}
                />
              </View>
            </View>
          </View>
        )}

        {/* Order Summary */}
        <View style={styles.summary}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Product Price</Text>
            <Text style={styles.summaryValue}>₹{totalInclusive.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Base Price (Excl. GST)</Text>
            <Text style={styles.summaryValue}>₹{basePrice.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>GST (18%)</Text>
            <Text style={styles.summaryValue}>₹{gstAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total (Incl. GST)</Text>
            <Text style={styles.totalValue}>₹{totalInclusive.toFixed(2)}</Text>
          </View>
        </View>

        {/* Pay Button */}
        <TouchableOpacity
          style={[styles.payButton, (paymentLoading || loading) && styles.disabledButton]}
          onPress={handleProceedToPay}
          disabled={paymentLoading || loading}
        >
          {paymentLoading || loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.payButtonText}>Pay ₹{totalInclusive.toFixed(2)}</Text>
          )}
        </TouchableOpacity>

        <View style={styles.securityNote}>
          <Text style={styles.securityText}>
            🔒 Secure payment powered by Cashfree
          </Text>
        </View>
      </ScrollView>

      <CashfreeWebView
        visible={showPayment}
        paymentSessionId={paymentSessionId}
        orderId={currentOrderId}
        onClose={closePayment}
        onSuccess={handlePaymentSuccess}
        onFailure={handlePaymentFailure}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  itemDuration: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  savedAddressCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#667eea30',
  },
  savedAddressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  savedAddressTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#667eea',
  },
  savedAddressText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  savedAddressActions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },
  useAddressButton: {
    flex: 1,
    backgroundColor: '#667eea',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  useAddressButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  updateAddressButton: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  updateAddressButtonText: {
    color: '#667eea',
    fontSize: 13,
    fontWeight: '500',
  },
  form: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#fafafa',
  },
  row: {
    flexDirection: 'row',
  },
  summary: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  totalRow: {
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  payButton: {
    backgroundColor: '#667eea',
    marginHorizontal: 15,
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  securityNote: {
    alignItems: 'center',
    marginVertical: 20,
  },
  securityText: {
    fontSize: 12,
    color: '#999',
  },
});
