import AuthInput from '@/components/AuthInput';
import Button from '@/components/Button';
import { signUp } from '@/services/auth';
import { useAuthStore } from '@/store/authStore';
import { AntDesign, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function register() {
  const router = useRouter();
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const authLogin = useAuthStore((state) => state.login);

  const handleRegister = async () => {
    setIsLoading(true);
    try {
      const values = { firstName, lastName, email, password };
      await signUp(values);
      authLogin(values);
      router.push('/(tabs)');
    } catch (error) {
      console.log('Error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={styles.title}>Créer un compte</Text>
          <Text style={styles.subtitle}>Inscrivez-vous pour commencer</Text>
          <View style={styles.form}>
            <AuthInput
              label="Prénom"
              placeholder="Entrer votre prénoms"
              value={firstName}
              onChangeText={setFirstName}
              iconLeft={<AntDesign name="user" size={20} color="#6B7280" />}
            />
            <AuthInput
              label="Nom"
              placeholder="Entrer votre nom"
              value={lastName}
              onChangeText={setLastName}
              iconLeft={<AntDesign name="user" size={20} color="#6B7280" />}
            />
            <AuthInput
              label="Email"
              placeholder="Entrer votre email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              iconLeft={<AntDesign name="mail" size={20} color="#6B7280" />}
            />
            <AuthInput
              label="Mot de passe"
              placeholder="Entrer votre mot de passe"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              iconLeft={<Feather name="lock" size={20} color="#6B7280" />}
            />
            <Button title="S'inscrire" onPress={handleRegister} isLoading={isLoading} />
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Vous avez déjà un compte? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text style={styles.signupLink}>Connectez-vous</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  form: {
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  signupText: {
    fontSize: 14,
    color: '#4B5563',
  },
  signupLink: {
    fontSize: 14,
    color: '#DCB353',
    fontWeight: '500',
    marginLeft: 4,
  },
});
