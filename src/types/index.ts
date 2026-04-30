export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Perfil: undefined;
};

export type UserContextType = {
  nome: string;
  setNome: (nome: string) => void;
};
