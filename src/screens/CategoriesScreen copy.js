import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import api from '../services/api';

const { width } = Dimensions.get('window');

export default function CategoriesScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data = await api.getCategories();
    if (data.success) {
      setCategories(data.categories);
    }
    setLoading(false);
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity 
      style={styles.categoryCard}
      onPress={() => navigation.navigate('Products', { categoryId: item.id, categoryName: item.name })}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={['#fff', '#f8f9fa']}
        style={styles.categoryCardInner}
      >
        <LinearGradient
          colors={['#667eea15', '#764ba215']}
          style={styles.categoryIconWrapper}
        >
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.categoryImage} />
          ) : (
            <FontAwesome5 name="fire-extinguisher" size={30} color="#667eea" />
          )}
        </LinearGradient>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryName}>{item.name}</Text>
          <Text style={styles.categoryDesc} numberOfLines={2}>{item.description}</Text>
          <View style={styles.categoryAction}>
            <Text style={styles.categoryActionText}>View Products</Text>
            <Ionicons name="arrow-forward" size={12} color="#667eea" />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#667eea" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      
      {/* Gradient Header with "Categories" text */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Categories</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  list: { 
    padding: 12 
  },
  row: { 
    justifyContent: 'space-between' 
  },
  categoryCard: {
    width: (width - 40) / 2,
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryCardInner: {
    padding: 15,
    alignItems: 'center',
  },
  categoryIconWrapper: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryImage: { 
    width: 50, 
    height: 50, 
    borderRadius: 25 
  },
  categoryInfo: {
    alignItems: 'center',
    width: '100%',
  },
  categoryName: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#333', 
    textAlign: 'center',
    marginBottom: 5,
  },
  categoryDesc: { 
    fontSize: 11, 
    color: '#666', 
    textAlign: 'center', 
    marginBottom: 10,
    lineHeight: 14,
  },
  categoryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f0f2f5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryActionText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#667eea',
  },
});
