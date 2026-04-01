import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { WebView } from 'react-native-webview';

export const CashfreeWebView = ({
  visible,
  paymentSessionId,
  orderId,
  onClose,
  onSuccess,
  onFailure,
}) => {
  const [loading, setLoading] = useState(true);

  const handleMessage = (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'payment_success') {
        onSuccess(orderId);
        onClose();
      } else if (data.type === 'payment_failure') {
        onFailure({ message: data.error });
        onClose();
      }
    } catch (e) {}
  };

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
      <title>Payment</title>
      <style>
        * { margin: 0; padding: 0; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background: #fff; }
        .loader { display: flex; justify-content: center; align-items: center; height: 100vh; }
        .spinner { width: 40px; height: 40px; border: 3px solid #f3f3f3; border-top: 3px solid #667eea; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 16px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .loader-text { text-align: center; color: #666; }
      </style>
      <script src="https://sdk.cashfree.com/js/v3/cashfree.js"></script>
    </head>
    <body>
      <div id="container" class="loader">
        <div><div class="spinner"></div><div class="loader-text">Loading secure payment...</div></div>
      </div>
      <script>
        const paymentSessionId = '${paymentSessionId}';
        async function initPayment() {
          try {
            const cashfree = new Cashfree({ mode: "production" });
            const result = await cashfree.checkout({ paymentSessionId, redirectTarget: "_self" });
            if (result.error) {
              window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'payment_failure', error: result.error.message }));
            } else if (result.paymentDetails) {
              window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'payment_success', data: result.paymentDetails }));
            }
          } catch (error) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'payment_failure', error: error.message }));
          }
        }
        initPayment();
      </script>
    </body>
    </html>
  `;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Secure Payment</Text>
          <View style={{ width: 40 }} />
        </View>
        <WebView
          source={{ html: htmlContent }}
          onMessage={handleMessage}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color="#667eea" />
              <Text style={styles.loaderText}>Loading payment gateway...</Text>
            </View>
          )}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          style={styles.webview}
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  closeButton: { padding: 5, width: 40, alignItems: 'center' },
  closeButtonText: { fontSize: 24, color: '#333' },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loaderText: { marginTop: 12, fontSize: 14, color: '#666' },
  webview: { flex: 1 },
});
