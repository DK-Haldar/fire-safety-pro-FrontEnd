import Razorpay from 'react-native-razorpay';
import { paymentAPI } from './api';
import { Alert } from 'react-native';

export const processRazorpayPayment = async (amount, orderId, user) => {
  try {
    // Create order on backend
    const orderResponse = await paymentAPI.createRazorpayOrder(amount, orderId);
    const { razorpayOrderId } = orderResponse.data;
    
    // Open Razorpay checkout
    const options = {
      description: 'Fire Safety Pro Order',
      image: 'https://your-logo-url.com/logo.png',
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_your_key_id',
      amount: amount * 100, // in paise
      name: 'Fire Safety Pro',
      order_id: razorpayOrderId,
      prefill: {
        email: user.email,
        contact: user.phone,
        name: user.name,
      },
      theme: { color: '#FF6B6B' },
    };
    
    return new Promise((resolve, reject) => {
      Razorpay.open(options).then(async (data) => {
        // Verify payment on backend
        const verifyData = {
          razorpay_order_id: data.razorpay_order_id,
          razorpay_payment_id: data.razorpay_payment_id,
          razorpay_signature: data.razorpay_signature,
          orderId: orderId,
        };
        
        try {
          await paymentAPI.verifyRazorpayPayment(verifyData);
          resolve({ success: true, paymentId: data.razorpay_payment_id });
        } catch (error) {
          reject({ success: false, error: error.message });
        }
      }).catch((error) => {
        reject({ success: false, error: error.message });
      });
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const processCashfreePayment = async (orderId, amount, user, returnUrl) => {
  try {
    const response = await paymentAPI.createCashfreeOrder({
      orderId,
      amount,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: user.phone,
      returnUrl,
    });
    
    const { paymentLink } = response.data;
    
    // Open payment link in browser
    // You'll need to use Linking.openURL(paymentLink)
    return { success: true, paymentLink };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
