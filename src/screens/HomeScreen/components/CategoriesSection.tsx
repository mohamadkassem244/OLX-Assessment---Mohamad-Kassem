import React from 'react';
import { FlatList } from 'react-native';
import { SectionHeader } from '@shared/components/SectionHeader';
import { CategoryIcon } from '@shared/components/CategoryIcon';
import type { Category } from '@core/types';
import { styles } from '../styles';

interface CategoriesSectionProps {
  categories: Category[];
  title: string;
  onCategoryPress: (category: Category) => void;
  onSeeAll?: () => void;
  seeAllLabel?: string;
  language?: 'en' | 'ar';
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categories,
  title,
  onCategoryPress,
  onSeeAll,
  seeAllLabel,
  language = 'en',
}) => {
  return (
    <>
      <SectionHeader title={title} actionLabel={seeAllLabel} onAction={onSeeAll} />
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        keyExtractor={(item) => item.externalID}
        renderItem={({ item }) => (
          <CategoryIcon
            externalID={item.externalID}
            name={language === 'ar' ? item.name_l1 : item.name}
            onPress={() => onCategoryPress(item)}
          />
        )}
      />
    </>
  );
};
