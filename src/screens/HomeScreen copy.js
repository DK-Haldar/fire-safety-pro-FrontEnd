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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import ServiceGridCard from '../components/ServiceGridCard';

const { width } = Dimensions.get('window');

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
    // Direct test with fetch
    const testFetch = async () => {
      try {
        console.log('🔍 TEST: Direct fetch to https://omenterprises.tech/api/products.php');
        const response = await fetch('https://omenterprises.tech/api/products.php');
        const text = await response.text();
        console.log('📡 RESPONSE TYPE:', typeof text);
        console.log('📡 FIRST 100 CHARS:', text.substring(0, 100));
        if (text.startsWith('{')) {
          console.log('✅ GOOD: Response is JSON!');
          const data = JSON.parse(text);
          console.log('📦 Products count:', data.products?.length);
        } else {
          console.log('❌ BAD: Response is HTML, not JSON');
        }
      } catch (error) {
        console.error('Test fetch error:', error);
      }
    };
    testFetch();
    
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
    const currentUser = await api.getCurrentUser();
    setUser(currentUser);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      console.log('📡 Fetching products...');
      const productsRes = await api.getProducts();
      console.log('📦 Products result:', productsRes);
      
      console.log('📡 Fetching services...');
      const servicesRes = await api.getServices();
      console.log('🔧 Services result:', servicesRes);
      
      console.log('📡 Fetching categories...');
      const categoryResult = await api.getCategories();
      console.log('📁 Categories result:', categoryResult);
      
      console.log('📡 Fetching banners...');
      const bannerResult = await api.getBanners();
      console.log('🎨 Banners result:', bannerResult);

      if (bannerResult?.banners) setBanners(bannerResult.banners);
      if (categoryResult?.categories) setCategories(categoryResult.categories);
      if (productsRes?.products) setProducts(productsRes.products);
      if (servicesRes?.services) setServices(servicesRes.services);
    } catch (error) {
      console.error('❌ Load data error:', error);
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
        <View style={styles.bannerTitleContainer}>
          <Text style={styles.bannerTitle}>{item.title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => navigation.navigate('Products', { categoryId: item.id, categoryName: item.name })}
    >
      <View style={[styles.categoryIcon, { backgroundColor: '#667eea20' }]}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.categoryImage} />
        ) : (
          <Text style={styles.categoryIconText}>🔥</Text>
        )}
      </View>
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
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productPrice}>₹{item.price}</Text>
      </View>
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
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.appName}>Fire Safety Pro</Text>
          </View>
          {user && (
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{(user.name || 'U').charAt(0).toUpperCase()}</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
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
            data={products.slice(0, 4)}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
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
          <LinearGradient colors={['#667eea', '#764ba2']} style={styles.emergencyGradient}>
            <Ionicons name="call" size={24} color="#fff" />
            <View style={styles.emergencyTextContainer}>
              <Text style={styles.emergencyTitle}>Emergency Service</Text>
              <Text style={styles.emergencyNumber}>{EMERGENCY_NUMBER}</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>

      {/* Safety Services - Grid Layout */}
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
          <View style={styles.servicesGrid}>
            {services.slice(0, 4).map(service => (
              <ServiceGridCard 
                key={service.id} 
                service={service} 
                onPress={() => handleBookService(service)}
              />
            ))}
          </View>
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
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingTop: 50, paddingBottom: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20 },
  welcomeText: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 5 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: '#667eea' },
  bannerContainer: { marginTop: 20, height: 160 },
  bannerTouchable: { flex: 1 },
  bannerImage: { width: width - 40, height: 140, borderRadius: 15, marginHorizontal: 20, resizeMode: 'cover' },
  bannerTitleContainer: { position: 'absolute', bottom: 20, left: 40, right: 40, backgroundColor: 'rgba(0,0,0,0.6)', padding: 10, borderRadius: 10 },
  bannerTitle: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  sectionSubtitle: { fontSize: 12, color: '#999', marginTop: 2 },
  viewAll: { fontSize: 13, color: '#667eea', fontWeight: '500' },
  categoriesList: { paddingRight: 20 },
  categoryCard: { alignItems: 'center', marginRight: 20, width: 80 },
  categoryIcon: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  categoryIconText: { fontSize: 28 },
  categoryImage: { width: 60, height: 60, borderRadius: 30 },
  categoryName: { fontSize: 12, color: '#666', textAlign: 'center' },
  horizontalList: { paddingRight: 20 },
  productCard: { width: 140, backgroundColor: '#fff', borderRadius: 12, marginRight: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  productImage: { width: '100%', height: 100, backgroundColor: '#f0f0f0' },
  productInfo: { padding: 10 },
  productName: { fontSize: 12, fontWeight: 'bold', color: '#333' },
  productPrice: { fontSize: 14, fontWeight: 'bold', color: '#667eea', marginTop: 4 },
  emergencyCard: { marginHorizontal: 20, marginTop: 20, borderRadius: 12, overflow: 'hidden', elevation: 3 },
  emergencyGradient: { flexDirection: 'row', alignItems: 'center', padding: 12, justifyContent: 'space-between' },
  emergencyTextContainer: { flex: 1, alignItems: 'center' },
  emergencyTitle: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  emergencyNumber: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginTop: 2 },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  safetyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  safetyCard: { width: (width - 60) / 2, borderRadius: 12, padding: 12, marginBottom: 15 },
  safetyIconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.05)', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  safetyIcon: { fontSize: 24 },
  safetyTitle: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  safetyDescription: { fontSize: 11, color: '#666', lineHeight: 14 },
  noDataContainer: { padding: 20, alignItems: 'center' },
  noDataText: { color: '#999', fontSize: 14 },
});

export default HomeScreen;
