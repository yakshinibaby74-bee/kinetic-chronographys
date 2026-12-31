import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing, typography } from '../theme';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const HIGHLIGHTS: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  tone: 'purple' | 'blue';
}[] = [
  {
    icon: 'create-outline',
    title: 'Capture with clarity',
    description: 'Write vivid descriptions for products, ideas, and moments.',
    tone: 'purple',
  },
  {
    icon: 'pricetags-outline',
    title: 'Organize effortlessly',
    description: 'Group entries by category, tags, and favorites for fast recall.',
    tone: 'blue',
  },
  {
    icon: 'share-social-outline',
    title: 'Share in one tap',
    description: 'Copy or share polished descriptions anywhere you need them.',
    tone: 'purple',
  },
];

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  const { colors, isDark } = useTheme();

  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroTranslateY = useRef(new Animated.Value(18)).current;
  const cardsOpacity = useRef(new Animated.Value(0)).current;
  const cardsTranslateY = useRef(new Animated.Value(22)).current;

  useEffect(() => {
    Animated.stagger(140, [
      Animated.parallel([
        Animated.timing(heroOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(heroTranslateY, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(cardsOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(cardsTranslateY, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [cardsOpacity, cardsTranslateY, heroOpacity, heroTranslateY]);

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: isDark ? colors.background : '#FFFFFF' },
      ]}
    >
      {/* Subtle decorative ambient shapes */}
      <View
        style={[
          styles.blobTop,
          { backgroundColor: isDark ? '#2E1065' : '#F3E8FF' },
        ]}
      />
      <View
        style={[
          styles.blobBottom,
          { backgroundColor: isDark ? '#1E3A5F' : '#EFF6FF' },
        ]}
      />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.hero,
            {
              opacity: heroOpacity,
              transform: [{ translateY: heroTranslateY }],
            },
          ]}
        >
          <View style={[styles.logoBadge, { backgroundColor: colors.primary }]}>
            <View
              style={[styles.logoAccent, { backgroundColor: colors.secondary }]}
            />
            <Ionicons name="document-text" size={32} color={colors.white} />
          </View>

          <View
            style={[
              styles.pill,
              {
                backgroundColor: colors.secondarySoft,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons name="sparkles" size={14} color={colors.secondary} />
            <Text style={[styles.pillText, { color: colors.secondary }]}>
              Welcome to Describlt
            </Text>
          </View>

          <Text style={[styles.headline, { color: colors.text }]}>
            See the world{'\n'}through words
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            A calm, accessible space to craft, organize, and share descriptions
            that bring every idea to life.
          </Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.highlights,
            {
              opacity: cardsOpacity,
              transform: [{ translateY: cardsTranslateY }],
            },
          ]}
        >
          {HIGHLIGHTS.map((item) => {
            const isPurple = item.tone === 'purple';
            const iconColor = isPurple ? colors.primary : colors.secondary;
            const iconBg = isPurple ? colors.primarySoft : colors.secondarySoft;

            return (
              <View
                key={item.title}
                style={[
                  styles.featureCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View style={[styles.featureIcon, { backgroundColor: iconBg }]}>
                  <Ionicons name={item.icon} size={22} color={iconColor} />
                </View>
                <View style={styles.featureText}>
                  <Text style={[styles.featureTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  <Text
                    style={[
                      styles.featureDesc,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {item.description}
                  </Text>
                </View>
              </View>
            );
          })}
        </Animated.View>

        <View style={styles.ctaBlock}>
          <Button
            title="Get Started"
            icon="arrow-forward"
            onPress={onGetStarted}
            style={styles.primaryButton}
          />
          <Text style={[styles.footnote, { color: colors.textMuted }]}>
            Works offline · Light &amp; dark themes included
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    overflow: 'hidden',
  },
  blobTop: {
    position: 'absolute',
    top: -110,
    left: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    opacity: 0.75,
  },
  blobBottom: {
    position: 'absolute',
    bottom: -120,
    right: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.85,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxl,
  },
  hero: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    overflow: 'hidden',
    shadowColor: '#6D28D9',
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  logoAccent: {
    position: 'absolute',
    top: -12,
    right: -12,
    width: 36,
    height: 36,
    borderRadius: 18,
    opacity: 0.45,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    marginBottom: spacing.lg,
  },
  pillText: {
    ...typography.label,
    fontSize: 13,
  },
  headline: {
    ...typography.h1,
    fontSize: 34,
    lineHeight: 42,
    textAlign: 'center',
    letterSpacing: -0.6,
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.body,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 320,
  },
  highlights: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    shadowColor: '#6D28D9',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    ...typography.bodyMedium,
    fontWeight: '600',
    marginBottom: 2,
  },
  featureDesc: {
    ...typography.caption,
    lineHeight: 19,
  },
  ctaBlock: {
    alignItems: 'center',
  },
  primaryButton: {
    width: '100%',
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
  },
  footnote: {
    ...typography.caption,
  },
});
