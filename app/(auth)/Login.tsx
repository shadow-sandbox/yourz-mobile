import AuthInput from '@/components/AuthInput';
import Button from '@/components/Button';
import { MONTAGE_API } from '@/lib/api';
import { login, loginWithGoogle } from '@/services/auth';
import { useAuthStore } from '@/store/authStore';
import { IMontage, useMontageStore } from '@/store/montageStore';
import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  scopes: ['profile', 'email'],
  offlineAccess: true,
});

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);

  const addMontages = useMontageStore((state) => state.addMontages);
  const authLogin = useAuthStore((state) => state.login);
  const montages = useMontageStore((state) => state.montages);

  const onLoggedIn = (accountData: any) => {
    if (accountData['montages'] && accountData['montages'].length > 0) {
      const newProducts = accountData['montages'].filter((product: any) => !montages.find((p: any) => p.imageUrl === product.imageUrl));
      if (newProducts.length > 0) {
        addMontages(
          newProducts.map((product: IMontage) => ({
            id: product.id,
            name: product.name,
            imageUrl: product.imageUrl,
            template: product.template,
            idVariant: product.idVariant,
            edit: product.edit,
            overlays: product.overlays ?? [],
            quantity: product.quantity ?? 1,
          }))
        );
      }
    }
    authLogin(accountData);
  };

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const accountData = await login({ email, password });
      onLoggedIn(accountData);
      router.push('../(tabs)');
    } catch (error) {
      console.log('Error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const appId = (await AsyncStorage.getItem('APP_UNIQUE_ID')) ?? '';
    setIsGoogleLoading(true);
    try {
      // await GoogleSignin.signOut();
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (!userInfo.data) {
        throw new Error('Google login failed');
      }
      const { idToken, user } = userInfo.data;
      const parseUser = await loginWithGoogle({ idToken, user });
      const userMontages = await MONTAGE_API.getMontagesByUser(parseUser.id as string, appId);
      const result = { id: user.id, montages: userMontages };
      onLoggedIn(result);
      router.push('../(tabs)');
      console.log('✅ Bienvenue ' + user.givenName + ' !');
    } catch (error) {
      console.error('❌ Error: ', error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardAvoidContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Animated.View entering={FadeInUp.duration(600).springify().delay(200)} style={styles.formContainer}>
            <Text style={styles.title}>Bienvenue</Text>
            <Text style={styles.subtitle}>Se connecter à votre compte</Text>
            <View style={styles.form}>
              <AuthInput
                label="Email"
                placeholder="Entrer votre email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                iconLeft={<Feather name="mail" size={20} color="#6B7280" />}
              />
              <AuthInput
                label="Mot de passe"
                placeholder="Entrer votre mot de passe"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                iconLeft={<Feather name="lock" size={20} color="#6B7280" />}
              />
              <View style={styles.optionsContainer}>
                <TouchableOpacity onPress={() => router.push('/(auth)/reset-password')}>
                  <Text style={styles.forgotText}>Mot de passe oublié?</Text>
                </TouchableOpacity>
              </View>
              <Button title="Se connecter" onPress={handleLogin} isLoading={isLoading} />
              <View style={styles.signInContainer}>
                <Text style={styles.signInText}>Vous n'avez pas de compte?</Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                  <Text style={styles.signInLink}>S'inscrire</Text>
                </TouchableOpacity>
              </View>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 64 }}>
                <View style={styles.divider}>
                  <Text style={styles.dividerLine} />
                  <Text numberOfLines={1} style={styles.dividerText}>
                    ou
                  </Text>
                  <Text style={styles.dividerLine} />
                </View>
                <TouchableOpacity style={styles.socialButton} onPress={() => handleGoogleLogin()} disabled={isGoogleLoading}>
                  {isGoogleLoading ? (
                    <ActivityIndicator size="small" color="black" />
                  ) : (
                    <View style={styles.socialButtonContainer}>
                      <Image source={require('@/assets/images/google-logo.png')} style={{ width: 24, height: 24 }} />
                      <Text>Continuer avec Google</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#141414',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  form: {
    width: '100%',
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  forgotText: {
    fontSize: 14,
    color: '#DCB353',
    fontWeight: '500',
  },
  loginButton: {
    marginBottom: 16,
    backgroundColor: 'red',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  signInText: {
    fontSize: 14,
    color: '#4B5563',
  },
  signInLink: {
    fontSize: 14,
    color: '#DCB353',
    fontWeight: '500',
    marginLeft: 4,
  },
  errorContainer: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 14,
  },
  divider: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  dividerLine: {
    width: '20%',
    height: 1,
    backgroundColor: '#5F5F5F',
  },
  dividerText: {
    color: '#5F5F5F',
    textAlign: 'center',
  },
  socialButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  socialButton: {
    width: '100%',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 8,
  },
});
