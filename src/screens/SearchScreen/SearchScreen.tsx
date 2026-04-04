import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  I18nManager,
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

const BackArrow: React.FC = () => (
  <View style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
    <Svg width={11} height={20} viewBox="0 0 11 20" fill="none">
      <Path
        d="M9.5 0L8.2 1.3 0 9.3v1.4l8.2 8L9.5 20H11v-1.4l-1.3-1.3L2.2 10l7.5-7.3L11 1.4V0H9.5z"
        fill={colors.textPrimary}
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </Svg>
  </View>
);

const SearchIcon: React.FC = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
      fill={colors.textTertiary}
    />
  </Svg>
);

/** Renders text with the matching portion bolded */
const HighlightedText: React.FC<{ text: string; highlight: string }> = ({ text, highlight }) => {
  if (!highlight.trim()) {
    return <Text style={styles.itemText}>{text}</Text>;
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) {
    return <Text style={styles.itemText}>{text}</Text>;
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);
  return (
    <Text style={styles.itemText}>
      {before}
      <Text style={styles.itemTextBold}>{match}</Text>
      {after}
    </Text>
  );
};

type SuggestionItem =
  | { type: 'header'; key: string; title: string }
  | { type: 'hit'; key: string; data: SearchSuggestionHit }
  | { type: 'suggestion'; key: string; data: SearchSuggestionOption };

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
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
    const hasResults = data.hits.length > 0 || data.suggestions.length > 0;
    if (hasResults) {
      listData.push({ type: 'header', key: 'header-suggestions', title: t('search.suggestedSearches') });
    }

    // Hits with categories first (query in Category)
    for (const hit of data.hits) {
      listData.push({ type: 'hit', key: `hit-${hit.id}`, data: hit });
    }

    // Then suggestions (completion/fuzzy)
    for (const sug of data.suggestions) {
      listData.push({ type: 'suggestion', key: `sug-${sug.id}`, data: sug });
    }
  }

  const handleHitPress = useCallback(
    (hit: SearchSuggestionHit) => {
      setSearchText(hit.query);
      if (hit.category) {
        setCategoryId(hit.category.externalID);
      }
      navigation.goBack();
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

  const currentQuery = inputText.trim();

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
          ? (language === 'ar' ? hit.category.name : hit.category.name_l1)
          : '';

        return (
          <TouchableOpacity
            style={styles.itemRow}
            onPress={() => handleHitPress(hit)}
            activeOpacity={0.6}>
            <Text style={styles.itemText} numberOfLines={1}>
              <Text style={styles.itemTextBold}>{hit.query}</Text>
              {categoryName ? ` ${t('search.inCategory', { category: categoryName })}` : ''}
            </Text>
          </TouchableOpacity>
        );
      }

      // suggestion
      const sug = item.data;
      return (
        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => handleSuggestionPress(sug)}
          activeOpacity={0.6}>
          <HighlightedText text={sug.text} highlight={currentQuery} />
        </TouchableOpacity>
      );
    },
    [language, handleHitPress, handleSuggestionPress, currentQuery],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
          activeOpacity={0.7}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('search.quickFilters')}</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, isInputFocused && styles.searchBarFocused]}>
          <SearchIcon />
          <TextInput
            ref={searchInputRef}
            style={styles.searchInput}
            placeholder={t('search.searchPlaceholder')}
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
            <Text style={styles.clearText}>{t('common.clear')}</Text>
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
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 44,
  },
  searchBarFocused: {
    borderColor: '#59c0bf',
    borderWidth: 2,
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
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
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
    fontSize: 13,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  list: {
    paddingBottom: 20,
  },
  itemRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  itemText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },
  itemTextBold: {
    fontSize: 15,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
});
