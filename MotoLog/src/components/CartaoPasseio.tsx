import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { cores, espacos, raio } from '../theme';
import { Passeio, Nivel } from '../features/passeios/types';

type Props = {
  passeio: Passeio;
  onPress: () => void;
};

const corNivel: Record<Nivel, string> = {
  'Fácil': cores.facil,
  'Médio': cores.medio,
  'Difícil': cores.dificil,
};

export function CartaoPasseio({ passeio, onPress }: Props) {
  const feita = passeio.estado === 'Feita';
  return (
    <Pressable onPress={onPress} style={styles.cartao}>
      <View style={{ flex: 1 }}>
        <Text style={styles.nome}>{passeio.nome}</Text>
        <Text style={styles.info}>{passeio.distanciaKm} km</Text>
      </View>
      <View style={{ alignItems: 'flex-end', gap: espacos.xs }}>
        <View style={[styles.etiqueta, { backgroundColor: corNivel[passeio.nivel] }]}>
          <Text style={styles.etiquetaTexto}>{passeio.nivel}</Text>
        </View>
        <Text style={[styles.estado, feita && { color: cores.feita }]}>
          {feita ? '✓ Feita' : 'Por fazer'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: cores.cartao,
    padding: espacos.md, borderRadius: raio, marginBottom: espacos.sm,
  },
  nome: { fontSize: 17, fontWeight: '600', color: cores.texto },
  info: { color: cores.textoSuave, marginTop: espacos.xs },
  etiqueta: { paddingHorizontal: espacos.sm + 2, paddingVertical: espacos.xs, borderRadius: 8 },
  etiquetaTexto: { color: '#fff', fontWeight: '600' },
  estado: { color: cores.textoSuave, fontWeight: '600', fontSize: 13 },
});
