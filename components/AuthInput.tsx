import { FontAwesome } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';

type Props = {
  label: string;
  error?: string;
  secureTextEntry?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
} & TextInputProps;

const AuthInput = ({ label, error, secureTextEntry, iconLeft, iconRight, ...props }: Props) => {
  const [isFocused, setIsFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, isFocused && styles.inputFocused, error ? styles.inputError : null]}>
        {iconLeft && <View style={styles.iconLeft}>{iconLeft}</View>}
        <TextInput
          style={[styles.input, iconLeft ? { paddingLeft: 8 } : undefined, iconRight || secureTextEntry ? { paddingRight: 8 } : undefined]}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry && !passwordVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoCapitalize="none"
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity style={styles.iconRight} onPress={togglePasswordVisibility}>
            {passwordVisible ? <FontAwesome name="eye" size={20} color="#6B7280" /> : <FontAwesome name="eye-slash" size={20} color="#6B7280" />}
          </TouchableOpacity>
        )}
        {iconRight && !secureTextEntry && <View style={styles.iconRight}>{iconRight}</View>}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
    color: '#6B7280',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    overflow: 'hidden',
  },
  inputFocused: {
    borderColor: '#3B82F6',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  iconLeft: {
    paddingLeft: 14,
  },
  iconRight: {
    paddingRight: 14,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
});

export default AuthInput;
