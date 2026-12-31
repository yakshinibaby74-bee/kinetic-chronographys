import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DescriptionInput, DescriptionItem } from '../types';
import { SEED_DESCRIPTIONS } from '../data/seedData';
import { storage } from '../services/storage';

interface DescriptionsContextValue {
  items: DescriptionItem[];
  isLoading: boolean;
  getById: (id: string) => DescriptionItem | undefined;
  addItem: (input: DescriptionInput) => DescriptionItem;
  updateItem: (id: string, input: DescriptionInput) => void;
  deleteItem: (id: string) => void;
  toggleFavorite: (id: string) => void;
  resetDemoData: () => void;
  clearAllData: () => void;
}

const DescriptionsContext = createContext<DescriptionsContextValue | undefined>(undefined);

function generateId(): string {
  return `desc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function DescriptionsProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<DescriptionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    storage.loadDescriptions().then((saved) => {
      if (saved) {
        setItems(saved);
      } else {
        setItems(SEED_DESCRIPTIONS);
        storage.saveDescriptions(SEED_DESCRIPTIONS);
      }
      setIsLoading(false);
    });
  }, []);

  const persist = useCallback((next: DescriptionItem[]) => {
    setItems(next);
    storage.saveDescriptions(next);
  }, []);

  const getById = useCallback((id: string) => items.find((i) => i.id === id), [items]);

  const addItem = useCallback(
    (input: DescriptionInput): DescriptionItem => {
      const now = new Date().toISOString();
      const newItem: DescriptionItem = {
        id: generateId(),
        title: input.title.trim(),
        content: input.content.trim(),
        category: input.category,
        tags: input.tags,
        isFavorite: false,
        createdAt: now,
        updatedAt: now,
      };
      persist([newItem, ...items]);
      return newItem;
    },
    [items, persist]
  );

  const updateItem = useCallback(
    (id: string, input: DescriptionInput) => {
      const now = new Date().toISOString();
      const next = items.map((item) =>
        item.id === id
          ? {
              ...item,
              title: input.title.trim(),
              content: input.content.trim(),
              category: input.category,
              tags: input.tags,
              updatedAt: now,
            }
          : item
      );
      persist(next);
    },
    [items, persist]
  );

  const deleteItem = useCallback(
    (id: string) => {
      persist(items.filter((item) => item.id !== id));
    },
    [items, persist]
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      const next = items.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      );
      persist(next);
    },
    [items, persist]
  );

  const resetDemoData = useCallback(() => {
    persist(SEED_DESCRIPTIONS);
  }, [persist]);

  const clearAllData = useCallback(() => {
    persist([]);
  }, [persist]);

  const value = useMemo<DescriptionsContextValue>(
    () => ({
      items,
      isLoading,
      getById,
      addItem,
      updateItem,
      deleteItem,
      toggleFavorite,
      resetDemoData,
      clearAllData,
    }),
    [
      items,
      isLoading,
      getById,
      addItem,
      updateItem,
      deleteItem,
      toggleFavorite,
      resetDemoData,
      clearAllData,
    ]
  );

  return (
    <DescriptionsContext.Provider value={value}>{children}</DescriptionsContext.Provider>
  );
}

export function useDescriptions(): DescriptionsContextValue {
  const ctx = useContext(DescriptionsContext);
  if (!ctx) {
    throw new Error('useDescriptions must be used within a DescriptionsProvider');
  }
  return ctx;
}
