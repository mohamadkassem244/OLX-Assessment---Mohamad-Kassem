import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Image,
  StyleSheet,
  I18nManager,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { CommonActions } from '@react-navigation/native';
import { Text } from '@shared/components/base';
import { useFilterStore } from '@features/filters';
import { useCategoryFields } from '@features/filters';
import { useCategories } from '@features/categories';
import { DynamicFilterField } from '@features/filters/components/DynamicFilterField';
import { colors, spacing, borderRadius, fontSize } from '@core/theme';
import type { Category, CategoryField, Condition } from '@core/types';
import type { FiltersScreenProps } from '@navigation/types';
import Svg, { Path } from 'react-native-svg';

// Icons
const CloseIcon: React.FC = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const ChevronRight: React.FC = () => (
  <View style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill={colors.textTertiary} />
    </Svg>
  </View>
);

// Category images map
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

function findCategoryInTree(
  categories: Category[],
  targetId: string,
): { parent?: Category; category?: Category } {
  for (const cat of categories) {
    if (cat.externalID === targetId) {
      return { category: cat };
    }
    for (const child of cat.children) {
      if (child.externalID === targetId) {
        return { parent: cat, category: child };
      }
    }
  }
  return {};
}

export const FiltersScreen: React.FC<FiltersScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const insets = useSafeAreaInsets();

  const filters = useFilterStore();
  const resetFilters = useFilterStore((s) => s.resetFilters);

  // Category and location from store (set by navigation to other screens)
  const categoryId = filters.categoryId;
  const locationName = filters.locationName;

  // Local state for editable fields
  const [localCondition, setLocalCondition] = useState<Condition>(filters.condition);
  const [localPriceMin, setLocalPriceMin] = useState(
    filters.priceMin !== null ? String(filters.priceMin) : '',
  );
  const [localPriceMax, setLocalPriceMax] = useState(
    filters.priceMax !== null ? String(filters.priceMax) : '',
  );
  const [localKmMin, setLocalKmMin] = useState(
    filters.kmMin !== null ? String(filters.kmMin) : '',
  );
  const [localKmMax, setLocalKmMax] = useState(
    filters.kmMax !== null ? String(filters.kmMax) : '',
  );
  const [localYearMin, setLocalYearMin] = useState(
    filters.yearMin !== null ? String(filters.yearMin) : '',
  );
  const [localYearMax, setLocalYearMax] = useState(
    filters.yearMax !== null ? String(filters.yearMax) : '',
  );
  const [localDynamicFields, setLocalDynamicFields] = useState(filters.dynamicFields);
  const [showVerified, setShowVerified] = useState(false);

  const { data: categories = [] } = useCategories();
  const { data: categoryFieldsMap } = useCategoryFields(categoryId);

  // Find category info for display
  const { parent: parentCategory, category: selectedCategory } = useMemo(() => {
    if (!categoryId) return {};
    return findCategoryInTree(categories, categoryId);
  }, [categoryId, categories]);

  const categoryImageUrl = useMemo(() => {
    const id = parentCategory?.externalID ?? selectedCategory?.externalID;
    return id ? CATEGORY_IMAGES[id] : undefined;
  }, [parentCategory, selectedCategory]);

  const dynamicFields: CategoryField[] = useMemo(() => {
    if (!categoryFieldsMap || !categoryId) return [];
    return categoryFieldsMap[categoryId] ?? [];
  }, [categoryFieldsMap, categoryId]);

  const handleDynamicFieldChange = useCallback(
    (fieldName: string, value: string | string[] | number | boolean) => {
      setLocalDynamicFields((prev) => ({ ...prev, [fieldName]: value }));
    },
    [],
  );

  const handleSeeResults = useCallback(() => {
    filters.applyFilters({
      condition: localCondition,
      priceMin: localPriceMin ? Number(localPriceMin) : null,
      priceMax: localPriceMax ? Number(localPriceMax) : null,
      kmMin: localKmMin ? Number(localKmMin) : null,
      kmMax: localKmMax ? Number(localKmMax) : null,
      yearMin: localYearMin ? Number(localYearMin) : null,
      yearMax: localYearMax ? Number(localYearMax) : null,
      dynamicFields: localDynamicFields,
    });
    navigation.goBack();
  }, [
    filters,
    localCondition,
    localPriceMin,
    localPriceMax,
    localKmMin,
    localKmMax,
    localYearMin,
    localYearMax,
    localDynamicFields,
    navigation,
  ]);

  const handleClearAll = useCallback(() => {
    resetFilters();
    setLocalCondition('all');
    setLocalPriceMin('');
    setLocalPriceMax('');
    setLocalKmMin('');
    setLocalKmMax('');
    setLocalYearMin('');
    setLocalYearMax('');
    setLocalDynamicFields({});
    setShowVerified(false);
  }, [resetFilters]);

  const handleClose = useCallback(() => navigation.goBack(), [navigation]);

  const handleChangeCategory = useCallback(() => {
    navigation.navigate('Categories', { selectMode: true });
  }, [navigation]);

  const handleChangeLocation = useCallback(() => {
    navigation.dispatch(CommonActions.navigate({ name: 'Locations' }));
  }, [navigation]);

  // Category display names
  const parentCatName = parentCategory
    ? language === 'ar'
      ? parentCategory.name
      : parentCategory.name_l1
    : undefined;
  const selectedCatName = selectedCategory
    ? language === 'ar'
      ? selectedCategory.name
      : selectedCategory.name_l1
    : undefined;

  const conditionLabels = useMemo(
    () => ({
      all: t('filters.any'),
      new: t('common.new'),
      used: t('common.used'),
    }),
    [t],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose} style={styles.headerButton} activeOpacity={0.7}>
          <CloseIcon />
        </TouchableOpacity>
        <View style={styles.headerSpacer} />
        <TouchableOpacity onPress={handleClearAll} style={styles.headerButton} activeOpacity={0.7}>
          <Text style={styles.clearAllText}>{t('filters.clearAll')}</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{t('filters.title')}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Category */}
        <View style={styles.divider} />
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('filters.category')}</Text>
          {categoryId && selectedCategory ? (
            <TouchableOpacity
              style={styles.categoryRow}
              onPress={handleChangeCategory}
              activeOpacity={0.6}>
              <View style={styles.categoryImageWrapper}>
                {categoryImageUrl ? (
                  <Image
                    source={{ uri: categoryImageUrl }}
                    style={styles.categoryImage}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.categoryImagePlaceholder} />
                )}
              </View>
              <View style={styles.categoryTextContainer}>
                {parentCatName ? (
                  <>
                    <Text style={styles.categoryParentName}>{parentCatName}</Text>
                    <Text style={styles.categoryChildName}>{selectedCatName}</Text>
                  </>
                ) : (
                  <Text style={styles.categoryParentName}>{selectedCatName}</Text>
                )}
              </View>
              <Text style={styles.changeText}>{t('filters.change')}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.categoryRowEmpty}
              onPress={handleChangeCategory}
              activeOpacity={0.6}>
              <Text style={styles.categoryPlaceholder}>{t('common.allCategories')}</Text>
              <Text style={styles.changeText}>{t('filters.change')}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Location */}
        <View style={styles.divider} />
        <TouchableOpacity
          style={styles.section}
          onPress={handleChangeLocation}
          activeOpacity={0.6}>
          <View style={styles.rowBetween}>
            <View style={styles.locationTextContainer}>
              <Text style={styles.sectionLabel}>{t('filters.location')}</Text>
              <Text style={styles.sectionValue}>
                {locationName ?? t('common.allLocations')}
              </Text>
            </View>
            <ChevronRight />
          </View>
        </TouchableOpacity>

        {/* Price */}
        <View style={styles.divider} />
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('filters.price')}</Text>
          <View style={styles.rangeRow}>
            <TextInput
              style={styles.rangeInput}
              value={localPriceMin}
              onChangeText={(text) => setLocalPriceMin(text.replace(/[^0-9]/g, ''))}
              placeholder={t('filters.priceMin')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.rangeInput}
              value={localPriceMax}
              onChangeText={(text) => setLocalPriceMax(text.replace(/[^0-9]/g, ''))}
              placeholder={t('filters.priceMax')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Condition */}
        <View style={styles.divider} />
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('filters.condition')}</Text>
          <View style={styles.chipRow}>
            {(['all', 'new', 'used'] as Condition[]).map((cond) => {
              const isSelected = localCondition === cond;
              return (
                <TouchableOpacity
                  key={cond}
                  style={[styles.chip, isSelected && styles.chipSelected]}
                  onPress={() => setLocalCondition(cond)}
                  activeOpacity={0.7}>
                  <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                    {conditionLabels[cond]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Kilometers */}
        <View style={styles.divider} />
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('filters.kilometers')}</Text>
          <View style={styles.rangeRow}>
            <TextInput
              style={styles.rangeInput}
              value={localKmMin}
              onChangeText={(text) => setLocalKmMin(text.replace(/[^0-9]/g, ''))}
              placeholder={t('filters.priceMin')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.rangeInput}
              value={localKmMax}
              onChangeText={(text) => setLocalKmMax(text.replace(/[^0-9]/g, ''))}
              placeholder={t('filters.priceMax')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Year */}
        <View style={styles.divider} />
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('filters.year')}</Text>
          <View style={styles.rangeRow}>
            <TextInput
              style={styles.rangeInput}
              value={localYearMin}
              onChangeText={(text) => setLocalYearMin(text.replace(/[^0-9]/g, ''))}
              placeholder={t('filters.priceMin')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.rangeInput}
              value={localYearMax}
              onChangeText={(text) => setLocalYearMax(text.replace(/[^0-9]/g, ''))}
              placeholder={t('filters.priceMax')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Dynamic Fields */}
        {dynamicFields.map((field) => (
          <React.Fragment key={field.id}>
            <View style={styles.divider} />
            <View style={styles.dynamicFieldWrapper}>
              <DynamicFilterField
                field={field}
                value={localDynamicFields[field.fieldName]}
                onChange={(value) => handleDynamicFieldChange(field.fieldName, value)}
                language={language}
              />
            </View>
          </React.Fragment>
        ))}

        {/* Show Verified Accounts */}
        <View style={styles.divider} />
        <View style={[styles.section, styles.rowBetween]}>
          <Text style={styles.verifiedText}>{t('filters.showVerifiedFirst')}</Text>
          <Switch
            value={showVerified}
            onValueChange={setShowVerified}
            trackColor={{ false: colors.chipDefault, true: colors.primary }}
            thumbColor={colors.white}
          />
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <TouchableOpacity
          style={styles.seeResultsButton}
          onPress={handleSeeResults}
          activeOpacity={0.8}>
          <Text style={styles.seeResultsText}>{t('filters.seeResults')}</Text>
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  headerButton: {
    padding: spacing.sm,
  },
  headerSpacer: {
    flex: 1,
  },
  clearAllText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },
  titleContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  sectionLabel: {
    fontSize: 16,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  // Category
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  categoryRowEmpty: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryImageWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fef3cd',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryImage: {
    width: 36,
    height: 36,
  },
  categoryImagePlaceholder: {
    width: 36,
    height: 36,
  },
  categoryTextContainer: {
    flex: 1,
  },
  categoryParentName: {
    fontSize: 15,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  categoryChildName: {
    fontSize: 14,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
    marginTop: 2,
  },
  categoryPlaceholder: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textTertiary,
  },
  changeText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
  },

  // Location
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationTextContainer: {
    flex: 1,
  },
  sectionValue: {
    fontSize: 14,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
    marginTop: 2,
  },

  // Range inputs
  rangeRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rangeInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    fontSize: fontSize.md,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
    backgroundColor: colors.white,
  },

  // Condition chips
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.chipDefault,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chipSelected: {
    backgroundColor: colors.chipSelected,
    borderColor: colors.chipSelectedBorder,
  },
  chipText: {
    fontSize: 14,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
  },
  chipTextSelected: {
    color: colors.primary,
  },

  // Dynamic fields
  dynamicFieldWrapper: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },

  // Verified toggle
  verifiedText: {
    fontSize: 15,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.md,
  },

  // Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
  },
  seeResultsButton: {
    backgroundColor: '#3E4C50',
    borderRadius: borderRadius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seeResultsText: {
    fontSize: 16,
    fontFamily: 'Geomanist-Bold',
    color: colors.white,
  },
});
