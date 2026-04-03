import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const FAQ_DATA = [
  {
    id: '1',
    question: 'How do I place an order?',
    answer: 'To place an order, browse products from the Home or Products tab, select your desired item, click "Buy Now", fill in your address details, and complete the payment.',
  },
  {
    id: '2',
    question: 'How can I track my order?',
    answer: 'You can track your order by going to Profile → Orders tab. There you can see all your orders and their current status.',
  },
  {
    id: '3',
    question: 'What payment methods are accepted?',
    answer: 'We accept payments via Credit/Debit Cards, Net Banking, UPI, and various digital wallets through our secure payment gateway Cashfree.',
  },
  {
    id: '4',
    question: 'How long does delivery take?',
    answer: 'Delivery typically takes 3-7 business days depending on your location. You will receive tracking updates via email.',
  },
  {
    id: '5',
    question: 'What is the return policy?',
    answer: 'We offer a 7-day return policy for defective products. Please contact our support team to initiate a return.',
  },
  {
    id: '6',
    question: 'How do I cancel an order?',
    answer: 'Orders can be cancelled within 24 hours of placing the order. Contact our support team for cancellation assistance.',
  },
  {
    id: '7',
    question: 'Is my payment information secure?',
    answer: 'Yes, all payments are processed through Cashfree, a PCI-DSS compliant payment gateway. Your card details are never stored on our servers.',
  },
  {
    id: '8',
    question: 'How do I book a service?',
    answer: 'Go to Services tab, select the service you need, click "Book Now", fill in your details, and complete the payment.',
  },
];

const HelpCenterScreen = ({ navigation }) => {
  const [expandedId, setExpandedId] = React.useState(null);

  const toggleFAQ = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@omenterprises.tech');
  };

  const handleCallSupport = () => {
    Linking.openURL('tel:+913216355872');
  };

  const handleWhatsAppSupport = () => {
    Linking.openURL('https://wa.me/919067273747');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      
      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Contact Support Section */}
        <View style={styles.supportSection}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          <View style={styles.supportGrid}>
            {/* Email Card */}
            <TouchableOpacity style={styles.supportCard} onPress={handleEmailSupport}>
              <View style={styles.supportCardInner}>
                <LinearGradient colors={['#667eea', '#764ba2']} style={styles.supportIconContainer}>
                  <Ionicons name="mail-outline" size={28} color="#fff" />
                </LinearGradient>
                <Text style={styles.supportCardTitle}>Email Support</Text>
                <Text style={styles.supportCardText}>support@omenterprises.tech</Text>
                <View style={styles.supportCardAction}>
                  <Text style={styles.supportCardActionText}>Send Email</Text>
                  <Ionicons name="arrow-forward" size={14} color="#667eea" />
                </View>
              </View>
            </TouchableOpacity>

            {/* Call Card */}
            <TouchableOpacity style={styles.supportCard} onPress={handleCallSupport}>
              <View style={styles.supportCardInner}>
                <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.supportIconContainer}>
                  <Ionicons name="call-outline" size={28} color="#fff" />
                </LinearGradient>
                <Text style={styles.supportCardTitle}>Call Support</Text>
                <Text style={styles.supportCardText}>+91 3216 355872</Text>
                <View style={styles.supportCardAction}>
                  <Text style={styles.supportCardActionText}>Call Now</Text>
                  <Ionicons name="arrow-forward" size={14} color="#FF6B6B" />
                </View>
              </View>
            </TouchableOpacity>

            {/* WhatsApp Card */}
            <TouchableOpacity style={styles.supportCard} onPress={handleWhatsAppSupport}>
              <View style={styles.supportCardInner}>
                <LinearGradient colors={['#25D366', '#128C7E']} style={styles.supportIconContainer}>
                  <Ionicons name="logo-whatsapp" size={28} color="#fff" />
                </LinearGradient>
                <Text style={styles.supportCardTitle}>WhatsApp</Text>
                <Text style={styles.supportCardText}>+91 9067273747</Text>
                <View style={styles.supportCardAction}>
                  <Text style={styles.supportCardActionText}>Chat Now</Text>
                  <Ionicons name="arrow-forward" size={14} color="#25D366" />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {FAQ_DATA.map((faq) => (
            <View key={faq.id} style={styles.faqItem}>
              <TouchableOpacity style={styles.faqQuestion} onPress={() => toggleFAQ(faq.id)}>
                <Text style={styles.faqQuestionText}>{faq.question}</Text>
                <Ionicons 
                  name={expandedId === faq.id ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color="#667eea" 
                />
              </TouchableOpacity>
              {expandedId === faq.id && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </View>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Available 24/7 for emergency support</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
  supportSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  supportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  supportCard: {
    width: (width - 55) / 3,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  supportCardInner: {
    alignItems: 'center',
    padding: 16,
  },
  supportIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  supportCardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  supportCardText: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  supportCardAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  supportCardActionText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#667eea',
  },
  faqSection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingVertical: 12,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestionText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#666',
    marginTop: 10,
    lineHeight: 20,
    paddingRight: 20,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});

export default HelpCenterScreen;
