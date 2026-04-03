import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Check authentication status
    const checkAuthStatus = async () => {
      try {
        // Wait for splash animation
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const token = await AsyncStorage.getItem('userToken');
        const userData = await AsyncStorage.getItem('userData');
        
        console.log('Splash - Token exists:', !!token);
        console.log('Splash - UserData exists:', !!userData);
        
        if (token && userData) {
          // User is logged in, go directly to MainApp
          navigation.replace('MainApp');
        } else {
          // No user logged in, go to Onboarding
          navigation.replace('Onboarding');
        }
      } catch (error) {
        console.error('Splash error:', error);
        navigation.replace('Onboarding');
      }
    };
    
    checkAuthStatus();
  }, []);

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.logoContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.logoIcon}>🔥</Text>
          </View>
          <Text style={styles.appName}>Fire Safety Pro</Text>
        </View>
        <Text style={styles.tagline}>Your Safety, Our Priority</Text>
        <ActivityIndicator size="large" color="#fff" style={styles.loader} />
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  logoIcon: {
    fontSize: 60,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 10,
  },
  loader: {
    marginTop: 40,
  },
});

export default SplashScreen;
