import React from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { Botao } from '../../../components/Botao';
import { usePasseios } from '../PasseiosContext';
import { cores, espacos } from '../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detalhe'>;

export function DetalheScreen({ route, navigation }: Props) {
  const { passeioId } = route.params;
  const { passeios, eliminar, alternarEstado } = usePasseios();
  const passeio = passeios.find((p) => p.id === passeioId);

  // Depois de eliminar, a volta deixa de existir enquanto o ecrã fecha
  if (!passeio) return null;

  const feita = passeio.estado === 'Feita';

  const confirmarEliminar = () => {
    Alert.alert('Eliminar volta', `Queres eliminar "${passeio.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          eliminar(passeio.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>{passeio.nome}</Text>
      <Text style={[styles.estado, feita && { color: cores.feita }]}>
        {feita ? '✓ Volta feita' : 'Por fazer'}
      </Text>
      <Text style={styles.linha}>Distância: {passeio.distanciaKm} km</Text>
      <Text style={styles.linha}>Nível: {passeio.nivel}</Text>
      <Text style={styles.linha}>Notas: {passeio.notas || 'Sem notas'}</Text>

      <View style={{ gap: espacos.sm, marginTop: espacos.lg }}>
        <Botao
          titulo={feita ? 'Voltar a por fazer' : 'Marcar como feita'}
          onPress={() => alternarEstado(passeio.id)}
        />
        <Botao
          titulo="Editar"
          variante="secundario"
          onPress={() => navigation.navigate('Formulario', { passeioId: passeio.id })}
        />
        <Botao titulo="Eliminar" variante="perigo" onPress={confirmarEliminar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo, padding: espacos.lg },
  nome: { fontSize: 26, fontWeight: '700', color: cores.texto },
  estado: { fontSize: 16, fontWeight: '600', color: cores.textoSuave, marginTop: espacos.xs, marginBottom: espacos.md },
  linha: { fontSize: 16, color: cores.texto, marginBottom: espacos.sm },
});
