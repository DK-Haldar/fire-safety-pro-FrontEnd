import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  RefreshControl,
  ActivityIndicator,
  FlatList,
  Animated,
  Linking,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const { width, height } = Dimensions.get('window');
const EMERGENCY_NUMBER = '+913216355872';

// Safety Tips Data
const safetyTips = [
  { id: '1', title: 'Check Smoke Alarms', description: 'Test alarms monthly, change batteries yearly', icon: '🔔', color: '#FF6B6B' },
  { id: '2', title: 'Know Exits', description: 'Identify two ways out of every room', icon: '🚪', color: '#4ECDC4' },
  { id: '3', title: 'Keep Extinguishers', description: 'Have ABC extinguisher in kitchen & garage', icon: '🧯', color: '#45B7D1' },
  { id: '4', title: 'Don\'t Overload', description: 'Avoid overloading electrical outlets', icon: '⚡', color: '#96CEB4' },
  { id: '5', title: 'Stay Low', description: 'Crawl under smoke during fire', icon: '⬇️', color: '#FFB347' },
  { id: '6', title: 'Stop, Drop, Roll', description: 'If clothes catch fire, stop, drop and roll', icon: '🔄', color: '#A8E6CF' },
];

const HomeScreen = ({ navigation }) => {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const blinkAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadData();
    checkUser();
    startBlinkingAnimation();
  }, []);

  const startBlinkingAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, {
          toValue: 0.7,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const checkUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Check user error:', error);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [bannerResult, categoryResult, productsRes, servicesRes] = await Promise.all([
        api.getBanners(),
        api.getCategories(),
        api.getProducts(),
        api.getServices(),
      ]);

      if (bannerResult?.banners) setBanners(bannerResult.banners);
      if (categoryResult?.categories) setCategories(categoryResult.categories);
      if (productsRes?.products) setProducts(productsRes.products);
      if (servicesRes?.services) setServices(servicesRes.services);
    } catch (error) {
      console.error('Load data error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleEmergencyCall = () => {
    Linking.openURL(`tel:${EMERGENCY_NUMBER}`);
  };

  const handleBuyNow = (product) => {
    if (user) {
      navigation.navigate('Checkout', { item: product, type: 'product' });
    } else {
      Alert.alert(
        'Login Required',
        'Please login or register to purchase products',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Login', onPress: () => navigation.navigate('Login') },
          { text: 'Register', onPress: () => navigation.navigate('Register') },
        ]
      );
    }
  };

  const handleBookService = (service) => {
    if (user) {
      navigation.navigate('Checkout', { item: service, type: 'service' });
    } else {
      Alert.alert(
        'Login Required',
        'Please login or register to book services',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Login', onPress: () => navigation.navigate('Login') },
          { text: 'Register', onPress: () => navigation.navigate('Register') },
        ]
      );
    }
  };

  const renderBanner = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        if (item.link) navigation.navigate(item.link);
      }}
      style={styles.bannerTouchable}
    >
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/800x400' }}
        style={styles.bannerImage}
      />
      {item.title && (
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.bannerTitleContainer}
        >
          <Text style={styles.bannerTitle}>{item.title}</Text>
        </LinearGradient>
      )}
    </TouchableOpacity>
  );

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => navigation.navigate('Products', { categoryId: item.id, categoryName: item.name })}
    >
      <LinearGradient
        colors={['#667eea15', '#764ba215']}
        style={styles.categoryIcon}
      >
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.categoryImage} />
        ) : (
          <FontAwesome5 name="fire-extinguisher" size={28} color="#667eea" />
        )}
      </LinearGradient>
      <Text style={styles.categoryName} numberOfLines={1}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => handleBuyNow(item)}
    >
      <Image source={{ uri: item.image || 'https://via.placeholder.com/150' }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.productPrice}>₹{item.price}</Text>
        <TouchableOpacity style={styles.buyButtonSmall} onPress={() => handleBuyNow(item)}>
          <Ionicons name="cart-outline" size={14} color="#667eea" />
          <Text style={styles.buyButtonTextSmall}>Buy</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderService = ({ item }) => (
    <TouchableOpacity
      style={styles.serviceCard}
      onPress={() => handleBookService(item)}
    >
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.serviceIcon}
      >
        <FontAwesome5 name="tools" size={24} color="#fff" />
      </LinearGradient>
      <Text style={styles.serviceName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.servicePrice}>₹{item.price}</Text>
      <TouchableOpacity style={styles.bookButtonSmall} onPress={() => handleBookService(item)}>
        <Text style={styles.bookButtonTextSmall}>Book</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderSafetyTip = ({ item }) => (
    <View key={item.id} style={[styles.safetyCard, { backgroundColor: `${item.color}20` }]}>
      <View style={styles.safetyIconContainer}>
        <Text style={styles.safetyIcon}>{item.icon}</Text>
      </View>
      <Text style={styles.safetyTitle}>{item.title}</Text>
      <Text style={styles.safetyDescription}>{item.description}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#667eea" />
      </View>
    );
  }

  const greeting = new Date().getHours() < 12 ? 'Good Morning' : new Date().getHours() < 17 ? 'Good Afternoon' : 'Good Evening';
  const displayName = user?.name ? user.name.split(' ')[0] : null;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            {displayName ? (
              <>
                <Text style={styles.welcomeText}>{greeting},</Text>
                <Text style={styles.userName}>{displayName}!</Text>
              </>
            ) : (
              <>
                <Text style={styles.welcomeText}>{greeting}!</Text>
                <Text style={styles.appName}>Fire Safety Pro</Text>
              </>
            )}
          </View>
          <TouchableOpacity 
            onPress={() => user ? navigation.navigate('Profile') : navigation.navigate('Login')} 
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{(user?.name?.charAt(0) || 'G').toUpperCase()}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.tagline}>Your safety is our priority</Text>
      </LinearGradient>

      {/* Banner Slider */}
      {banners && banners.length > 0 ? (
        <View style={styles.bannerContainer}>
          <FlatList
            data={banners}
            renderItem={renderBanner}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
          />
          <View style={styles.pagination}>
            {banners.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  scrollX.interpolate({
                    inputRange: [(i - 1) * width, i * width, (i + 1) * width],
                    outputRange: [0.3, 1, 0.3],
                    extrapolate: 'clamp',
                  }),
                ]}
              />
            ))}
          </View>
        </View>
      ) : (
        <View style={styles.bannerContainer}>
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No banners available</Text>
          </View>
        </View>
      )}

      {/* Categories */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>📦 Categories</Text>
            <Text style={styles.sectionSubtitle}>Shop by category</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>
        {categories && categories.length > 0 ? (
          <FlatList
            data={categories.slice(0, 8)}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No categories available</Text>
          </View>
        )}
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>🔥 Featured Products</Text>
            <Text style={styles.sectionSubtitle}>Top rated safety equipment</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Products')}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>
        {products && products.length > 0 ? (
          <FlatList
            data={products.slice(0, 6)}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
          />
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No products available</Text>
          </View>
        )}
      </View>

      {/* Emergency Call */}
      <TouchableOpacity onPress={handleEmergencyCall} activeOpacity={0.9}>
        <Animated.View style={[styles.emergencyCard, { opacity: blinkAnim }]}>
          <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.emergencyGradient}>
            <Ionicons name="call" size={24} color="#fff" />
            <View style={styles.emergencyTextContainer}>
              <Text style={styles.emergencyTitle}>Emergency Service</Text>
              <Text style={styles.emergencyNumber}>{EMERGENCY_NUMBER}</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>

      {/* Services Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>🛡️ Safety Services</Text>
            <Text style={styles.sectionSubtitle}>Professional fire safety solutions</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Services')}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>
        {services && services.length > 0 ? (
          <FlatList
            data={services.slice(0, 4)}
            renderItem={renderService}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.servicesList}
          />
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No services available</Text>
          </View>
        )}
      </View>

      {/* Safety Tips */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>💡 Safety Tips</Text>
            <Text style={styles.sectionSubtitle}>Essential fire safety knowledge</Text>
          </View>
        </View>
        <View style={styles.safetyGrid}>
          {safetyTips.map((tip) => renderSafetyTip({ item: tip }))}
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 Fire Safety Pro</Text>
        <Text style={styles.footerSubtext}>Your Safety, Our Priority</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingTop: Platform.OS === 'ios' ? 60 : 40, paddingBottom: 30, paddingHorizontal: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  welcomeText: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  userName: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: '#667eea' },
  tagline: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 12 },
  bannerContainer: { marginTop: 20, height: 180 },
  bannerTouchable: { flex: 1, marginHorizontal: 20 },
  bannerImage: { width: width - 40, height: 140, borderRadius: 15, resizeMode: 'cover' },
  bannerTitleContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12, borderBottomLeftRadius: 15, borderBottomRightRadius: 15 },
  bannerTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  pagination: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#667eea', marginHorizontal: 4 },
  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1a1a2e' },
  sectionSubtitle: { fontSize: 12, color: '#666', marginTop: 4 },
  viewAll: { fontSize: 13, color: '#667eea', fontWeight: '500' },
  categoriesList: { paddingRight: 20 },
  categoryCard: { alignItems: 'center', marginRight: 16, width: 80 },
  categoryIcon: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  categoryImage: { width: 50, height: 50, borderRadius: 25 },
  categoryName: { fontSize: 12, color: '#666', textAlign: 'center' },
  productsList: { paddingRight: 20 },
  productCard: { width: 160, backgroundColor: '#fff', borderRadius: 12, marginRight: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  productImage: { width: '100%', height: 120, backgroundColor: '#f0f0f0' },
  productInfo: { padding: 10 },
  productName: { fontSize: 12, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  productPrice: { fontSize: 14, fontWeight: 'bold', color: '#667eea', marginBottom: 6 },
  buyButtonSmall: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#667eea15', paddingVertical: 6, borderRadius: 20, gap: 4 },
  buyButtonTextSmall: { fontSize: 11, color: '#667eea', fontWeight: '500' },
  emergencyCard: { marginHorizontal: 20, marginTop: 20, borderRadius: 12, overflow: 'hidden', elevation: 3 },
  emergencyGradient: { flexDirection: 'row', alignItems: 'center', padding: 14, justifyContent: 'space-between' },
  emergencyTextContainer: { flex: 1, alignItems: 'center' },
  emergencyTitle: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  emergencyNumber: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginTop: 2 },
  servicesList: { paddingRight: 20 },
  serviceCard: { width: 160, backgroundColor: '#fff', borderRadius: 12, marginRight: 15, padding: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  serviceIcon: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  serviceName: { fontSize: 13, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 4 },
  servicePrice: { fontSize: 14, fontWeight: 'bold', color: '#667eea', marginBottom: 6 },
  bookButtonSmall: { backgroundColor: '#667eea', paddingHorizontal: 20, paddingVertical: 5, borderRadius: 20 },
  bookButtonTextSmall: { color: '#fff', fontSize: 11, fontWeight: '500' },
  safetyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  safetyCard: { width: (width - 60) / 2, borderRadius: 12, padding: 12, marginBottom: 15 },
  safetyIconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.05)', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  safetyIcon: { fontSize: 24 },
  safetyTitle: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  safetyDescription: { fontSize: 11, color: '#666', lineHeight: 14 },
  noDataContainer: { padding: 20, alignItems: 'center' },
  noDataText: { color: '#999', fontSize: 14 },
  footer: { paddingVertical: 30, alignItems: 'center', marginTop: 10 },
  footerText: { fontSize: 14, color: '#999' },
  footerSubtext: { fontSize: 12, color: '#ccc', marginTop: 4 },
});

export default HomeScreen;
