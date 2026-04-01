import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';

// Import screens
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import ServiceDetailScreen from './src/screens/ServiceDetailScreen';
import CategoriesScreen from './src/screens/CategoriesScreen';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';

const Stack = createStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Splash"
          screenOptions={{ 
            headerShown: false,
            gestureEnabled: true,
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
          <Stack.Screen name="MainApp" component={BottomTabNavigator} />
          
          {/* Modal Screens with headers */}
          <Stack.Screen 
            name="Checkout" 
            component={CheckoutScreen} 
            options={{ headerShown: true, title: 'Checkout', headerBackTitle: 'Back' }}
          />
          <Stack.Screen 
            name="ProductDetail" 
            component={ProductDetailScreen} 
            options={{ headerShown: true, title: 'Product Details', headerBackTitle: 'Back' }}
          />
          <Stack.Screen 
            name="ServiceDetail" 
            component={ServiceDetailScreen} 
            options={{ headerShown: true, title: 'Service Details', headerBackTitle: 'Back' }}
          />
          <Stack.Screen 
            name="Categories" 
            component={CategoriesScreen} 
            options={{ headerShown: true, title: 'Categories', headerBackTitle: 'Back' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
