import type { CategoryFieldType } from '@core/types';
import type { FilterFieldRenderer } from './types';
import { EnumRenderer } from './EnumRenderer';
import { MultiEnumRenderer } from './MultiEnumRenderer';
import { RangeRenderer } from './RangeRenderer';
import { BooleanRenderer } from './BooleanRenderer';
import { TextRenderer } from './TextRenderer';

const rendererRegistry: Record<CategoryFieldType, FilterFieldRenderer> = {
  enum: EnumRenderer,
  multi_enum: MultiEnumRenderer,
  range: RangeRenderer,
  boolean: BooleanRenderer,
  text: TextRenderer,
};

export function getRendererForType(type: CategoryFieldType): FilterFieldRenderer | null {
  return rendererRegistry[type] ?? null;
}

export function registerRenderer(type: CategoryFieldType, renderer: FilterFieldRenderer): void {
  rendererRegistry[type] = renderer;
}
