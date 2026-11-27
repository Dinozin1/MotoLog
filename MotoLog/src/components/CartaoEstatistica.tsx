import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { cores, espacos, raio } from '../theme';

type Props = {
  titulo: string;
  valor: string;
  cor?: string;
};

export function CartaoEstatistica({ titulo, valor, cor = cores.primaria }: Props) {
  return (
    <View style={styles.cartao}>
      <Text style={[styles.valor, { color: cor }]}>{valor}</Text>
      <Text style={styles.titulo}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    width: '48%', backgroundColor: cores.cartao, borderRadius: raio,
    padding: espacos.md, marginBottom: espacos.sm,
  },
  valor: { fontSize: 26, fontWeight: '700' },
  titulo: { color: cores.textoSuave, marginTop: espacos.xs },
});
