import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

export type HomeStackParamList = {
  Home: undefined;
  SearchResults: { categoryId?: string; searchText?: string } | undefined;
  Filters: undefined;
  Categories: { parentId?: string; title?: string; selectMode?: boolean } | undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  MyAdsTab: undefined;
  SellTab: undefined;
  ChatTab: undefined;
  AccountTab: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  Locations: { parentExternalID?: string; parentName?: string } | undefined;
  Search: undefined;
};

// Screen props helpers
export type HomeScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'Home'>,
  BottomTabScreenProps<MainTabParamList>
>;

export type SearchResultsScreenProps = NativeStackScreenProps<HomeStackParamList, 'SearchResults'>;


export type CategoriesScreenProps = NativeStackScreenProps<HomeStackParamList, 'Categories'>;
export type LocationsScreenProps = NativeStackScreenProps<RootStackParamList, 'Locations'>;
export type SearchScreenProps = NativeStackScreenProps<RootStackParamList, 'Search'>;
export type FiltersScreenProps = NativeStackScreenProps<HomeStackParamList, 'Filters'>;
