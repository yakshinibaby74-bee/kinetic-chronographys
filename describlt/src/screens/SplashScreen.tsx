import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing, typography } from '../theme';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const { colors, isDark } = useTheme();

  const containerOpacity = useRef(new Animated.Value(1)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const ringScale = useRef(new Animated.Value(0.8)).current;
  const ringOpacity = useRef(new Animated.Value(0.5)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(14)).current;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.parallel([
        Animated.timing(ringScale, {
          toValue: 1.55,
          duration: 1400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(ringOpacity, {
          toValue: 0,
          duration: 1400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ])
    );

    pulseLoop.start();

    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslateY, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.timing(progress, {
      toValue: 1,
      duration: 1900,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    }).start(() => {
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start(() => {
        pulseLoop.stop();
        onFinish();
      });
    });

    return () => {
      pulseLoop.stop();
    };
  }, [
    containerOpacity,
    logoOpacity,
    logoScale,
    onFinish,
    progress,
    ringOpacity,
    ringScale,
    textOpacity,
    textTranslateY,
  ]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View
      accessibilityLabel="Loading Describlt"
      style={[
        styles.container,
        {
          backgroundColor: isDark ? colors.background : '#FFFFFF',
          opacity: containerOpacity,
        },
      ]}
    >
      {/* Subtle soft-blue & purple decorative background blobs */}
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

      {/* Centered Logo & Branding */}
      <View style={styles.centerContent}>
        <View style={styles.logoWrapper}>
          <Animated.View
            style={[
              styles.pulseRing,
              {
                borderColor: colors.secondary,
                opacity: ringOpacity,
                transform: [{ scale: ringScale }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.logoOuter,
              {
                backgroundColor: colors.primary,
                opacity: logoOpacity,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <View style={[styles.logoAccent, { backgroundColor: colors.secondary }]} />
            <Ionicons name="document-text" size={40} color={colors.white} />
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.textBlock,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslateY }],
            },
          ]}
        >
          <Text style={[styles.brandName, { color: colors.text }]}>
            Describlt
          </Text>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            Craft, organize &amp; share every word
          </Text>
        </Animated.View>
      </View>

      {/* Smooth Loading Bar */}
      <View style={styles.loaderContainer}>
        <View
          style={[
            styles.loaderTrack,
            { backgroundColor: isDark ? colors.surfaceElevated : '#EEF2FF' },
          ]}
        >
          <Animated.View
            style={[
              styles.loaderFill,
              {
                backgroundColor: colors.primary,
                width: progressWidth,
              },
            ]}
          />
        </View>
        <Text style={[styles.loadingLabel, { color: colors.textMuted }]}>
          Preparing your workspace…
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 72,
    paddingHorizontal: spacing.xxl,
    overflow: 'hidden',
    zIndex: 999,
  },
  blobTop: {
    position: 'absolute',
    top: -120,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.75,
  },
  blobBottom: {
    position: 'absolute',
    bottom: -140,
    left: -100,
    width: 340,
    height: 340,
    borderRadius: 170,
    opacity: 0.85,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    width: 112,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
  },
  pulseRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 30,
    borderWidth: 2,
  },
  logoOuter: {
    width: 88,
    height: 88,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6D28D9',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
    overflow: 'hidden',
  },
  logoAccent: {
    position: 'absolute',
    top: -14,
    right: -14,
    width: 44,
    height: 44,
    borderRadius: 22,
    opacity: 0.45,
  },
  textBlock: {
    alignItems: 'center',
  },
  brandName: {
    ...typography.h1,
    fontSize: 34,
    letterSpacing: -0.5,
    marginBottom: spacing.xs,
  },
  tagline: {
    ...typography.body,
    letterSpacing: 0.2,
  },
  loaderContainer: {
    width: '100%',
    maxWidth: 220,
    alignItems: 'center',
  },
  loaderTrack: {
    width: '100%',
    height: 5,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  loaderFill: {
    height: '100%',
    borderRadius: radius.full,
  },
  loadingLabel: {
    ...typography.caption,
  },
});
