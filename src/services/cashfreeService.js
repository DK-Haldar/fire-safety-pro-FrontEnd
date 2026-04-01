// Use main domain - API is working here
const API_BASE_URL = 'https://omenterprises.tech/api/payment';

class CashfreeService {
  async createOrder(params) {
    try {
      console.log('📝 Creating order with params:', params);
      
      const response = await fetch(`${API_BASE_URL}/create_order.php`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          order_amount: params.order_amount,
          customer_email: params.customer_email,
          customer_phone: params.customer_phone,
          customer_name: params.customer_name,
          order_note: params.order_note || 'Payment',
        }),
      });
      
      const data = await response.json();
      console.log('✅ Order response:', data);
      return data;
    } catch (error) {
      console.error('❌ Payment error:', error);
      throw error;
    }
  }

  async verifyPayment(orderId) {
    try {
      console.log('🔍 Verifying payment for order:', orderId);
      const response = await fetch(`${API_BASE_URL}/verify.php?order_id=${orderId}`);
      const data = await response.json();
      console.log('✅ Verification response:', data);
      return data;
    } catch (error) {
      console.error('❌ Verification error:', error);
      throw error;
    }
  }
}

export default new CashfreeService();
