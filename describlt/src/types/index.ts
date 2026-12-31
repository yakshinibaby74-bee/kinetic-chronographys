export type CategoryId =
  | 'all'
  | 'product'
  | 'social'
  | 'business'
  | 'personal'
  | 'creative';

export interface CategoryMeta {
  id: Exclude<CategoryId, 'all'>;
  label: string;
  icon: string;
  color: string;
}

export interface DescriptionItem {
  id: string;
  title: string;
  content: string;
  category: Exclude<CategoryId, 'all'>;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SortOption = 'updatedDesc' | 'updatedAsc' | 'titleAsc';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface DescriptionInput {
  title: string;
  content: string;
  category: Exclude<CategoryId, 'all'>;
  tags: string[];
}
