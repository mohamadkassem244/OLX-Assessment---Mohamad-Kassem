import React from 'react';
import type { CategoryField } from '@core/types';

export interface FilterFieldRendererProps {
  field: CategoryField;
  value: string | string[] | number | boolean | undefined;
  onChange: (value: string | string[] | number | boolean) => void;
  language: 'en' | 'ar';
}

export type FilterFieldRenderer = React.FC<FilterFieldRendererProps>;
