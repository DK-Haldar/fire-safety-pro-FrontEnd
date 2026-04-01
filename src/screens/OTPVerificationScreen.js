import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import otpService from '../services/otpService';

export default function OTPVerificationScreen({ route, navigation }) {
  const { phoneNumber, isLogin = false } = route.params || {};
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    if (phoneNumber) {
      sendOTP();
    } else {
      Alert.alert('Error', 'Phone number is missing');
      navigation.goBack();
    }
    return () => {
      setOtp(['', '', '', '', '', '']);
      setTimer(60);
      setCanResend(false);
    };
  }, []);

  useEffect(() => {
    let interval;
    if (timer > 0 && !canResend) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const sendOTP = async () => {
    setLoading(true);
    const result = await otpService.sendOTP(phoneNumber);
    setLoading(false);
    
    if (result.success) {
      setSessionId(result.sessionId);
      console.log('Test OTP:', result.otp);
      Alert.alert('Success', `OTP sent to ${phoneNumber}`);
    } else {
      Alert.alert('Error', result.error || 'Failed to send OTP');
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter 6-digit OTP');
      return;
    }

    setLoading(true);
    const result = await otpService.verifyOTP(sessionId, otpCode);
    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Phone number verified!');
      
      if (isLogin) {
        // For login, go directly to MainApp
        navigation.replace('MainApp');
      } else {
        // For registration, go back to Register screen
        // Pass a flag to indicate verification success
        navigation.replace('Register', { phoneVerified: true });
      }
    } else {
      Alert.alert('Error', result.error || 'Invalid OTP');
    }
  };

  const handleResendOTP = () => {
    setTimer(60);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    sendOTP();
  };

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verify Phone</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="chatbubble-ellipses-outline" size={60} color="#667eea" />
        </View>
        
        <Text style={styles.title}>Enter OTP</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit code to{'\n'}
          <Text style={styles.phoneNumber}>+91 {phoneNumber}</Text>
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => inputRefs.current[index] = ref}
              style={styles.otpInput}
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectionColor="#667eea"
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.verifyButton}
          onPress={handleVerifyOTP}
          disabled={loading}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.verifyGradient}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.verifyText}>Verify OTP</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          {canResend ? (
            <TouchableOpacity onPress={handleResendOTP}>
              <Text style={styles.resendText}>Resend OTP</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.timerText}>Resend in {timer} seconds</Text>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  content: { flex: 1, padding: 20, alignItems: 'center' },
  iconContainer: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 30 },
  phoneNumber: { fontSize: 16, fontWeight: 'bold', color: '#667eea' },
  otpContainer: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginBottom: 30 },
  otpInput: { width: 50, height: 50, borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 12, textAlign: 'center', fontSize: 24, fontWeight: 'bold', backgroundColor: '#fff' },
  verifyButton: { width: '100%', borderRadius: 12, overflow: 'hidden', marginBottom: 20 },
  verifyGradient: { paddingVertical: 14, alignItems: 'center' },
  verifyText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resendContainer: { alignItems: 'center' },
  resendText: { color: '#667eea', fontSize: 14, fontWeight: '500' },
  timerText: { color: '#999', fontSize: 14 },
});
