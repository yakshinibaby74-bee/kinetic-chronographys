import React from 'react';
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { Button, EmptyState } from '../components';
import { CATEGORY_MAP } from '../constants/categories';
import { useDescriptions } from '../context/DescriptionsContext';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/types';
import { radius, spacing, typography } from '../theme';
import { formatFullDate, getWordCount } from '../utils/formatters';

type Route = RouteProp<RootStackParamList, 'Detail'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export function DetailScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { colors } = useTheme();
  const { getById, toggleFavorite, deleteItem } = useDescriptions();

  const item = getById(route.params.id);

  if (!item) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState
          icon="alert-circle-outline"
          title="Description not found"
          message="This item may have been deleted."
        />
      </View>
    );
  }

  const category = CATEGORY_MAP[item.category];
  const wordCount = getWordCount(item.content);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(`${item.title}\n\n${item.content}`);
    Alert.alert('Copied', 'Description copied to your clipboard.');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: item.title,
        message: `${item.title}\n\n${item.content}`,
      });
    } catch {
      // Ignore cancelled share sheet
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Description',
      `Are you sure you want to delete "${item.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteItem(item.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.metaRow}>
        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: `${category.color}1A` },
          ]}
        >
          <Ionicons
            name={category.icon as keyof typeof Ionicons.glyphMap}
            size={14}
            color={category.color}
          />
          <Text style={[styles.categoryText, { color: category.color }]}>
            {category.label}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => toggleFavorite(item.id)}
          style={[
            styles.iconButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons
            name={item.isFavorite ? 'star' : 'star-outline'}
            size={20}
            color={item.isFavorite ? colors.favorite : colors.textMuted}
          />
        </TouchableOpacity>
      </View>

      <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>

      <View
        style={[
          styles.bodyCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.bodyText, { color: colors.text }]} selectable>
          {item.content}
        </Text>
      </View>

      {item.tags.length > 0 ? (
        <View style={styles.tagsRow}>
          {item.tags.map((tag) => (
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
      ) : null}

      <View
        style={[
          styles.statsCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.statText, { color: colors.textSecondary }]}>
          {wordCount} {wordCount === 1 ? 'word' : 'words'} · Updated{' '}
          {formatFullDate(item.updatedAt)}
        </Text>
      </View>

      <View style={styles.actionsRow}>
        <Button
          title="Copy"
          icon="copy-outline"
          variant="secondary"
          onPress={handleCopy}
          style={styles.flexButton}
        />
        <Button
          title="Share"
          icon="share-outline"
          variant="secondary"
          onPress={handleShare}
          style={styles.flexButton}
        />
      </View>

      <Button
        title="Edit Description"
        icon="create-outline"
        onPress={() => navigation.navigate('Editor', { id: item.id })}
        style={styles.editButton}
      />

      <Button
        title="Delete"
        icon="trash-outline"
        variant="ghost"
        onPress={handleDelete}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  categoryText: { ...typography.label, fontSize: 13 },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.lg,
  },
  bodyCard: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  bodyText: {
    ...typography.body,
    fontSize: 16,
    lineHeight: 24,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  tagText: { ...typography.caption },
  statsCard: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  statText: { ...typography.caption },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  flexButton: { flex: 1 },
  editButton: { marginBottom: spacing.md },
});
