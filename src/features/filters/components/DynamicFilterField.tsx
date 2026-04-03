import React from 'react';
import type { CategoryField } from '@core/types';
import { getRendererForType } from './renderers';

interface DynamicFilterFieldProps {
  field: CategoryField;
  value: string | string[] | number | boolean | undefined;
  onChange: (value: string | string[] | number | boolean) => void;
  language: 'en' | 'ar';
}

export const DynamicFilterField: React.FC<DynamicFilterFieldProps> = ({
  field,
  value,
  onChange,
  language,
}) => {
  const Renderer = getRendererForType(field.type);

  if (!Renderer) {
    return null;
  }

  return (
    <Renderer
      field={field}
      value={value}
      onChange={onChange}
      language={language}
    />
  );
};
