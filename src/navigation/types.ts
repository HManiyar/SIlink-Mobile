import type { NavigatorScreenParams } from '@react-navigation/native';

/** The five bottom tabs agreed in the KB (10. Screens and User Flows). */
export type MainTabParamList = {
  Home: undefined;
  Directory: undefined;
  Post: undefined;
  Connections: undefined;
  Profile: undefined;
};

/** Root stack. Onboarding, detail screens and Suspended are added as tickets land. */
export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
};
