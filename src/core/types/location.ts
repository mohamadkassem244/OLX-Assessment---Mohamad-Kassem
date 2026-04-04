export interface Location {
  id: number;
  name: string;
  name_l1: string;
  externalID: string;
  slug: string;
  level: number;
  hasChildren: boolean;
  hierarchy: Array<{ externalID: string; name: string }>;
  children?: Location[];
}
