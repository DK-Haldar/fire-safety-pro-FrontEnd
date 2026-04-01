import { useState } from 'react';
import cashfreeService from '../services/cashfreeService';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentSessionId, setPaymentSessionId] = useState('');
  const [currentOrderId, setCurrentOrderId] = useState('');

  const initiatePayment = async (paymentData) => {
    setLoading(true);
    try {
      const response = await cashfreeService.createOrder({
        order_amount: paymentData.amount,
        customer_email: paymentData.email,
        customer_phone: paymentData.phone,
        customer_name: paymentData.name,
        order_note: paymentData.orderNote,
      });

      if (response.success && response.payment_session_id) {
        setPaymentSessionId(response.payment_session_id);
        setCurrentOrderId(response.order_id || '');
        setShowPayment(true);
        return { success: true, paymentSessionId: response.payment_session_id };
      } else {
        return { success: false, error: response.message };
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const closePayment = () => {
    setShowPayment(false);
    setPaymentSessionId('');
  };

  return {
    loading,
    showPayment,
    paymentSessionId,
    currentOrderId,
    initiatePayment,
    closePayment,
  };
};
