import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORY_MAP } from '../constants/categories';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing, typography } from '../theme';
import { DescriptionItem } from '../types';
import { formatRelativeDate } from '../utils/formatters';

interface DescriptionCardProps {
  item: DescriptionItem;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export function DescriptionCard({
  item,
  onPress,
  onToggleFavorite,
}: DescriptionCardProps) {
  const { colors } = useTheme();
  const category = CATEGORY_MAP[item.category];

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: `${category.color}1A` },
          ]}
        >
          <Ionicons
            name={category.icon as keyof typeof Ionicons.glyphMap}
            size={13}
            color={category.color}
          />
          <Text style={[styles.categoryText, { color: category.color }]}>
            {category.label}
          </Text>
        </View>

        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          onPress={onToggleFavorite}
        >
          <Ionicons
            name={item.isFavorite ? 'star' : 'star-outline'}
            size={20}
            color={item.isFavorite ? colors.favorite : colors.textMuted}
          />
        </TouchableOpacity>
      </View>

      <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
        {item.title}
      </Text>
      <Text
        style={[styles.content, { color: colors.textSecondary }]}
        numberOfLines={2}
      >
        {item.content}
      </Text>

      <View style={styles.footer}>
        <View style={styles.tagsRow}>
          {item.tags.slice(0, 3).map((tag) => (
            <View
              key={tag}
              style={[
                styles.tag,
                { backgroundColor: colors.surfaceElevated },
              ]}
            >
              <Text style={[styles.tagText, { color: colors.textSecondary }]}>
                #{tag}
              </Text>
            </View>
          ))}
        </View>
        <Text style={[styles.date, { color: colors.textMuted }]}>
          {formatRelativeDate(item.updatedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#6D28D9',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    gap: 4,
  },
  categoryText: {
    ...typography.label,
  },
  title: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  content: {
    ...typography.body,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    flex: 1,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  tagText: {
    ...typography.caption,
    fontSize: 12,
  },
  date: {
    ...typography.caption,
    fontSize: 12,
    marginLeft: spacing.sm,
  },
});
