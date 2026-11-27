import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { CartaoPasseio } from '../../../components/CartaoPasseio';
import { ChipsOpcoes } from '../../../components/ChipsOpcoes';
import { Botao } from '../../../components/Botao';
import { usePasseios } from '../PasseiosContext';
import { ESTADOS, NIVEIS } from '../types';
import { cores, espacos } from '../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Lista'>;

const OPCOES_ESTADO = ['Todas', ...ESTADOS];
const OPCOES_NIVEL = ['Todos', ...NIVEIS];

export function ListaScreen({ navigation }: Props) {
  const { passeios } = usePasseios();
  const [filtroEstado, setFiltroEstado] = useState<string>('Todas');
  const [filtroNivel, setFiltroNivel] = useState<string>('Todos');

  // useEffect com dependências: atualiza o título quando o número de voltas muda
  useEffect(() => {
    navigation.setOptions({ title: `Voltas (${passeios.length})` });
  }, [passeios.length, navigation]);

  // Calculado a partir do estado, sem lista duplicada
  const visiveis = passeios.filter(
    (p) =>
      (filtroEstado === 'Todas' || p.estado === filtroEstado) &&
      (filtroNivel === 'Todos' || p.nivel === filtroNivel)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>Estado</Text>
      <ChipsOpcoes opcoes={OPCOES_ESTADO} selecionado={filtroEstado} onSelect={setFiltroEstado} />
      <Text style={styles.rotulo}>Nível</Text>
      <ChipsOpcoes opcoes={OPCOES_NIVEL} selecionado={filtroNivel} onSelect={setFiltroNivel} />

      <FlatList
        style={{ marginTop: espacos.md }}
        data={visiveis}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartaoPasseio passeio={item} onPress={() => navigation.navigate('Detalhe', { passeioId: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma volta encontrada.</Text>}
      />
      <Botao titulo="Nova volta" onPress={() => navigation.navigate('Formulario')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo, padding: espacos.md },
  rotulo: { color: cores.textoSuave, fontWeight: '600', marginTop: espacos.sm, marginBottom: espacos.xs },
  vazio: { textAlign: 'center', color: cores.textoSuave, marginTop: espacos.lg },
});
