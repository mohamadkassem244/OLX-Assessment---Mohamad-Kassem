import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

const CATEGORY_EMOJIS: Record<string, string> = {
  '129': '🚗',  // Vehicles
  '138': '🏠',  // Properties
  '147': '📱',  // Mobile Phones
  '20': '💻',   // Electronics
  '6': '🛋️',   // Home Furniture
  '17': '💼',   // Business
  '14': '🐕',   // Pets
  '223': '👶',  // Kids & Babies
  '227': '⚽',  // Sports
  '230': '🎨',  // Hobbies
  '100': '💼',  // Jobs
  '206': '👗',  // Fashion
  '241': '🔧',  // Services
};

const DEFAULT_EMOJI = '📦';

interface CategoryIconProps {
  externalID: string;
  name: string;
  onPress: () => void;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ externalID, name, onPress }) => {
  const emoji = CATEGORY_EMOJIS[externalID] ?? DEFAULT_EMOJI;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconWrapper}>
        <Text style={styles.iconText}>{emoji}</Text>
      </View>
      <Text variant="caption" color={colors.textSecondary} numberOfLines={2} style={styles.label}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};
