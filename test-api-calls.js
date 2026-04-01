// Test the API functions
const https = require('https');

console.log('Testing API endpoints...\n');

const API_URL = 'https://api.omenterprises.tech';

async function testAPI() {
  // Test health
  try {
    const health = await fetch(`${API_URL}/health`);
    const healthData = await health.json();
    console.log('✅ Health endpoint:', healthData);
  } catch (err) {
    console.log('❌ Health failed:', err.message);
  }

  // Test banners
  try {
    const banners = await fetch(`${API_URL}/api/banners`);
    const bannersData = await banners.json();
    console.log('\n✅ Banners endpoint:', bannersData.banners?.length || 0, 'banners found');
  } catch (err) {
    console.log('❌ Banners failed:', err.message);
  }

  // Test categories
  try {
    const categories = await fetch(`${API_URL}/api/product-categories`);
    const categoriesData = await categories.json();
    console.log('\n✅ Categories endpoint:', categoriesData.categories?.length || 0, 'categories found');
  } catch (err) {
    console.log('❌ Categories failed:', err.message);
  }

  // Test products
  try {
    const products = await fetch(`${API_URL}/api/products`);
    const productsData = await products.json();
    console.log('\n✅ Products endpoint:', productsData.products?.length || 0, 'products found');
  } catch (err) {
    console.log('❌ Products failed:', err.message);
  }
}

testAPI();
