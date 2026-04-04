import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Text } from '@shared/components/base';
import { useSearchSuggestions } from '@features/search';
import type { SearchSuggestionHit, SearchSuggestionOption } from '@features/search';
import { useFilterStore } from '@features/filters';
import { colors, spacing } from '@core/theme';
import type { SearchScreenProps } from '@navigation/types';
import { useDebounce } from '@shared/hooks/useDebounce';
import Svg, { Path } from 'react-native-svg';

const CloseIcon: React.FC = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const SearchIcon: React.FC = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
      fill={colors.textTertiary}
    />
  </Svg>
);

const TrendingIcon: React.FC = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path
      d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"
      fill={colors.textTertiary}
    />
  </Svg>
);

const CategoryIcon: React.FC = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path
      d="M10 3H4a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1V4a1 1 0 00-1-1zm10 0h-6a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1V4a1 1 0 00-1-1zM10 13H4a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1zm10 0h-6a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1z"
      fill={colors.textTertiary}
    />
  </Svg>
);

type SuggestionItem =
  | { type: 'header'; key: string; title: string }
  | { type: 'hit'; key: string; data: SearchSuggestionHit }
  | { type: 'suggestion'; key: string; data: SearchSuggestionOption };

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const { i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const insets = useSafeAreaInsets();
  const setSearchText = useFilterStore((s) => s.setSearchText);
  const setCategoryId = useFilterStore((s) => s.setCategoryId);

  const [inputText, setInputText] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const searchInputRef = useRef<TextInput>(null);
  const debouncedText = useDebounce(inputText, 300);

  const { data, isFetching } = useSearchSuggestions(debouncedText, language);

  const listData: SuggestionItem[] = [];

  if (data) {
    // Hits with categories (query + category)
    if (data.hits.length > 0) {
      for (const hit of data.hits) {
        listData.push({ type: 'hit', key: `hit-${hit.id}`, data: hit });
      }
    }

    // Suggestions (completion/fuzzy)
    if (data.suggestions.length > 0) {
      listData.push({ type: 'header', key: 'header-suggestions', title: 'Suggested searches' });
      for (const sug of data.suggestions) {
        listData.push({ type: 'suggestion', key: `sug-${sug.id}`, data: sug });
      }
    }
  }

  const handleHitPress = useCallback(
    (hit: SearchSuggestionHit) => {
      setSearchText(hit.query);
      if (hit.category) {
        setCategoryId(hit.category.externalID);
      }
      navigation.goBack();
      // After going back, navigate to SearchResults from HomeStack
    },
    [setSearchText, setCategoryId, navigation],
  );

  const handleSuggestionPress = useCallback(
    (suggestion: SearchSuggestionOption) => {
      setSearchText(suggestion.text);
      navigation.goBack();
    },
    [setSearchText, navigation],
  );

  const handleSubmit = useCallback(() => {
    const trimmed = inputText.trim();
    if (trimmed) {
      setSearchText(trimmed);
      navigation.goBack();
    }
  }, [inputText, setSearchText, navigation]);

  const handleClear = useCallback(() => {
    setInputText('');
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: SuggestionItem }) => {
      if (item.type === 'header') {
        return (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{item.title}</Text>
          </View>
        );
      }

      if (item.type === 'hit') {
        const hit = item.data;
        const categoryName = hit.category
          ? (language === 'ar' ? hit.category.name_l1 : hit.category.name)
          : '';

        return (
          <TouchableOpacity
            style={styles.resultRow}
            onPress={() => handleHitPress(hit)}
            activeOpacity={0.6}>
            <View style={styles.resultIcon}>
              <SearchIcon />
            </View>
            <View style={styles.resultContent}>
              <Text style={styles.resultQuery} numberOfLines={1}>
                {hit.query}
              </Text>
              {categoryName ? (
                <View style={styles.categoryRow}>
                  <CategoryIcon />
                  <Text style={styles.categoryText} numberOfLines={1}>
                    {categoryName}
                  </Text>
                  <Text style={styles.adCountText}>
                    {hit.adCount.toLocaleString()} ads
                  </Text>
                </View>
              ) : null}
            </View>
          </TouchableOpacity>
        );
      }

      // suggestion
      const sug = item.data;
      return (
        <TouchableOpacity
          style={styles.resultRow}
          onPress={() => handleSuggestionPress(sug)}
          activeOpacity={0.6}>
          <View style={styles.resultIcon}>
            <TrendingIcon />
          </View>
          <Text style={styles.suggestionText} numberOfLines={1}>
            {sug.text}
          </Text>
        </TouchableOpacity>
      );
    },
    [language, handleHitPress, handleSuggestionPress],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
          activeOpacity={0.7}>
          <CloseIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <SearchIcon />
          <TextInput
            ref={searchInputRef}
            style={styles.searchInput}
            placeholder="What are you looking for?"
            placeholderTextColor={colors.textTertiary}
            value={inputText}
            onChangeText={setInputText}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onSubmitEditing={handleSubmit}
            autoFocus
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
          />
        </View>
        {(isInputFocused || inputText.length > 0) && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton} activeOpacity={0.7}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Loading */}
      {isFetching && inputText.trim().length > 0 && (
        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      )}

      {/* Results */}
      <FlatList
        data={listData}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
    marginLeft: spacing.sm,
    paddingVertical: 0,
  },
  clearButton: {
    marginLeft: spacing.md,
  },
  clearText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
  },
  loadingRow: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  sectionHeader: {
    backgroundColor: '#f2f4f5',
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
  },
  sectionHeaderText: {
    fontSize: 14,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  list: {
    paddingBottom: 20,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    gap: 12,
  },
  resultIcon: {
    width: 24,
    alignItems: 'center',
  },
  resultContent: {
    flex: 1,
  },
  resultQuery: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 6,
  },
  categoryText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
  },
  adCountText: {
    fontSize: 12,
    fontFamily: 'Geomanist-Regular',
    color: colors.textTertiary,
  },
  suggestionText: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },
});
