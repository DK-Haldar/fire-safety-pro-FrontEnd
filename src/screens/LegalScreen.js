import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const LegalScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = React.useState('privacy');

  const renderPrivacyPolicy = () => (
    <ScrollView style={styles.content}>
      <Text style={styles.title}>Privacy Policy</Text>
      <Text style={styles.lastUpdated}>Last Updated: April 2, 2026</Text>

      <Text style={styles.sectionTitle}>1. Information We Collect</Text>
      <Text style={styles.text}>
        We collect information you provide directly to us, such as when you create an account, 
        make a purchase, or contact us for support. This includes your name, email address, 
        phone number, and delivery address.
      </Text>

      <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
      <Text style={styles.text}>
        We use your information to process orders, communicate with you about your orders, 
        provide customer support, and improve our services.
      </Text>

      <Text style={styles.sectionTitle}>3. Payment Information</Text>
      <Text style={styles.text}>
        We do not store your payment information. All payments are processed securely through 
        Cashfree, a PCI-DSS compliant payment gateway.
      </Text>

      <Text style={styles.sectionTitle}>4. Data Security</Text>
      <Text style={styles.text}>
        We implement appropriate technical and organizational measures to protect your personal 
        information against unauthorized access, alteration, disclosure, or destruction.
      </Text>

      <Text style={styles.sectionTitle}>5. Sharing of Information</Text>
      <Text style={styles.text}>
        We do not sell, trade, or rent your personal information to third parties. We may share 
        your information with service providers who assist us in operating our business.
      </Text>

      <Text style={styles.sectionTitle}>6. Your Rights</Text>
      <Text style={styles.text}>
        You have the right to access, correct, or delete your personal information. You can 
        update your profile information within the app or contact us for assistance.
      </Text>

      <Text style={styles.sectionTitle}>7. Contact Us</Text>
      <Text style={styles.text}>
        If you have any questions about this Privacy Policy, please contact us at:
        {'\n'}Email: support@omenterprises.tech
        {'\n'}Phone: +91 3216 355872
      </Text>
    </ScrollView>
  );

  const renderTermsOfService = () => (
    <ScrollView style={styles.content}>
      <Text style={styles.title}>Terms of Service</Text>
      <Text style={styles.lastUpdated}>Effective Date: April 2, 2026</Text>

      <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
      <Text style={styles.text}>
        By using the Fire Safety Pro app, you agree to be bound by these Terms of Service. 
        If you do not agree to these terms, please do not use our services.
      </Text>

      <Text style={styles.sectionTitle}>2. User Accounts</Text>
      <Text style={styles.text}>
        You are responsible for maintaining the confidentiality of your account credentials 
        and for all activities that occur under your account.
      </Text>

      <Text style={styles.sectionTitle}>3. Orders and Payments</Text>
      <Text style={styles.text}>
        All orders are subject to acceptance and availability. Prices are subject to change 
        without notice. Payments are processed securely through Cashfree.
      </Text>

      <Text style={styles.sectionTitle}>4. Shipping and Delivery</Text>
      <Text style={styles.text}>
        Delivery times are estimates and not guaranteed. We are not responsible for delays 
        caused by shipping carriers or customs clearance.
      </Text>

      <Text style={styles.sectionTitle}>5. Returns and Refunds</Text>
      <Text style={styles.text}>
        Please refer to our Return & Refund Policy for detailed information about returns 
        and refunds.
      </Text>

      <Text style={styles.sectionTitle}>6. Prohibited Conduct</Text>
      <Text style={styles.text}>
        You agree not to misuse our services, attempt to gain unauthorized access, or 
        interfere with the proper functioning of the app.
      </Text>

      <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
      <Text style={styles.text}>
        To the maximum extent permitted by law, we shall not be liable for any indirect, 
        incidental, or consequential damages arising from your use of our services.
      </Text>

      <Text style={styles.sectionTitle}>8. Contact Information</Text>
      <Text style={styles.text}>
        For any questions regarding these Terms, please contact us at:
        {'\n'}Email: support@omenterprises.tech
      </Text>
    </ScrollView>
  );

  const renderReturnPolicy = () => (
    <ScrollView style={styles.content}>
      <Text style={styles.title}>Return & Refund Policy</Text>
      <Text style={styles.lastUpdated}>Last Updated: April 2, 2026</Text>

      <Text style={styles.sectionTitle}>1. Return Eligibility</Text>
      <Text style={styles.text}>
        We accept returns within 7 days of delivery for defective or damaged products. 
        Products must be unused and in original packaging.
      </Text>

      <Text style={styles.sectionTitle}>2. Non-Returnable Items</Text>
      <Text style={styles.text}>
        Certain items cannot be returned, including:
        {'\n'}• Custom or personalized products
        {'\n'}• Products damaged due to misuse
        {'\n'}• Items without original packaging
      </Text>

      <Text style={styles.sectionTitle}>3. Refund Process</Text>
      <Text style={styles.text}>
        Once we receive your returned item, we will inspect it and notify you of the approval 
        or rejection of your refund. Approved refunds will be processed to your original 
        payment method within 7-10 business days.
      </Text>

      <Text style={styles.sectionTitle}>4. Shipping Costs</Text>
      <Text style={styles.text}>
        Original shipping costs are non-refundable. You will be responsible for paying the 
        shipping costs for returning your item.
      </Text>

      <Text style={styles.sectionTitle}>5. Service Cancellation</Text>
      <Text style={styles.text}>
        Service bookings can be cancelled up to 24 hours before the scheduled service time 
        for a full refund. Cancellations made after that may be subject to a cancellation fee.
      </Text>

      <Text style={styles.sectionTitle}>6. Contact Us</Text>
      <Text style={styles.text}>
        For return requests or questions, please contact:
        {'\n'}Email: support@omenterprises.tech
        {'\n'}Phone: +91 3216 355872
      </Text>
    </ScrollView>
  );

  const renderSecurityPolicy = () => (
    <ScrollView style={styles.content}>
      <Text style={styles.title}>Security & Privacy</Text>
      <Text style={styles.lastUpdated}>Last Updated: April 2, 2026</Text>

      <Text style={styles.sectionTitle}>1. Data Encryption</Text>
      <Text style={styles.text}>
        All data transmitted between your device and our servers is encrypted using SSL/TLS 
        technology. Your personal information is protected during transit.
      </Text>

      <Text style={styles.sectionTitle}>2. Payment Security</Text>
      <Text style={styles.text}>
        We use Cashfree, a PCI-DSS Level 1 certified payment gateway, to process all 
        transactions. Your card details are never stored on our servers.
      </Text>

      <Text style={styles.sectionTitle}>3. Account Security</Text>
      <Text style={styles.text}>
        We encourage you to use a strong password and enable two-factor authentication 
        when available. Never share your account credentials with others.
      </Text>

      <Text style={styles.sectionTitle}>4. Data Protection</Text>
      <Text style={styles.text}>
        We implement industry-standard security measures to protect against unauthorized 
        access, alteration, disclosure, or destruction of your personal information.
      </Text>

      <Text style={styles.sectionTitle}>5. Security Breach Notification</Text>
      <Text style={styles.text}>
        In the event of a security breach, we will notify affected users promptly and take 
        appropriate remedial actions.
      </Text>

      <Text style={styles.sectionTitle}>6. Reporting Security Issues</Text>
      <Text style={styles.text}>
        If you discover any security vulnerability, please report it immediately to:
        {'\n'}Email: security@omenterprises.tech
      </Text>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      
      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Legal</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'privacy' && styles.activeTab]}
          onPress={() => setActiveTab('privacy')}
        >
          <Text style={[styles.tabText, activeTab === 'privacy' && styles.activeTabText]}>Privacy</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'terms' && styles.activeTab]}
          onPress={() => setActiveTab('terms')}
        >
          <Text style={[styles.tabText, activeTab === 'terms' && styles.activeTabText]}>Terms</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'returns' && styles.activeTab]}
          onPress={() => setActiveTab('returns')}
        >
          <Text style={[styles.tabText, activeTab === 'returns' && styles.activeTabText]}>Returns</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'security' && styles.activeTab]}
          onPress={() => setActiveTab('security')}
        >
          <Text style={[styles.tabText, activeTab === 'security' && styles.activeTabText]}>Security</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {activeTab === 'privacy' && renderPrivacyPolicy()}
      {activeTab === 'terms' && renderTermsOfService()}
      {activeTab === 'returns' && renderReturnPolicy()}
      {activeTab === 'security' && renderSecurityPolicy()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#667eea',
  },
  tabText: {
    fontSize: 14,
    color: '#999',
  },
  activeTabText: {
    color: '#667eea',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#999',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 10,
  },
});

export default LegalScreen;
