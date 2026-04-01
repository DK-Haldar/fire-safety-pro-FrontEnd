import { getAuth, signInWithPhoneNumber, PhoneAuthProvider } from 'firebase/auth';
import app from '../config/firebase';

// Get auth instance
const auth = getAuth(app);

class FirebaseAuthService {
  constructor() {
    this.verificationId = null;
  }

  // Send OTP - For React Native, we use a different approach
  async sendOTP(phoneNumber) {
    try {
      // Format phone number for India
      const formattedNumber = phoneNumber.startsWith('+') 
        ? phoneNumber 
        : `+91${phoneNumber}`;
      
      console.log('Sending OTP to:', formattedNumber);
      
      // For React Native, we need to use the native module approach
      // Since we're in Expo, let's use the web method with invisible recaptcha
      
      // This is a workaround: Create a hidden recaptcha container
      const recaptchaContainer = document.getElementById('recaptcha-container');
      if (!recaptchaContainer) {
        // Create a hidden div if it doesn't exist
        const div = document.createElement('div');
        div.id = 'recaptcha-container';
        div.style.display = 'none';
        document.body.appendChild(div);
      }
      
      const provider = new PhoneAuthProvider(auth);
      const verificationId = await provider.verifyPhoneNumber(formattedNumber, 
        document.getElementById('recaptcha-container')
      );
      
      this.verificationId = verificationId;
      return { success: true, verificationId };
    } catch (error) {
      console.error('Send OTP error:', error);
      let errorMessage = 'Failed to send OTP';
      
      if (error.code === 'auth/invalid-phone-number') {
        errorMessage = 'Invalid phone number';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many attempts. Please try again later.';
      } else if (error.code === 'auth/quota-exceeded') {
        errorMessage = 'SMS quota exceeded. Please try again later.';
      }
      return { success: false, error: errorMessage };
    }
  }

  // Verify OTP
  async verifyOTP(code) {
    try {
      if (!this.verificationId) {
        return { success: false, error: 'No verification in progress' };
      }
      
      const credential = PhoneAuthProvider.credential(this.verificationId, code);
      const userCredential = await auth.signInWithCredential(credential);
      
      return { 
        success: true, 
        user: {
          uid: userCredential.user.uid,
          phoneNumber: userCredential.user.phoneNumber
        }
      };
    } catch (error) {
      console.error('Verify OTP error:', error);
      return { success: false, error: 'Invalid OTP' };
    }
  }

  // Clear verification
  clearVerification() {
    this.verificationId = null;
  }
}

export default new FirebaseAuthService();
