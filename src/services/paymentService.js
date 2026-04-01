import api from './api';

class PaymentService {
  constructor() {
    this.activeGateway = null;
    this.gatewayConfig = null;
  }

  // Initialize and get active payment gateway
  async init() {
    try {
      const response = await api.getActivePaymentGateway();
      if (response.success && response.gateway) {
        this.activeGateway = response.gateway.name;
        this.gatewayConfig = response.gateway;
        console.log('✅ Active payment gateway:', this.activeGateway);
        return true;
      }
      console.log('⚠️ No active payment gateway found');
      return false;
    } catch (error) {
      console.error('Payment init error:', error);
      return false;
    }
  }

  // Create order based on active gateway
  async createOrder(amount, orderDetails) {
    const orderId = `ORD_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    
    const orderData = {
      order_id: orderId,
      amount: amount,
      currency: 'INR',
      gateway: this.activeGateway,
      customer_details: {
        name: orderDetails.customerName,
        email: orderDetails.customerEmail,
        phone: orderDetails.customerPhone,
        address: orderDetails.customerAddress || ''
      }
    };

    try {
      const token = await api.getToken();
      const response = await fetch(`${api.API_BASE_URL}/api/payments/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(orderData)
      });
      return await response.json();
    } catch (error) {
      console.error('Create order error:', error);
      return { success: false, error: error.message };
    }
  }

  // Get payment URL for gateway
  getPaymentUrl(orderId, gatewayConfig) {
    switch (this.activeGateway) {
      case 'razorpay':
        return `https://checkout.razorpay.com/v1/checkout.js?order_id=${orderId}`;
      case 'cashfree':
        return `https://test.cashfree.com/billpay/checkout/post/submit?order_id=${orderId}`;
      case 'phonepe':
        return `https://mercury-uat.phonepe.com/transaction/init?orderId=${orderId}`;
      default:
        return null;
    }
  }

  // Verify payment status
  async verifyPayment(orderId) {
    try {
      const response = await fetch(`${api.API_BASE_URL}/api/payments/verify/${orderId}`);
      return await response.json();
    } catch (error) {
      console.error('Verify payment error:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new PaymentService();
