import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { cores, espacos, raio } from '../theme';

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario' | 'perigo';
};

export function Botao({ titulo, onPress, variante = 'primario' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.base, variante === 'secundario' && styles.secundario, variante === 'perigo' && styles.perigo]}
    >
      <Text style={[styles.texto, variante === 'secundario' && { color: cores.primaria }]}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { backgroundColor: cores.primaria, padding: espacos.md, borderRadius: raio, alignItems: 'center' },
  secundario: { backgroundColor: 'transparent', borderWidth: 1, borderColor: cores.primaria },
  perigo: { backgroundColor: cores.perigo },
  texto: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
