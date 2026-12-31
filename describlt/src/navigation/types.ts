export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { id: string };
  Editor: { id?: string } | undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Settings: undefined;
};
