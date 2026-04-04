import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '@shared/components/base';
import { CategorySvgIcon } from '@shared/components/Icons';
import { colors } from '@core/theme';
import { styles } from './styles';

interface CategoryIconProps {
  externalID: string;
  name: string;
  onPress: () => void;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ externalID, name, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconWrapper}>
        <CategorySvgIcon externalID={externalID} size={28} color={colors.primary} />
      </View>
      <Text variant="caption" color={colors.textSecondary} numberOfLines={2} style={styles.label}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};
