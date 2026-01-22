import AuthInput from '@/components/AuthInput';
import Button from '@/components/Button';
import { USER_API } from '@/lib/api';
import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ResetPassword() {
  const [email, setEmail] = React.useState<string>('');
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const handleResetPassword = async () => {
    setIsLoading(true);
    try {
      await USER_API.resetPassword(email);
    } catch (error) {
      console.error('Error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={styles.title}>Mot de passe oublié</Text>
          <Text style={styles.subtitle}>
            Saisissez votre adresse de messagerie et nous vous enverrons un message pour réinitialiser votre mot de passe.
          </Text>
          <View style={styles.form}>
            <AuthInput
              label="Email"
              placeholder="Entrer votre email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              iconLeft={<AntDesign name="mail" size={20} color="#6B7280" />}
            />
            <Button title="Envoyer le lien de réinitialisation" onPress={handleResetPassword} isLoading={isLoading} />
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#141414',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 16,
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
});
