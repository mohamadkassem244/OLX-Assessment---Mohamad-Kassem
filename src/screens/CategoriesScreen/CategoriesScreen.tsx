import React, { useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  I18nManager,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Text } from '@shared/components/base';
import { useCategories } from '@features/categories';
import { useFilterStore } from '@features/filters';
import { colors, spacing } from '@core/theme';
import type { Category } from '@core/types';
import type { CategoriesScreenProps } from '@navigation/types';
import Svg, { Path } from 'react-native-svg';

const CATEGORY_IMAGES: Record<string, string> = {
  '129': 'https://www.olx.com.lb/assets/vehicles.74fb4e1f768784288a0c358372fe3f8b.png',
  '138': 'https://www.olx.com.lb/assets/property.d5813812616778f179963565f8a533ca.png',
  '147': 'https://www.olx.com.lb/assets/mobile-phones-accessories.fa686c4b6a528d5dba5fcaf4216669fd.png',
  '20': 'https://www.olx.com.lb/assets/electronics-home-appliances.2a32a75df439dfc0d7e1d8b99826d41c.png',
  '6': 'https://www.olx.com.lb/assets/home-furniture-decor.fbc166b0b12e9d5f8f739be50194ad25.png',
  '17': 'https://www.olx.com.lb/assets/business-industrial.5ce4bde7ea9273b407f7ad46505a5cc5.png',
  '14': 'https://www.olx.com.lb/assets/pets.1a36a96ea593ace65f6b95fd57e7f21a.png',
  '223': 'https://www.olx.com.lb/assets/kids-babies.bcfd4ede63f7c505cb04023ba00cea33.png',
  '227': 'https://www.olx.com.lb/assets/sports-equipment.3dd8e635faf78e841a0e37cf1efd839c.png',
  '230': 'https://www.olx.com.lb/assets/hobbies-music-art-books.41b9abcabd86f9245dffed53b2662909.png',
  '100': 'https://www.olx.com.lb/assets/jobs.d998b37fb9610644be7854e07eebcc57.png',
  '206': 'https://www.olx.com.lb/assets/fashion-beauty.e7680669aee4a534134043be9a312daa.png',
  '241': 'https://www.olx.com.lb/assets/services.500ad9620e19c68ff07a413734bdd6f9.png',
};

const ChevronRight: React.FC = () => (
  <View style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill={colors.textTertiary} />
    </Svg>
  </View>
);

const BackArrow: React.FC = () => (
  <View style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill={colors.textPrimary} />
    </Svg>
  </View>
);

// Recursively find a category by externalID
function findCategory(categories: Category[], externalID: string): Category | undefined {
  for (const cat of categories) {
    if (cat.externalID === externalID) return cat;
    if (cat.children?.length) {
      const found = findCategory(cat.children, externalID);
      if (found) return found;
    }
  }
  return undefined;
}

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ navigation, route }) => {
  const { parentId, title, selectMode } = route.params ?? {};
  const { i18n, t } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const insets = useSafeAreaInsets();
  const { data: allCategories = [] } = useCategories();
  const setCategoryId = useFilterStore((s) => s.setCategoryId);

  // Determine which categories to show
  const categories = useMemo(() => {
    if (!parentId) return allCategories;
    const parent = findCategory(allCategories, parentId);
    return parent?.children ?? [];
  }, [allCategories, parentId]);

  const screenTitle = title ?? t('common.allCategories');

  const handlePress = useCallback(
    (cat: Category) => {
      if (cat.children && cat.children.length > 0) {
        // Drill down into subcategories
        const catName = language === 'ar' ? cat.name : cat.name_l1;
        navigation.push('Categories', { parentId: cat.externalID, title: catName, selectMode });
      } else if (selectMode) {
        // Select mode — set category and go back to Filters
        setCategoryId(cat.externalID);
        navigation.navigate('Filters');
      } else {
        // Leaf category — go to search results
        setCategoryId(cat.externalID);
        navigation.navigate('SearchResults', { categoryId: cat.externalID });
      }
    },
    [language, navigation, setCategoryId, selectMode],
  );

  const handleSeeAll = useCallback(() => {
    if (parentId) {
      setCategoryId(parentId);
      if (selectMode) {
        navigation.navigate('Filters');
      } else {
        navigation.navigate('SearchResults', { categoryId: parentId });
      }
    }
  }, [parentId, setCategoryId, navigation]);

  const isTopLevel = !parentId;

  const renderItem = useCallback(
    ({ item }: { item: Category }) => {
      const catName = language === 'ar' ? item.name : item.name_l1;
      const hasChildren = item.children && item.children.length > 0;
      const imageUrl = CATEGORY_IMAGES[item.externalID];

      return (
        <TouchableOpacity
          style={styles.row}
          onPress={() => handlePress(item)}
          activeOpacity={0.6}>
          {isTopLevel && imageUrl && (
            <View style={styles.imageWrapper}>
              <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
            </View>
          )}
          <Text style={styles.categoryName} numberOfLines={1}>
            {catName}
          </Text>
          {hasChildren && (
            <View style={styles.chevron}>
              <ChevronRight />
            </View>
          )}
        </TouchableOpacity>
      );
    },
    [language, handlePress, isTopLevel],
  );

  const ListFooter = useMemo(() => {
    if (!parentId) return null;
    return (
      <TouchableOpacity style={styles.seeAllRow} onPress={handleSeeAll} activeOpacity={0.6}>
        <Text style={styles.seeAllText}>{t('common.seeAll')}</Text>
      </TouchableOpacity>
    );
  }, [parentId, handleSeeAll]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {screenTitle}
        </Text>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.externalID}
        renderItem={renderItem}
        ListFooterComponent={ListFooter}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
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
  backButton: {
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
  list: {
    paddingVertical: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
  },
  imageWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFCE32',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  image: {
    width: 40,
    height: 40,
  },
  categoryName: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },
  chevron: {
    marginLeft: spacing.sm,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginLeft: spacing.lg,
  },
  seeAllRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  seeAllText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Bold',
    color: '#57b9df',
    textDecorationLine: 'underline',
  },
});
