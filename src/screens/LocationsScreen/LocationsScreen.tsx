import React, { useState, useCallback, useMemo, useRef } from 'react';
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
import { useQuery } from '@tanstack/react-query';
import { Text } from '@shared/components/base';
import { useLocations, useSubLocations, searchLocations } from '@features/locations';
import { useFilterStore } from '@features/filters';
import { colors, spacing } from '@core/theme';
import type { Location } from '@core/types';
import type { LocationsScreenProps } from '@navigation/types';
import Svg, { Path, Circle } from 'react-native-svg';

const ChevronRight: React.FC = () => (
  <View style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill={colors.textTertiary} />
    </Svg>
  </View>
);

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

const CurrentLocationIcon: React.FC = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={8} stroke="#E5533D" strokeWidth={2} fill="none" />
    <Circle cx={12} cy={12} r={3} fill="#E5533D" />
    <Path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#E5533D" strokeWidth={2} />
  </Svg>
);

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

export const LocationsScreen: React.FC<LocationsScreenProps> = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const insets = useSafeAreaInsets();
  const setLocationId = useFilterStore((s) => s.setLocationId);
  const [searchText, setSearchText] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const searchInputRef = useRef<TextInput>(null);

  // In-place navigation state
  const [currentParentID, setCurrentParentID] = useState<string | undefined>(
    route.params?.parentExternalID,
  );
  const [currentParentName, setCurrentParentName] = useState<string | undefined>(
    route.params?.parentName,
  );
  const [popularChildren, setPopularChildren] = useState<Location[]>([]);
  const [navHistory, setNavHistory] = useState<
    Array<{ parentID?: string; parentName?: string; popularChildren?: Location[] }>
  >([]);

  const isSubLevel = !!currentParentID;

  // Fetch top-level regions
  const { data: regions = [], isLoading: regionsLoading } = useLocations(language);

  // Fetch sub-locations if drilling into a region
  const { data: subLocations = [], isLoading: subLoading } = useSubLocations(
    currentParentID ?? null,
    language,
  );

  // Search locations
  const { data: searchResults = [], isFetching: searchLoading } = useQuery<Location[]>({
    queryKey: ['searchLocations', searchText, language],
    queryFn: () => searchLocations(searchText, language),
    enabled: searchText.trim().length >= 2,
    staleTime: 60 * 1000,
  });

  const isSearching = searchText.trim().length >= 2;
  const isLoading = isSearching ? searchLoading : isSubLevel ? subLoading : regionsLoading;

  const displayLocations = useMemo(() => {
    if (isSearching) return searchResults;
    if (isSubLevel) return subLocations;
    return regions;
  }, [isSearching, searchResults, isSubLevel, subLocations, regions]);

  const handleLocationSelect = useCallback(
    (location: Location) => {
      const locName = language === 'ar' ? location.name : location.name_l1;
      setLocationId(location.externalID, locName);
      navigation.goBack();
    },
    [setLocationId, navigation, language],
  );

  const handleRegionDrillDown = useCallback(
    (location: Location) => {
      const locName = language === 'ar' ? location.name : location.name_l1;
      setNavHistory((prev) => [
        ...prev,
        { parentID: currentParentID, parentName: currentParentName, popularChildren },
      ]);
      setCurrentParentID(location.externalID);
      setCurrentParentName(locName);
      setPopularChildren(location.children ?? []);
    },
    [language, currentParentID, currentParentName, popularChildren],
  );

  const handleBack = useCallback(() => {
    if (navHistory.length > 0) {
      const prev = navHistory[navHistory.length - 1];
      setNavHistory((h) => h.slice(0, -1));
      setCurrentParentID(prev.parentID);
      setCurrentParentName(prev.parentName);
      setPopularChildren(prev.popularChildren ?? []);
    } else if (isSubLevel) {
      setCurrentParentID(undefined);
      setCurrentParentName(undefined);
      setPopularChildren([]);
    } else {
      navigation.goBack();
    }
  }, [navHistory, isSubLevel, navigation]);

  const handlePress = useCallback(
    (location: Location) => {
      if (location.hasChildren && !isSearching) {
        handleRegionDrillDown(location);
      } else {
        handleLocationSelect(location);
      }
    },
    [handleRegionDrillDown, handleLocationSelect, isSearching],
  );

  const handleSeeAllLebanon = useCallback(() => {
    setLocationId('0-1', t('locations.lebanon'));
    navigation.goBack();
  }, [setLocationId, navigation, t]);

  const handleSeeAllInParent = useCallback(() => {
    if (currentParentID && currentParentName) {
      setLocationId(currentParentID, currentParentName);
      navigation.goBack();
    }
  }, [setLocationId, navigation, currentParentID, currentParentName]);

  const handleClear = useCallback(() => {
    setSearchText('');
  }, []);

  const getLocationLabel = useCallback(
    (location: Location) => {
      const name = language === 'ar' ? location.name : location.name_l1;
      if (isSearching && location.hierarchy?.length > 0) {
        const parentHierarchy = location.hierarchy[location.hierarchy.length - 1];
        return `${name}, ${parentHierarchy?.name ?? t('locations.lebanon')}`;
      }
      if (!isSubLevel) {
        return `${name}, ${t('locations.lebanon')}`;
      }
      return name;
    },
    [language, isSearching, isSubLevel, t],
  );

  const renderItem = useCallback(
    ({ item }: { item: Location }) => {
      const label = getLocationLabel(item);
      const showChevron = item.hasChildren && !isSearching;

      return (
        <TouchableOpacity
          style={styles.regionRow}
          onPress={() => handlePress(item)}
          activeOpacity={0.6}>
          <Text style={styles.regionName} numberOfLines={1}>
            {label}
          </Text>
          {showChevron && (
            <View style={styles.chevron}>
              <ChevronRight />
            </View>
          )}
        </TouchableOpacity>
      );
    },
    [getLocationLabel, handlePress, isSearching],
  );

  const ListHeader = useMemo(() => {
    if (isSearching) return null;

    if (isSubLevel) {
      const parentLabel = currentParentName ?? '';
      return (
        <View>
          {/* See Ads in All [Parent] */}
          <TouchableOpacity
            style={styles.actionRow}
            onPress={handleSeeAllInParent}
            activeOpacity={0.6}>
            <Text style={styles.seeAllText}>
              {t('locations.seeAdsInAll', { location: parentLabel })}
            </Text>
          </TouchableOpacity>

          {/* Popular section */}
          {popularChildren.length > 0 && (
            <>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionHeaderText}>
                  {t('locations.popularIn', { location: parentLabel }).toUpperCase()}
                </Text>
              </View>
              {popularChildren.map((child) => {
                const childName = language === 'ar' ? child.name : child.name_l1;
                return (
                  <TouchableOpacity
                    key={child.externalID}
                    style={styles.regionRow}
                    onPress={() => handleLocationSelect(child)}
                    activeOpacity={0.6}>
                    <Text style={styles.regionName} numberOfLines={1}>
                      {childName}, {parentLabel}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </>
          )}

          {/* All in [Parent] header */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>
              {t('locations.allIn', { location: parentLabel }).toUpperCase()}
            </Text>
          </View>
        </View>
      );
    }

    return (
      <View>
        {/* See all in Lebanon */}
        <TouchableOpacity
          style={styles.actionRow}
          onPress={handleSeeAllLebanon}
          activeOpacity={0.6}>
          <Text style={styles.seeAllText}>{t('locations.seeAllInLebanon')}</Text>
        </TouchableOpacity>

        {/* Choose region header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>{t('locations.chooseRegion')}</Text>
        </View>
      </View>
    );
  }, [isSearching, isSubLevel, handleSeeAllLebanon, handleSeeAllInParent, currentParentName, popularChildren, language, handleLocationSelect, t]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.headerButton}
          activeOpacity={0.7}>
          {isSubLevel ? <BackArrow /> : <CloseIcon />}
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {isSubLevel ? currentParentName : t('locations.title')}
        </Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <SearchIcon />
          <TextInput
            ref={searchInputRef}
            style={styles.searchInput}
            placeholder={
              isSubLevel
                ? t('locations.searchIn', { location: currentParentName })
                : t('locations.searchPlaceholder')
            }
            placeholderTextColor={colors.textTertiary}
            value={searchText}
            onChangeText={setSearchText}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            autoFocus
            autoCorrect={false}
            autoCapitalize="none"
          />
        </View>
        {(isInputFocused || searchText.length > 0) && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton} activeOpacity={0.7}>
            <Text style={styles.clearText}>{t('common.clear')}</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Sticky: Use current location */}
      {!isSearching && !isSubLevel && (
        <TouchableOpacity style={styles.currentLocationRow} activeOpacity={0.6}>
          <CurrentLocationIcon />
          <Text style={styles.currentLocationText}>{t('locations.useCurrentLocation')}</Text>
        </TouchableOpacity>
      )}

      {/* Content */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={displayLocations}
          keyExtractor={(item) => item.externalID}
          renderItem={renderItem}
          ListHeaderComponent={ListHeader}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
        />
      )}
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
  currentLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  currentLocationText: {
    fontSize: 17,
    fontFamily: 'Geomanist-Bold',
    color: '#E5533D',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    gap: 12,
  },
  seeAllText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: '#4ca4ab',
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
  regionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 16,
    gap: 12,
  },
  regionName: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },
  chevron: {
    marginLeft: spacing.sm,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
