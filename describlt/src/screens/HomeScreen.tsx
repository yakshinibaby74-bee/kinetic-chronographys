import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import {
  CategoryChip,
  DescriptionCard,
  EmptyState,
  SearchBar,
} from '../components';
import { CATEGORIES } from '../constants/categories';
import { useDescriptions } from '../context/DescriptionsContext';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/types';
import { radius, spacing, typography } from '../theme';
import { CategoryId, SortOption } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const SORT_LABELS: Record<SortOption, string> = {
  updatedDesc: 'Newest',
  updatedAsc: 'Oldest',
  titleAsc: 'A–Z',
};

const SORT_ORDER: SortOption[] = ['updatedDesc', 'updatedAsc', 'titleAsc'];

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { colors } = useTheme();
  const { items, toggleFavorite } = useDescriptions();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('updatedDesc');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((item) => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.content.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'titleAsc') return a.title.localeCompare(b.title);
        if (sortBy === 'updatedAsc') {
          return a.updatedAt.localeCompare(b.updatedAt);
        }
        return b.updatedAt.localeCompare(a.updatedAt);
      });
  }, [items, query, selectedCategory, sortBy]);

  const cycleSort = () => {
    const idx = SORT_ORDER.indexOf(sortBy);
    setSortBy(SORT_ORDER[(idx + 1) % SORT_ORDER.length]);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Describlt</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'description' : 'descriptions'}
          </Text>
        </View>
        <TouchableOpacity
          onPress={cycleSort}
          accessibilityRole="button"
          accessibilityLabel={`Sort descriptions. Currently ${SORT_LABELS[sortBy]}`}
          style={[
            styles.sortButton,
            { backgroundColor: colors.secondarySoft, borderColor: colors.border },
          ]}
        >
          <Ionicons name="swap-vertical" size={16} color={colors.secondary} />
          <Text style={[styles.sortText, { color: colors.text }]}>
            {SORT_LABELS[sortBy]}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrapper}>
        <SearchBar value={query} onChangeText={setQuery} />
      </View>

      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          <CategoryChip
            label="All"
            selected={selectedCategory === 'all'}
            onPress={() => setSelectedCategory('all')}
          />
          {CATEGORIES.map((category) => (
            <CategoryChip
              key={category.id}
              label={category.label}
              color={category.color}
              selected={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
            />
          ))}
        </ScrollView>
      </View>

      {filteredItems.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="No descriptions found"
          message={
            query || selectedCategory !== 'all'
              ? 'Try clearing your search or choosing another category.'
              : 'Create your first description to start building your library.'
          }
          actionLabel="New Description"
          onAction={() => navigation.navigate('Editor')}
        />
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <DescriptionCard
              item={item}
              onPress={() => navigation.navigate('Detail', { id: item.id })}
              onToggleFavorite={() => toggleFavorite(item.id)}
            />
          )}
        />
      )}

      <TouchableOpacity
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Create new description"
        onPress={() => navigation.navigate('Editor')}
        style={[styles.fab, { backgroundColor: colors.primary }]}
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: { ...typography.h1 },
  subtitle: { ...typography.caption, marginTop: 2 },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  sortText: { ...typography.label, fontSize: 13 },
  searchWrapper: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  chipsWrapper: {
    marginBottom: spacing.md,
  },
  chipsContent: {
    paddingHorizontal: spacing.lg,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
});
