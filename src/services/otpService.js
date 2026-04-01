const API_KEY = '4346a6a5-2aea-11f1-bcb0-0200cd936042';
const BASE_URL = 'https://2factor.in/API/V1';

class OTPService {
  // Send OTP via 2Factor
  async sendOTP(phoneNumber) {
    try {
      // Clean phone number (remove any non-digits, take last 10 digits)
      const cleanNumber = phoneNumber.replace(/[^0-9]/g, '').slice(-10);
      
      console.log('Sending OTP to:', cleanNumber);
      
      const response = await fetch(
        `${BASE_URL}/${API_KEY}/SMS/${cleanNumber}/AUTOGEN2`
      );
      
      const data = await response.json();
      console.log('2Factor send response:', data);
      
      if (data.Status === 'Success') {
        return { 
          success: true, 
          sessionId: data.Details,
          message: 'OTP sent successfully'
        };
      } else {
        return { 
          success: false, 
          error: data.Details || 'Failed to send OTP'
        };
      }
    } catch (error) {
      console.error('Send OTP error:', error);
      return { success: false, error: error.message };
    }
  }

  // Verify OTP
  async verifyOTP(sessionId, otp) {
    try {
      const response = await fetch(
        `${BASE_URL}/${API_KEY}/SMS/VERIFY/${sessionId}/${otp}`
      );
      
      const data = await response.json();
      console.log('2Factor verify response:', data);
      
      if (data.Status === 'Success') {
        return { 
          success: true, 
          message: 'OTP verified successfully'
        };
      } else {
        return { 
          success: false, 
          error: data.Details || 'Invalid OTP'
        };
      }
    } catch (error) {
      console.error('Verify OTP error:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new OTPService();
