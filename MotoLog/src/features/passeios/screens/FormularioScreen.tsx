import React, { useEffect, useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { CampoTexto } from '../../../components/CampoTexto';
import { ChipsOpcoes } from '../../../components/ChipsOpcoes';
import { Botao } from '../../../components/Botao';
import { usePasseios } from '../PasseiosContext';
import { ESTADOS, Estado, NIVEIS, Nivel } from '../types';
import { cores, espacos } from '../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Formulario'>;

export function FormularioScreen({ route, navigation }: Props) {
  const passeioId = route.params?.passeioId;
  const { passeios, adicionar, atualizar } = usePasseios();
  const existente = passeios.find((p) => p.id === passeioId);

  const [nome, setNome] = useState(existente?.nome ?? '');
  const [distancia, setDistancia] = useState(existente ? String(existente.distanciaKm) : '');
  const [nivel, setNivel] = useState<Nivel | null>(existente?.nivel ?? null);
  const [estado, setEstado] = useState<Estado>(existente?.estado ?? 'Por fazer');
  const [notas, setNotas] = useState(existente?.notas ?? '');
  const [erros, setErros] = useState<{ nome?: string; distancia?: string; nivel?: string }>({});

  useEffect(() => {
    navigation.setOptions({ title: existente ? 'Editar volta' : 'Nova volta' });
  }, [existente, navigation]);

  const guardar = () => {
    const novosErros: typeof erros = {};
    const km = Number(distancia.replace(',', '.')); // converte o texto em número

    if (nome.trim().length < 3) novosErros.nome = 'O nome deve ter pelo menos 3 caracteres';
    if (distancia.trim() === '' || isNaN(km) || km <= 0) novosErros.distancia = 'Indica uma distância maior que 0';
    if (!nivel) novosErros.nivel = 'Escolhe um nível';

    setErros(novosErros);
    if (Object.keys(novosErros).length > 0 || !nivel) return;

    const dados = { nome: nome.trim(), distanciaKm: km, nivel, estado, notas: notas.trim() };
    if (existente) atualizar({ ...dados, id: existente.id });
    else adicionar(dados);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: espacos.md }}>
      <CampoTexto label="Nome da volta" value={nome} onChangeText={setNome} erro={erros.nome} placeholder="Ex.: Serra de Sintra" />
      <CampoTexto label="Distância (km)" value={distancia} onChangeText={setDistancia} erro={erros.distancia} keyboardType="numeric" placeholder="Ex.: 120" />

      <Text style={styles.label}>Nível</Text>
      <ChipsOpcoes opcoes={NIVEIS} selecionado={nivel} onSelect={(v) => setNivel(v as Nivel)} />
      {!!erros.nivel && <Text style={styles.erro}>{erros.nivel}</Text>}

      <Text style={[styles.label, { marginTop: espacos.md }]}>Estado</Text>
      <ChipsOpcoes opcoes={ESTADOS} selecionado={estado} onSelect={(v) => setEstado(v as Estado)} />

      <CampoTexto label="Notas (opcional)" value={notas} onChangeText={setNotas} multiline />

      <Botao titulo={existente ? 'Guardar alterações' : 'Adicionar volta'} onPress={guardar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  label: { fontWeight: '600', color: cores.texto, marginBottom: espacos.xs },
  erro: { color: cores.perigo, marginTop: espacos.xs },
});
