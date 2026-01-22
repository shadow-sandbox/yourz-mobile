import React from 'react';
import { ActivityIndicator, GestureResponderEvent, Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  title: string;
  // titleStyle?: StyleProp<TextStyle>;
  // style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
  isLoading?: boolean;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
};

export default function Button({ title, children, isLoading, onPress, disabled, ...rest }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress} disabled={disabled ?? isLoading} {...rest}>
      {!isLoading && children}
      {isLoading ? <ActivityIndicator size="small" color="black" /> : <Text style={styles.buttonText}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DCB353',
    padding: 10,
    borderRadius: 5,
    flexDirection: 'row',
    gap: 8,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
  },
});
