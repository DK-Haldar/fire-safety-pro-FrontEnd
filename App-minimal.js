import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  View, Text, TouchableOpacity, ScrollView, StyleSheet, 
  StatusBar, Image, Alert, ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Tab = createBottomTabNavigator();

// Simple Home Screen
function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B6B" />
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>🔥 Fire Safety Solutions</Text>
          <Text style={styles.subtitle}>Protect what matters most</Text>
        </View>
        
        <View style={styles.card}>
          <Icon name="fire-extinguisher" size={50} color="#FF6B6B" />
          <Text style={styles.cardTitle}>Welcome to Fire Safety App</Text>
          <Text style={styles.cardText}>Your one-stop solution for fire safety equipment</Text>
        </View>
        
        <View style={styles.emergencyBanner}>
          <Icon name="warning" size={30} color="#fff" />
          <Text style={styles.emergencyText}>Emergency: 1800-FIRE-SAFE</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Simple Products Screen
function ProductsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B6B" />
      <View style={styles.header}>
        <Text style={styles.title}>Our Products</Text>
        <Text style={styles.subtitle}>Quality fire safety equipment</Text>
      </View>
      <View style={styles.card}>
        <Icon name="shopping-bag" size={50} color="#FF6B6B" />
        <Text style={styles.cardTitle}>Coming Soon!</Text>
        <Text style={styles.cardText}>Full product catalog will be available shortly</Text>
      </View>
    </SafeAreaView>
  );
}

// Simple Services Screen
function ServicesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B6B" />
      <View style={styles.header}>
        <Text style={styles.title}>Our Services</Text>
        <Text style={styles.subtitle}>Professional fire safety solutions</Text>
      </View>
      <View style={styles.card}>
        <Icon name="build" size={50} color="#FF6B6B" />
        <Text style={styles.cardTitle}>Services Available</Text>
        <Text style={styles.cardText}>• Refilling Services</Text>
        <Text style={styles.cardText}>• AMC Contracts</Text>
        <Text style={styles.cardText}>• Inspection & Testing</Text>
      </View>
    </SafeAreaView>
  );
}

// Simple Profile Screen
function ProfileScreen() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch (error) {}
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B6B" />
      <View style={styles.header}>
        <Text style={styles.title}>My Profile</Text>
      </View>
      <View style={styles.card}>
        <Icon name="account-circle" size={80} color="#FF6B6B" />
        <Text style={styles.cardTitle}>{user ? user.name : 'Guest User'}</Text>
        <Text style={styles.cardText}>{user ? user.email : 'Not logged in'}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => Alert.alert('Coming Soon', 'Full profile features coming soon!')}
        >
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = 'home';
            else if (route.name === 'Products') iconName = 'shopping-bag';
            else if (route.name === 'Services') iconName = 'build';
            else if (route.name === 'Profile') iconName = 'person';
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#FF6B6B',
          tabBarInactiveTintColor: 'gray',
          headerShown: false
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Products" component={ProductsScreen} />
        <Tab.Screen name="Services" component={ServicesScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#FF6B6B',
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
  },
  cardText: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
  emergencyBanner: {
    backgroundColor: '#FF6B6B',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  button: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
