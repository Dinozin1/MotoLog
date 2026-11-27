import React from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardTypeOptions } from 'react-native';
import { cores, espacos, raio } from '../theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (texto: string) => void;
  erro?: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
};

export function CampoTexto({ label, value, onChangeText, erro, placeholder, keyboardType, multiline }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && { height: 90, textAlignVertical: 'top' }, !!erro && styles.inputErro]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        multiline={multiline}
      />
      {!!erro && <Text style={styles.erro}>{erro}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: espacos.md },
  label: { fontWeight: '600', color: cores.texto, marginBottom: espacos.xs },
  input: {
    backgroundColor: cores.cartao, borderWidth: 1, borderColor: cores.borda,
    borderRadius: raio, padding: espacos.sm + 2, fontSize: 16,
  },
  inputErro: { borderColor: cores.perigo },
  erro: { color: cores.perigo, marginTop: espacos.xs },
});
