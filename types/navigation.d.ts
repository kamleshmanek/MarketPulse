import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  '(tabs)': NavigatorScreenParams<TabParamList> | undefined;
  'screens/stock-detail': { symbol: string };
  'screens/NewsDetailScreen': { newsItem: any };
};

export type TabParamList = {
  index: undefined;
  watchlist: undefined;
  portfolio: undefined;
  // Add other tab screens here
};

// This allows type checking for navigation props
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
