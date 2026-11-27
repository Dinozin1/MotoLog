import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { cores, espacos } from '../theme';

type Props = {
  opcoes: readonly string[];
  selecionado: string | null;
  onSelect: (opcao: string) => void;
};

export function ChipsOpcoes({ opcoes, selecionado, onSelect }: Props) {
  return (
    <View style={styles.linha}>
      {opcoes.map((op) => {
        const ativo = op === selecionado;
        return (
          <Pressable key={op} onPress={() => onSelect(op)} style={[styles.chip, ativo && styles.chipAtivo]}>
            <Text style={[styles.texto, ativo && { color: '#fff' }]}>{op}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: espacos.sm },
  chip: {
    paddingVertical: espacos.sm, paddingHorizontal: espacos.md,
    borderRadius: 20, borderWidth: 1, borderColor: cores.borda, backgroundColor: cores.cartao,
  },
  chipAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  texto: { color: cores.texto, fontWeight: '500' },
});
