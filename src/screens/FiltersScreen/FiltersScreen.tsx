import React, { useState, useCallback, useMemo } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Text, Button, Input } from '@shared/components/base';
import { Divider } from '@shared/components/base';
import { useFilterStore } from '@features/filters';
import { useCategoryFields } from '@features/filters';
import { useCategories } from '@features/categories';
import { useLocations } from '@features/locations';
import { DynamicFilterField } from '@features/filters/components/DynamicFilterField';
import { colors } from '@core/theme';
import type { CategoryField } from '@core/types';
import type { FiltersScreenProps } from '@navigation/types';
import { styles } from './styles';

export const FiltersScreen: React.FC<FiltersScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';

  const filters = useFilterStore();
  const resetFilters = useFilterStore((s) => s.resetFilters);

  // Local state for editing before applying
  const [localCategoryId, setLocalCategoryId] = useState(filters.categoryId);
  const [localLocationId, setLocalLocationId] = useState(filters.locationId);
  const [localSearchText, setLocalSearchText] = useState(filters.searchText);
  const [localPriceMin, setLocalPriceMin] = useState(
    filters.priceMin !== null ? String(filters.priceMin) : '',
  );
  const [localPriceMax, setLocalPriceMax] = useState(
    filters.priceMax !== null ? String(filters.priceMax) : '',
  );
  const [localDynamicFields, setLocalDynamicFields] = useState(filters.dynamicFields);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const { data: categories = [] } = useCategories();
  const { data: locations = [] } = useLocations(language);
  const { data: categoryFieldsMap } = useCategoryFields(localCategoryId);

  const dynamicFields: CategoryField[] = useMemo(() => {
    if (!categoryFieldsMap || !localCategoryId) return [];
    return categoryFieldsMap[localCategoryId] ?? [];
  }, [categoryFieldsMap, localCategoryId]);

  const handleDynamicFieldChange = useCallback(
    (fieldName: string, value: string | string[] | number | boolean) => {
      setLocalDynamicFields((prev) => ({ ...prev, [fieldName]: value }));
    },
    [],
  );

  const selectedCategoryName = useMemo(() => {
    if (!localCategoryId) return t('common.allCategories');
    const cat = categories.find((c) => c.externalID === localCategoryId);
    if (!cat) return t('common.allCategories');
    return language === 'ar' ? cat.name_l1 : cat.name;
  }, [localCategoryId, categories, language, t]);

  const selectedLocationName = useMemo(() => {
    if (!localLocationId) return t('common.allLocations');
    const loc = locations.find((l) => l.externalID === localLocationId);
    if (!loc) return t('common.allLocations');
    return language === 'ar' ? loc.name_l1 : loc.name;
  }, [localLocationId, locations, language, t]);

  const handleApply = useCallback(() => {
    filters.applyFilters({
      categoryId: localCategoryId,
      locationId: localLocationId,
      searchText: localSearchText,
      priceMin: localPriceMin ? Number(localPriceMin) : null,
      priceMax: localPriceMax ? Number(localPriceMax) : null,
      dynamicFields: localDynamicFields,
    });
    navigation.goBack();
  }, [
    filters,
    localCategoryId,
    localLocationId,
    localSearchText,
    localPriceMin,
    localPriceMax,
    localDynamicFields,
    navigation,
  ]);

  const handleReset = useCallback(() => {
    resetFilters();
    setLocalCategoryId(null);
    setLocalLocationId(null);
    setLocalSearchText('');
    setLocalPriceMin('');
    setLocalPriceMax('');
    setLocalDynamicFields({});
  }, [resetFilters]);

  const handleClose = useCallback(() => navigation.goBack(), [navigation]);
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Text variant="subheading">✕</Text>
        </TouchableOpacity>
        <Text variant="subheading">{t('filters.title')}</Text>
        <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
          <Text variant="bodyBold" color={colors.priceRed}>
            {t('common.reset')}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Text */}
        <View style={styles.section}>
          <Input
            label={t('filters.searchText')}
            value={localSearchText}
            onChangeText={setLocalSearchText}
            placeholder={t('home.searchPlaceholder')}
          />
        </View>

        {/* Category Picker */}
        <View style={styles.section}>
          <Text variant="bodyBold" style={styles.sectionLabel}>
            {t('filters.category')}
          </Text>
          <TouchableOpacity
            style={styles.pickerButton}
            onPress={() => setShowCategoryPicker(!showCategoryPicker)}>
            <View style={styles.pickerRow}>
              <Text variant="body" color={localCategoryId ? colors.textPrimary : colors.textTertiary}>
                {selectedCategoryName}
              </Text>
              <Text variant="caption" color={colors.textTertiary}>▼</Text>
            </View>
          </TouchableOpacity>
          {showCategoryPicker && (
            <View>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => {
                  setLocalCategoryId(null);
                  setShowCategoryPicker(false);
                }}>
                <Text variant="body">{t('common.allCategories')}</Text>
              </TouchableOpacity>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.externalID}
                  style={styles.pickerButton}
                  onPress={() => {
                    setLocalCategoryId(cat.externalID);
                    setShowCategoryPicker(false);
                  }}>
                  <Text variant="body">
                    {language === 'ar' ? cat.name_l1 : cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Location Picker */}
        <View style={styles.section}>
          <Text variant="bodyBold" style={styles.sectionLabel}>
            {t('filters.location')}
          </Text>
          <TouchableOpacity
            style={styles.pickerButton}
            onPress={() => setShowLocationPicker(!showLocationPicker)}>
            <View style={styles.pickerRow}>
              <Text variant="body" color={localLocationId ? colors.textPrimary : colors.textTertiary}>
                {selectedLocationName}
              </Text>
              <Text variant="caption" color={colors.textTertiary}>▼</Text>
            </View>
          </TouchableOpacity>
          {showLocationPicker && (
            <View>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => {
                  setLocalLocationId(null);
                  setShowLocationPicker(false);
                }}>
                <Text variant="body">{t('common.allLocations')}</Text>
              </TouchableOpacity>
              {locations.map((loc) => (
                <TouchableOpacity
                  key={loc.externalID}
                  style={styles.pickerButton}
                  onPress={() => {
                    setLocalLocationId(loc.externalID);
                    setShowLocationPicker(false);
                  }}>
                  <Text variant="body">
                    {language === 'ar' ? loc.name_l1 : loc.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <Divider />

        {/* Price Range */}
        <View style={styles.section}>
          <Text variant="bodyBold" style={styles.sectionLabel}>
            {t('filters.priceRange')}
          </Text>
          <View style={styles.priceRow}>
            <View style={styles.priceInput}>
              <Input
                value={localPriceMin}
                onChangeText={(text) => setLocalPriceMin(text.replace(/[^0-9]/g, ''))}
                placeholder={t('filters.priceMin')}
                keyboardType="numeric"
              />
            </View>
            <Text variant="body" color={colors.textTertiary} style={styles.priceSeparator}>
              —
            </Text>
            <View style={styles.priceInput}>
              <Input
                value={localPriceMax}
                onChangeText={(text) => setLocalPriceMax(text.replace(/[^0-9]/g, ''))}
                placeholder={t('filters.priceMax')}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>

        {/* Dynamic Fields */}
        {dynamicFields.length > 0 && (
          <View style={styles.dynamicSection}>
            <Divider />
            {dynamicFields.map((field) => (
              <DynamicFilterField
                key={field.id}
                field={field}
                value={localDynamicFields[field.fieldName]}
                onChange={(value) => handleDynamicFieldChange(field.fieldName, value)}
                language={language}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.footer}>
        <Button
          title={t('common.apply')}
          variant="primary"
          fullWidth
          onPress={handleApply}
        />
      </View>
    </View>
  );
};
