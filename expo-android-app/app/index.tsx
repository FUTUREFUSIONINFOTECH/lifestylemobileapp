import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../src/storage/appStore';
import { COLORS } from '../src/theme/colors';

export default function SplashScreen() {
  const router = useRouter();
  const { ready, hasOnboarded, session } = useExpoStore();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 550, useNativeDriver: true }).start();
  }, [fade]);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      if (!hasOnboarded && session.role === 'guest') {
        router.replace('/onboarding');
      } else if (session.role === 'admin') {
        router.replace('/(admin)/dashboard');
      } else if (session.role === 'patient') {
        router.replace('/(patient)/home');
      } else {
        router.replace('/auth/login');
      }
    }, 1100);
    return () => clearTimeout(timer);
  }, [ready, hasOnboarded, session.role, router]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.card, { opacity: fade }]}>
        <Image
          source={require('../assets/institute-logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Diabetes Reversal Lifestyle Institute</Text>
        <Text style={styles.subtitle}>
          Lifestyle education, guided courses, eBooks & wellbeing support
        </Text>
        <ActivityIndicator color={COLORS.primary} style={{ marginTop: 24 }} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    alignItems: 'center',
    maxWidth: 320,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 24,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.deepNavy,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});
