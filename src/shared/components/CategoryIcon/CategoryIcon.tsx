import React from 'react';
import { TouchableOpacity, View, Image } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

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

interface CategoryIconProps {
  externalID: string;
  name: string;
  onPress: () => void;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ externalID, name, onPress }) => {
  const imageUrl = CATEGORY_IMAGES[externalID];

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconWrapper}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.iconImage} resizeMode="contain" />
        ) : (
          <View style={{ width: 36, height: 36 }} />
        )}
      </View>
      <Text variant="caption" color={colors.textSecondary} numberOfLines={2} style={styles.label}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};
