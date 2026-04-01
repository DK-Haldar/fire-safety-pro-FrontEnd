import { Platform } from 'react-native';
import TruecallerSdk from 'react-native-truecaller-sdk';

class TruecallerService {
  constructor() {
    this.isInitialized = false;
  }

  // Initialize Truecaller SDK
  async initialize() {
    try {
      const options = {
        appKey: 'j9f1Oee0df591d470416e9dc6433b37e699aa',
        consentTitle: 'Fire Safety Pro',
        consentMessage: 'We need your phone number to verify your identity',
        consentFooter: 'By continuing, you agree to our Terms and Privacy Policy',
        buttonText: 'Continue with Truecaller',
        consentType: 'PAGE_SHEET',
        sdkOption: 'OTP_VERIFICATION'
      };

      await TruecallerSdk.initialize(options);
      this.isInitialized = true;
      console.log('Truecaller SDK initialized');
      return true;
    } catch (error) {
      console.error('Truecaller init error:', error);
      return false;
    }
  }

  // Get user profile via Truecaller
  async getProfile() {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const profile = await TruecallerSdk.getProfile();
      
      if (profile && profile.phoneNumber) {
        return {
          success: true,
          name: profile.name || '',
          phoneNumber: profile.phoneNumber,
          email: profile.email || '',
          countryCode: profile.countryCode,
          profilePicture: profile.profilePicture
        };
      }
      
      return { success: false, error: 'No profile data' };
    } catch (error) {
      console.error('Truecaller profile error:', error);
      return { success: false, error: error.message };
    }
  }

  // Verify via OTP (fallback for non-Truecaller users)
  async requestOTP(phoneNumber) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }
      
      const result = await TruecallerSdk.requestOTP({
        phoneNumber: phoneNumber,
        consentMessage: 'We will send an OTP to verify your number'
      });
      
      if (result && result.otp) {
        return { success: true, otp: result.otp, requestId: result.requestId };
      }
      return { success: false, error: 'OTP request failed' };
    } catch (error) {
      console.error('OTP request error:', error);
      return { success: false, error: error.message };
    }
  }

  // Verify OTP
  async verifyOTP(requestId, otp) {
    try {
      const result = await TruecallerSdk.verifyOTP({
        requestId: requestId,
        otp: otp
      });
      
      if (result && result.verified) {
        return { success: true, phoneNumber: result.phoneNumber };
      }
      return { success: false, error: 'Invalid OTP' };
    } catch (error) {
      console.error('OTP verification error:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new TruecallerService();
