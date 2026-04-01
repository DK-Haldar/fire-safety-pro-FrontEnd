import { useState } from 'react';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { makeRedirectUri } from 'expo-auth-session';
import api from '../services/api';

// Use require for Facebook to avoid import issues
const Facebook = require('expo-facebook');

WebBrowser.maybeCompleteAuthSession();

export default function useSocialAuth() {
  const [loading, setLoading] = useState({ google: false, facebook: false });

  // Google Auth Request
  const [googleRequest, googleResponse, googlePromptAsync] = Google.useAuthRequest({
    expoClientId: '1056195797608-5vk3744lqduaj3uaolpjrbdkcp6ie5j3.apps.googleusercontent.com',
    iosClientId: '1056195797608-5vk3744lqduaj3uaolpjrbdkcp6ie5j3.apps.googleusercontent.com',
    androidClientId: '1056195797608-5vk3744lqduaj3uaolpjrbdkcp6ie5j3.apps.googleusercontent.com',
    webClientId: '1056195797608-5vk3744lqduaj3uaolpjrbdkcp6ie5j3.apps.googleusercontent.com',
    redirectUri: makeRedirectUri({
      scheme: 'firesafetypro',
      path: 'auth/google',
      useProxy: true,
    }),
    scopes: ['profile', 'email'],
  });

  const signInWithGoogle = async () => {
    try {
      setLoading({ ...loading, google: true });
      
      const result = await googlePromptAsync();
      console.log('Google result type:', result.type);
      
      if (result.type === 'success') {
        const { access_token } = result.params;
        
        const userInfoResponse = await fetch(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          { headers: { Authorization: `Bearer ${access_token}` } }
        );
        const userInfo = await userInfoResponse.json();
        
        console.log('Google user:', userInfo.email);
        
        const response = await api.socialLogin({
          provider: 'google',
          email: userInfo.email,
          name: userInfo.name,
          socialId: userInfo.sub,
          picture: userInfo.picture,
          accessToken: access_token,
        });
        
        return response;
      }
      return { success: false, error: 'Google login cancelled' };
    } catch (error) {
      console.error('Google login error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading({ ...loading, google: false });
    }
  };

  const signInWithFacebook = async () => {
    try {
      setLoading({ ...loading, facebook: true });
      
      console.log('Facebook module:', Facebook);
      
      // Check if Facebook module is available
      if (!Facebook || !Facebook.initializeAsync) {
        console.error('Facebook module not available');
        return { success: false, error: 'Facebook login not configured' };
      }
      
      // Initialize Facebook SDK
      await Facebook.initializeAsync({
        appId: '980108541109431',
        appName: 'Fire Safety Pro',
        version: 'v17.0',
      });

      const result = await Facebook.logInWithReadPermissionsAsync({
        permissions: ['public_profile', 'email'],
      });

      if (result.type === 'success') {
        const { token } = result;
        
        const userInfoResponse = await fetch(
          `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${token}`
        );
        const userInfo = await userInfoResponse.json();
        
        console.log('Facebook user:', userInfo.email);
        
        const response = await api.socialLogin({
          provider: 'facebook',
          email: userInfo.email,
          name: userInfo.name,
          socialId: userInfo.id,
          picture: userInfo.picture?.data?.url,
          accessToken: token,
        });
        
        return response;
      }
      return { success: false, error: 'Facebook login cancelled' };
    } catch (error) {
      console.error('Facebook login error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading({ ...loading, facebook: false });
    }
  };

  return {
    loading,
    signInWithGoogle,
    signInWithFacebook,
  };
}
