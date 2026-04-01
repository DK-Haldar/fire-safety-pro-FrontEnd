import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  View,
  TextInput,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import truecallerService from '../services/truecallerService';
import api from '../services/api';

export default function TruecallerButton({ onSuccess, onError }) {
  const [loading, setLoading] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [requestId, setRequestId] = useState('');
  const [otp, setOtp] = useState('');

  const handleTruecallerLogin = async () => {
    setLoading(true);
    
    // First try Truecaller profile (one-tap)
    const profile = await truecallerService.getProfile();
    
    if (profile.success) {
      // User has Truecaller, get verified instantly
      await handleVerifiedNumber(profile.phoneNumber);
    } else {
      // Fallback to OTP
      Alert.alert(
        'Phone Verification',
        'To verify your number, we will send an OTP',
        [
          { text: 'Cancel', style: 'cancel', onPress: () => setLoading(false) },
          { text: 'Continue', onPress: () => requestOTP() }
        ]
      );
    }
    
    setLoading(false);
  };

  const requestOTP = async () => {
    setLoading(true);
    const result = await truecallerService.requestOTP(phoneNumber);
    
    if (result.success) {
      setRequestId(result.requestId);
      setOtpStep(true);
      Alert.alert('OTP Sent', 'Please check your SMS for the verification code');
    } else {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
      if (onError) onError(result.error);
    }
    setLoading(false);
  };

  const verifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      Alert.alert('Error', 'Please enter 6-digit OTP');
      return;
    }
    
    setLoading(true);
    const result = await truecallerService.verifyOTP(requestId, otp);
    
    if (result.success) {
      await handleVerifiedNumber(result.phoneNumber);
    } else {
      Alert.alert('Verification Failed', 'Invalid OTP. Please try again.');
      if (onError) onError(result.error);
    }
    setLoading(false);
  };

  const handleVerifiedNumber = async (phone) => {
    // Send verified number to your backend
    const response = await api.verifyMobileWithTruecaller(phone);
    
    if (response.success) {
      if (onSuccess) onSuccess(response);
    } else {
      Alert.alert('Error', response.error || 'Verification failed');
      if (onError) onError(response.error);
    }
  };

  if (otpStep) {
    return (
      <View style={styles.otpContainer}>
        <Text style={styles.otpTitle}>Enter OTP</Text>
        <Text style={styles.otpSubtitle}>We've sent a 6-digit OTP to {phoneNumber}</Text>
        
        <TextInput
          style={styles.otpInput}
          placeholder="000000"
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
          textAlign="center"
        />
        
        <TouchableOpacity
          style={styles.verifyButton}
          onPress={verifyOTP}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.verifyButtonText}>Verify OTP</Text>
          )}
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.resendButton}
          onPress={requestOTP}
          disabled={loading}
        >
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            setOtpStep(false);
            setPhoneNumber('');
            setOtp('');
          }}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!otpStep && (
        <>
          <TextInput
            style={styles.phoneInput}
            placeholder="Mobile Number (10 digits)"
            keyboardType="phone-pad"
            maxLength={10}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
          
          <TouchableOpacity
            style={styles.truecallerButton}
            onPress={handleTruecallerLogin}
            disabled={loading || !phoneNumber || phoneNumber.length !== 10}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="logo-google" size={20} color="#fff" />
                <Text style={styles.buttonText}>Verify with Truecaller</Text>
              </>
            )}
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 10,
  },
  phoneInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  truecallerButton: {
    backgroundColor: '#2C3E50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    gap: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  otpContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  otpTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  otpSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  otpInput: {
    width: 200,
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 10,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#667eea',
    padding: 10,
    marginBottom: 20,
  },
  verifyButton: {
    backgroundColor: '#667eea',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    marginBottom: 12,
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resendButton: {
    padding: 10,
  },
  resendText: {
    color: '#667eea',
    fontSize: 14,
  },
  backButton: {
    marginTop: 15,
    padding: 10,
  },
  backText: {
    color: '#999',
    fontSize: 14,
  },
});
