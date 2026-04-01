import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert
} from 'react-native';

const SocialLogin = ({ onLogin, onError }) => {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      // Demo mode - works without API keys
      setTimeout(() => {
        const userData = {
          name: 'Google User',
          email: 'google_user@example.com',
          phone: '9876543210',
          provider: 'google',
          id: 'google_' + Date.now()
        };
        onLogin(userData);
        Alert.alert('Demo Mode', 'Logged in with Google (Demo)\n\nFor real Google login, configure API keys in Google Cloud Console');
        setLoading(false);
      }, 500);
    } catch (error) {
      Alert.alert('Error', 'Google login failed');
      setLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    setLoading(true);
    try {
      // Demo mode - works without API keys
      setTimeout(() => {
        const userData = {
          name: 'Facebook User',
          email: 'facebook_user@example.com',
          phone: '9876543210',
          provider: 'facebook',
          id: 'fb_' + Date.now()
        };
        onLogin(userData);
        Alert.alert('Demo Mode', 'Logged in with Facebook (Demo)\n\nFor real Facebook login, configure app in Facebook Developers Console');
        setLoading(false);
      }, 500);
    } catch (error) {
      Alert.alert('Error', 'Facebook login failed');
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.socialButton, styles.googleButton]} 
          onPress={handleGoogleLogin}
          disabled={loading}
        >
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.buttonText}>Continue with Google</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.socialButton, styles.facebookButton]} 
          onPress={handleFacebookLogin}
          disabled={loading}
        >
          <Text style={styles.facebookIcon}>f</Text>
          <Text style={[styles.buttonText, styles.facebookButtonText]}>Continue with Facebook</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.demoNote}>
        ⚠️ Demo Mode: Social login works with demo accounts.
        For production, configure real API keys.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
    width: '100%',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#444',
  },
  dividerText: {
    color: '#888',
    marginHorizontal: 10,
    fontSize: 12,
  },
  buttonContainer: {
    gap: 12,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  googleButton: {
    backgroundColor: '#fff',
  },
  facebookButton: {
    backgroundColor: '#4267B2',
    borderColor: '#4267B2',
  },
  googleIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DB4437',
    marginRight: 10,
  },
  facebookIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 10,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  facebookButtonText: {
    color: '#fff',
  },
  demoNote: {
    textAlign: 'center',
    fontSize: 10,
    color: '#888',
    marginTop: 10,
  },
});

export default SocialLogin;
