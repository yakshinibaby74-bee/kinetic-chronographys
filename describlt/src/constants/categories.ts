import { CategoryId, CategoryMeta } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'product', label: 'Product', icon: 'cube-outline', color: '#6D28D9' },
  { id: 'social', label: 'Social', icon: 'share-social-outline', color: '#2563EB' },
  { id: 'business', label: 'Business', icon: 'briefcase-outline', color: '#4F46E5' },
  { id: 'personal', label: 'Personal', icon: 'person-outline', color: '#7C3AED' },
  { id: 'creative', label: 'Creative', icon: 'color-palette-outline', color: '#3B82F6' },
];

export const CATEGORY_MAP: Record<Exclude<CategoryId, 'all'>, CategoryMeta> =
  CATEGORIES.reduce(
    (acc, category) => {
      acc[category.id] = category;
      return acc;
    },
    {} as Record<Exclude<CategoryId, 'all'>, CategoryMeta>
  );
