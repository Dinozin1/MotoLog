import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { Botao } from '../../../components/Botao';
import { CartaoEstatistica } from '../../../components/CartaoEstatistica';
import { usePasseios } from '../PasseiosContext';
import { Passeio } from '../types';
import { cores, espacos, raio } from '../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { passeios } = usePasseios();

  // Tudo calculado a partir da lista (sem estado duplicado)
  const feitas = passeios.filter((p) => p.estado === 'Feita');
  const porFazer = passeios.filter((p) => p.estado === 'Por fazer');
  const kmFeitos = feitas.reduce((soma, p) => soma + p.distanciaKm, 0);
  const kmPorFazer = porFazer.reduce((soma, p) => soma + p.distanciaKm, 0);
  const maisLonga = feitas.reduce<Passeio | null>(
    (max, p) => (!max || p.distanciaKm > max.distanciaKm ? p : max),
    null
  );
  const proxima = porFazer[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: espacos.md }}>
      <Text style={styles.titulo}>🏍️ RideHub</Text>
      <Text style={styles.sub}>O teu hub de voltas de mota</Text>

      <View style={styles.grelha}>
        <CartaoEstatistica titulo="Km feitos" valor={`${kmFeitos} km`} cor={cores.feita} />
        <CartaoEstatistica titulo="Km por fazer" valor={`${kmPorFazer} km`} />
        <CartaoEstatistica titulo="Voltas feitas" valor={String(feitas.length)} cor={cores.feita} />
        <CartaoEstatistica titulo="Voltas por fazer" valor={String(porFazer.length)} />
      </View>

      <View style={styles.bloco}>
        <Text style={styles.blocoTitulo}>Volta mais longa feita</Text>
        <Text style={styles.blocoTexto}>
          {maisLonga ? `${maisLonga.nome} · ${maisLonga.distanciaKm} km` : 'Ainda sem voltas feitas'}
        </Text>
      </View>

      <Pressable
        style={styles.bloco}
        disabled={!proxima}
        onPress={() => proxima && navigation.navigate('Detalhe', { passeioId: proxima.id })}
      >
        <Text style={styles.blocoTitulo}>Próxima volta</Text>
        <Text style={styles.blocoTexto}>
          {proxima ? `${proxima.nome} · ${proxima.distanciaKm} km` : 'Não tens voltas por fazer'}
        </Text>
      </Pressable>

      <View style={{ gap: espacos.sm, marginTop: espacos.md }}>
        <Botao titulo="Ver voltas" onPress={() => navigation.navigate('Lista')} />
        <Botao titulo="Nova volta" variante="secundario" onPress={() => navigation.navigate('Formulario')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  titulo: { fontSize: 30, fontWeight: '700', color: cores.texto },
  sub: { color: cores.textoSuave, marginTop: espacos.xs, marginBottom: espacos.md, fontSize: 16 },
  grelha: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  bloco: { backgroundColor: cores.cartao, borderRadius: raio, padding: espacos.md, marginBottom: espacos.sm },
  blocoTitulo: { color: cores.textoSuave, fontWeight: '600' },
  blocoTexto: { color: cores.texto, fontSize: 17, fontWeight: '600', marginTop: espacos.xs },
});
