import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import type { Condition, SortOption } from '@core/types';
import { styles } from '../styles';

interface FilterBarProps {
  totalResults: number;
  condition: Condition;
  onConditionChange: (condition: Condition) => void;
  onFilterPress: () => void;
  onSortPress: () => void;
  resultsLabel: string;
  filterLabel: string;
  sortLabel: string;
  conditionLabels: Record<Condition, string>;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  totalResults,
  condition,
  onConditionChange,
  onFilterPress,
  onSortPress,
  resultsLabel,
  filterLabel,
  sortLabel,
  conditionLabels,
}) => {
  const conditions: Condition[] = ['all', 'new', 'used'];

  return (
    <>
      <View style={styles.controlsRow}>
        <Text variant="bodyBold" style={styles.resultCount}>
          {resultsLabel}
        </Text>
        <View style={styles.controlButtons}>
          <TouchableOpacity style={styles.sortButton} onPress={onSortPress}>
            <Text variant="caption">{sortLabel}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
            <Text style={styles.filterIcon}>⚙</Text>
            <Text variant="caption">{filterLabel}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.conditionTabs}>
        {conditions.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.conditionTab, condition === c && styles.conditionTabActive]}
            onPress={() => onConditionChange(c)}>
            <Text
              variant="captionBold"
              color={condition === c ? colors.white : colors.textPrimary}>
              {conditionLabels[c]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};
