import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

const CATEGORY_EMOJIS: Record<string, string> = {
  '129': '🚗',
  '138': '🏠',
  '147': '📱',
  '186': '💼',
  '168': '🔧',
  '157': '🛋️',
  '177': '🐕',
  '198': '🎨',
  '210': '📚',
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
