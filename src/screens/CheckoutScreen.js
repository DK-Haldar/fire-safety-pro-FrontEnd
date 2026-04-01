import React, { useState } from 'react';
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
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { usePayment } from '../hooks/usePayment';
import { CashfreeWebView } from '../components/CashfreeWebView';
import cashfreeService from '../services/cashfreeService';

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal",
  "Delhi","Jammu and Kashmir","Ladakh","Puducherry"
];

export default function CheckoutScreen({ route, navigation }) {
  const { item, user } = route.params;

  // READ ONLY USER DATA
  const name = user?.name || 'User';
  const email = user?.email || '';
  const phone = user?.phone || '';

  // ADDRESS
  const [house, setHouse] = useState('');
  const [street, setStreet] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [stateValue, setStateValue] = useState('');
  const [landmark, setLandmark] = useState('');

  const [stateModal, setStateModal] = useState(false);

  const {
    loading,
    showPayment,
    paymentSessionId,
    currentOrderId,
    initiatePayment,
    closePayment,
  } = usePayment();

  const validate = () => {
    if (!house || !street || !pincode || !city || !stateValue || !landmark)
      return "Please fill all address fields";
    return null;
  };

  const handleProceedToPay = async () => {
    const error = validate();
    if (error) {
      Alert.alert("Error", error);
      return;
    }

    const address = `${house}, ${street}, ${city}, ${stateValue} - ${pincode}, ${landmark}`;

    const res = await initiatePayment({
      amount: item.price,
      email,
      phone,
      name,
      address,
      orderNote: item.name,
    });

    if (!res.success) Alert.alert("Error", res.error);
  };

  const handlePaymentSuccess = async (orderId) => {
    try {
      const verification = await cashfreeService.verifyPayment(orderId);
      if (verification.payment_status === 'SUCCESS') {
        Alert.alert("Success", "Payment Successful", [
          { text: "OK", onPress: () => navigation.navigate('Home') }
        ]);
      }
    } catch {
      navigation.navigate('Home');
    }
  };

  const handlePaymentFailure = () => {
    Alert.alert("Failed", "Payment Failed");
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <LinearGradient colors={['#667eea','#764ba2']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#fff"/>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={{ width: 22 }}/>
        </LinearGradient>

        {/* PRODUCT */}
        <View style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image}/>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
          </View>
        </View>

        {/* CONTACT INFO */}
        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Contact Info</Text>

          <View style={styles.readOnlyBox}>
            <Text style={styles.readOnlyLabel}>Name</Text>
            <Text style={styles.readOnlyValue}>{name}</Text>
          </View>

          <View style={styles.readOnlyBox}>
            <Text style={styles.readOnlyLabel}>Email</Text>
            <Text style={styles.readOnlyValue}>{email}</Text>
          </View>

          <View style={styles.readOnlyBox}>
            <Text style={styles.readOnlyLabel}>Phone</Text>
            <Text style={styles.readOnlyValue}>{phone}</Text>
          </View>
        </View>

        {/* ADDRESS */}
        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Address</Text>

          <Text style={styles.label}>House No. / Building*</Text>
          <TextInput style={styles.input} value={house} onChangeText={setHouse}/>

          <Text style={styles.label}>Street / Area*</Text>
          <TextInput style={styles.input} value={street} onChangeText={setStreet}/>

          <Text style={styles.label}>Pin Code*</Text>
          <TextInput style={styles.input} value={pincode} onChangeText={setPincode} keyboardType="numeric"/>

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>City*</Text>
              <TextInput style={styles.input} value={city} onChangeText={setCity}/>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.label}>State*</Text>
              <TouchableOpacity style={styles.input} onPress={() => setStateModal(true)}>
                <Text>{stateValue || "Select State"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.label}>Landmark*</Text>
          <TextInput style={styles.input} value={landmark} onChangeText={setLandmark}/>
        </View>

        {/* PAY */}
        <TouchableOpacity style={styles.button} onPress={handleProceedToPay}>
          {loading
            ? <ActivityIndicator color="#fff"/>
            : <Text style={styles.btnText}>Pay ₹{item.price}</Text>}
        </TouchableOpacity>

      </ScrollView>

      {/* STATE MODAL */}
      <Modal visible={stateModal} animationType="slide">
        <View style={{ flex:1 }}>
          <Text style={styles.modalTitle}>Select State</Text>
          <ScrollView>
            {STATES.map((s) => (
              <TouchableOpacity key={s} onPress={() => {
                setStateValue(s);
                setStateModal(false);
              }}>
                <Text style={styles.stateItem}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* PAYMENT */}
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
  container:{ flex:1, backgroundColor:'#fff' },

  header:{
    paddingTop:50,
    padding:20,
    flexDirection:'row',
    justifyContent:'space-between'
  },

  headerTitle:{ color:'#fff', fontSize:18, fontWeight:'bold' },

  card:{
    flexDirection:'row',
    margin:15,
    padding:15,
    backgroundColor:'#fff',
    borderRadius:10,
    elevation:3
  },

  image:{ width:70, height:70, borderRadius:10 },

  name:{ fontWeight:'bold' },
  price:{ color:'#667eea', marginTop:5 },

  form:{ paddingHorizontal:15, marginTop:10 },

  sectionTitle:{ fontSize:16, fontWeight:'bold', marginBottom:10 },

  label:{ marginTop:10, color:'#888', fontSize:13 },

  input:{
    borderBottomWidth:1,
    borderColor:'#ccc',
    paddingVertical:8
  },

  row:{ flexDirection:'row', gap:10 },

  button:{
    margin:20,
    padding:15,
    backgroundColor:'#667eea',
    borderRadius:10,
    alignItems:'center'
  },

  btnText:{ color:'#fff', fontWeight:'bold' },

  readOnlyBox:{
    marginBottom:10,
    borderBottomWidth:1,
    borderColor:'#eee',
    paddingBottom:6
  },

  readOnlyLabel:{ fontSize:12, color:'#999' },

  readOnlyValue:{ fontSize:15, fontWeight:'500' },

  modalTitle:{
    fontSize:18,
    padding:20,
    fontWeight:'bold'
  },

  stateItem:{
    padding:15,
    borderBottomWidth:1,
    borderColor:'#eee'
  }
});
