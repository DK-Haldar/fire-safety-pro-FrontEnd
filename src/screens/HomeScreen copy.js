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

// Modern Safety Tips Data
const safetyTips = [
  { id: '1', title: 'Check Smoke Alarms', description: 'Test monthly, change batteries yearly', icon: '🔔', gradient: ['#FF6B6B', '#FF8E53'] },
  { id: '2', title: 'Know Your Exits', description: 'Identify two ways out of every room', icon: '🚪', gradient: ['#4ECDC4', '#44A08D'] },
  { id: '3', title: 'Keep Extinguishers', description: 'ABC extinguisher in kitchen & garage', icon: '🧯', gradient: ['#45B7D1', '#96C93D'] },
  { id: '4', title: "Don't Overload", description: 'Avoid overloading electrical outlets', icon: '⚡', gradient: ['#96CEB4', '#FFD89B'] },
  { id: '5', title: 'Stay Low', description: 'Crawl under smoke during fire', icon: '⬇️', gradient: ['#FFB347', '#FF6B6B'] },
  { id: '6', title: 'Stop, Drop, Roll', description: 'If clothes catch fire', icon: '🔄', gradient: ['#A8E6CF', '#D4A5A5'] },
];

const HomeScreen = ({ navigation }) => {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState(null);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  
  const emergencyPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadData();
    checkUser();
    startEmergencyPulse();
  }, []);

  // Auto-slide effect
  useEffect(() => {
    if (banners.length > 1) {
      const interval = setInterval(() => {
        let nextIndex = currentBannerIndex + 1;
        if (nextIndex >= banners.length) {
          nextIndex = 0;
        }
        setCurrentBannerIndex(nextIndex);
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [banners.length, currentBannerIndex]);

  const startEmergencyPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(emergencyPulse, {
          toValue: 1.05,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(emergencyPulse, {
          toValue: 1,
          duration: 800,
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
        'Please login to purchase products',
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
        'Please login to book services',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Login', onPress: () => navigation.navigate('Login') },
          { text: 'Register', onPress: () => navigation.navigate('Register') },
        ]
      );
    }
  };

  const onScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / (width - 40));
    setCurrentBannerIndex(index);
  };

  const renderBanner = ({ item, index }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.95}
        onPress={() => {
          if (item.link) navigation.navigate(item.link);
        }}
        style={styles.bannerCard}
      >
        <Image
          source={{ uri: item.image || 'https://via.placeholder.com/800x400' }}
          style={styles.bannerImage}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.bannerGradient}
        >
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>{item.title || 'Special Offer'}</Text>
            <Text style={styles.bannerSubtitle}>Limited time offer</Text>
          </View>
          <View style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>Shop Now</Text>
            <Ionicons name="arrow-forward" size={14} color="#fff" />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => navigation.navigate('Products', { categoryId: item.id, categoryName: item.name })}
    >
      <LinearGradient
        colors={['#667eea15', '#764ba215']}
        style={styles.categoryIconWrapper}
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
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image || 'https://via.placeholder.com/150' }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.productPrice}>₹{item.price}</Text>
        <TouchableOpacity style={styles.addToCart} onPress={() => handleBuyNow(item)}>
          <Ionicons name="cart-outline" size={16} color="#667eea" />
          <Text style={styles.addToCartText}>Buy</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderService = ({ item }) => (
    <TouchableOpacity
      style={styles.serviceCard}
      onPress={() => handleBookService(item)}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.serviceIconWrapper}
      >
        <FontAwesome5 name="tools" size={24} color="#fff" />
      </LinearGradient>
      <Text style={styles.serviceName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.servicePrice}>₹{item.price}</Text>
      <TouchableOpacity style={styles.bookButton} onPress={() => handleBookService(item)}>
        <Text style={styles.bookButtonText}>Book Now</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderSafetyTip = ({ item }) => (
    <LinearGradient
      colors={item.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.safetyCard}
    >
      <Text style={styles.safetyIcon}>{item.icon}</Text>
      <Text style={styles.safetyTitle}>{item.title}</Text>
      <Text style={styles.safetyDescription}>{item.description}</Text>
    </LinearGradient>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading amazing deals...</Text>
      </View>
    );
  }

  const greeting = new Date().getHours() < 12 ? 'Good Morning' : new Date().getHours() < 17 ? 'Good Afternoon' : 'Good Evening';
  const displayName = user?.name ? user.name.split(' ')[0] : null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#667eea" />}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        {/* Hero Header */}
        <LinearGradient colors={['#667eea', '#764ba2']} style={styles.heroSection}>
          <View style={styles.heroContent}>
            <View>
              <Text style={styles.heroGreeting}>{greeting},</Text>
              <Text style={styles.heroName}>{displayName || 'Welcome!'}</Text>
              {!displayName && <Text style={styles.heroSubtext}>Fire Safety Pro</Text>}
            </View>
            <TouchableOpacity 
              onPress={() => user ? navigation.navigate('Profile') : navigation.navigate('Login')} 
              style={styles.heroAvatar}
            >
              <Text style={styles.avatarText}>{(user?.name?.charAt(0) || 'G').toUpperCase()}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.heroTagline}>Your safety is our priority</Text>
        </LinearGradient>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Auto-Sliding Banner Section - One at a time */}
        {banners && banners.length > 0 && (
          <View style={styles.bannerSection}>
            <FlatList
              ref={flatListRef}
              data={banners}
              renderItem={renderBanner}
              keyExtractor={(item, index) => item.id.toString() + index}
              horizontal
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              snapToInterval={width - 40}
              decelerationRate="fast"
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: false, listener: onScroll }
              )}
              contentContainerStyle={styles.bannerList}
              scrollEventThrottle={16}
              getItemLayout={(data, index) => ({
                length: width - 40,
                offset: (width - 40) * index,
                index,
              })}
            />
            
            {/* Pagination Dots */}
            <View style={styles.paginationContainer}>
              {banners.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    currentBannerIndex === index && styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>
          </View>
        )}

        {/* Categories Section */}
        {categories && categories.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Categories</Text>
                <Text style={styles.sectionSubtitle}>Shop by category</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
                <Text style={styles.viewAll}>View All →</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={categories.slice(0, 8)}
              renderItem={renderCategory}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesList}
            />
          </View>
        )}

        {/* Featured Products */}
        {products && products.length > 0 && (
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
            <FlatList
              data={products.slice(0, 6)}
              renderItem={renderProduct}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productsList}
            />
          </View>
        )}

        {/* Emergency Call Button */}
        <TouchableOpacity onPress={handleEmergencyCall} activeOpacity={0.9}>
          <Animated.View style={[styles.emergencyWrapper, { transform: [{ scale: emergencyPulse }] }]}>
            <LinearGradient
              colors={['#FF6B6B', '#FF8E53']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.emergencyCard}
            >
              <Ionicons name="call" size={28} color="#fff" />
              <View style={styles.emergencyTextContainer}>
                <Text style={styles.emergencyTitle}>Emergency Service</Text>
                <Text style={styles.emergencyNumber}>{EMERGENCY_NUMBER}</Text>
              </View>
              <Ionicons name="arrow-forward" size={24} color="#fff" />
            </LinearGradient>
          </Animated.View>
        </TouchableOpacity>

        {/* Services Section */}
        {services && services.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>🛡️ Our Services</Text>
                <Text style={styles.sectionSubtitle}>Professional safety solutions</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Services')}>
                <Text style={styles.viewAll}>View All →</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={services.slice(0, 4)}
              renderItem={renderService}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.servicesList}
            />
          </View>
        )}

        {/* Safety Tips Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>💡 Safety Tips</Text>
              <Text style={styles.sectionSubtitle}>Essential fire safety knowledge</Text>
            </View>
          </View>
          <FlatList
            data={safetyTips}
            renderItem={renderSafetyTip}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.safetyList}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2024 Fire Safety Pro</Text>
          <Text style={styles.footerSubtext}>Your Safety, Our Priority</Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#667eea',
  },
  heroSection: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroGreeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  heroName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  heroSubtext: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  heroAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#667eea',
  },
  heroTagline: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 12,
  },
  spacer: {
    height: 20,
  },
  bannerSection: {
    marginBottom: 10,
  },
  bannerList: {
    paddingHorizontal: 20,
  },
  bannerCard: {
    width: width - 40,
    borderRadius: 20,
    overflow: 'hidden',
    marginHorizontal: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  bannerImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  bannerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  bannerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  bannerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  bannerButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  paginationDotActive: {
    width: 20,
    backgroundColor: '#667eea',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  viewAll: {
    fontSize: 13,
    color: '#667eea',
    fontWeight: '500',
  },
  categoriesList: {
    paddingRight: 20,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  categoryIconWrapper: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  categoryName: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  productsList: {
    paddingRight: 20,
  },
  productCard: {
    width: 160,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#f0f0f0',
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 8,
  },
  addToCart: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  addToCartText: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '500',
  },
  emergencyWrapper: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  emergencyCard: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  emergencyTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  emergencyTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emergencyNumber: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 2,
  },
  servicesList: {
    paddingRight: 20,
  },
  serviceCard: {
    width: 160,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 15,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 8,
  },
  bookButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  safetyList: {
    paddingRight: 20,
  },
  safetyCard: {
    width: 200,
    borderRadius: 16,
    padding: 15,
    marginRight: 15,
  },
  safetyIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  safetyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  safetyDescription: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 16,
  },
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#999',
  },
  footerSubtext: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 4,
  },
});

export default HomeScreen;
