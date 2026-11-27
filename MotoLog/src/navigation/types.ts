export type RootStackParamList = {
  Home: undefined;
  Lista: undefined;
  Detalhe: { passeioId: string };
  Formulario: { passeioId?: string } | undefined;
};
