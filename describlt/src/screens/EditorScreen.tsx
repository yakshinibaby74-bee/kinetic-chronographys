import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Button, CategoryChip } from '../components';
import { CATEGORIES } from '../constants/categories';
import { useDescriptions } from '../context/DescriptionsContext';
import { useTheme } from '../context/ThemeContext';
import { RootStackParamList } from '../navigation/types';
import { radius, spacing, typography } from '../theme';
import { CategoryId } from '../types';
import { getWordCount, parseTags } from '../utils/formatters';

type Route = RouteProp<RootStackParamList, 'Editor'>;

export function EditorScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { getById, addItem, updateItem } = useDescriptions();

  const editingId = route.params?.id;
  const existing = editingId ? getById(editingId) : undefined;

  const [title, setTitle] = useState(existing?.title ?? '');
  const [content, setContent] = useState(existing?.content ?? '');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>(
    existing?.category ?? 'product'
  );
  const [tagsRaw, setTagsRaw] = useState(existing?.tags.join(', ') ?? '');

  useEffect(() => {
    navigation.setOptions({
      title: existing ? 'Edit Description' : 'New Description',
    });
  }, [navigation, existing]);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Title required', 'Please enter a title for your description.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Content required', 'Please write a description before saving.');
      return;
    }

    const payload = {
      title,
      content,
      category,
      tags: parseTags(tagsRaw),
    };

    if (existing) {
      updateItem(existing.id, payload);
    } else {
      addItem(payload);
    }
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.label, { color: colors.textSecondary }]}>Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Minimalist Desk Lamp"
          placeholderTextColor={colors.textMuted}
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Category
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
        >
          {CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.label}
              color={cat.color}
              selected={category === cat.id}
              onPress={() => setCategory(cat.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.labelRow}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Description
          </Text>
          <Text style={[styles.counter, { color: colors.textMuted }]}>
            {getWordCount(content)} words
          </Text>
        </View>
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Write a clear, memorable description..."
          placeholderTextColor={colors.textMuted}
          multiline
          textAlignVertical="top"
          style={[
            styles.input,
            styles.textArea,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Tags (comma-separated)
        </Text>
        <TextInput
          value={tagsRaw}
          onChangeText={setTagsRaw}
          placeholder="e.g. product, launch, copy"
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Button
          title={existing ? 'Save Changes' : 'Create Description'}
          icon="checkmark-circle-outline"
          onPress={handleSave}
          style={styles.saveButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.label,
    fontSize: 13,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  counter: {
    ...typography.caption,
    marginTop: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...typography.body,
  },
  textArea: {
    minHeight: 160,
  },
  chipsScroll: {
    marginBottom: spacing.xs,
  },
  saveButton: {
    marginTop: spacing.xxl,
  },
});
