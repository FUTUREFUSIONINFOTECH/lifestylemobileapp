import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { BookOpen, GraduationCap, HeartPulse, ShieldCheck } from 'lucide-react-native';
import { useExpoStore } from '../src/storage/appStore';
import { COLORS } from '../src/theme/colors';

const SLIDES = [
  {
    icon: ShieldCheck,
    title: 'Welcome to the Institute',
    body: 'Access structured educational courses, eBooks, wellness reflections, and institute counselling from your Android phone.',
  },
  {
    icon: HeartPulse,
    title: 'Healthy Lifestyle Education',
    body: 'Learn sustainable daily habits around balanced nutrition, gentle movement, sleep consistency, and stress care.',
  },
  {
    icon: GraduationCap,
    title: 'Diabetes Awareness & Support',
    body: 'Complete our interactive self-reflection questionnaire and connect with counsellors alongside clinical guidance.',
  },
  {
    icon: BookOpen,
    title: 'Courses & Digital eBooks',
    body: 'Watch video lessons, track completed modules, and read institute eBooks anytime offline.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useExpoStore();
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;

  const finish = async () => {
    await completeOnboarding();
    router.replace('/auth/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.brand}>DRLI Mobile</Text>
        <Button mode="text" onPress={finish} textColor={COLORS.muted}>
          Skip
        </Button>
      </View>

      <View style={styles.center}>
        <View style={styles.iconBox}>
          <Icon size={44} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.body}>{current.body}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((s, idx) => (
            <View key={s.title} style={[styles.dot, idx === step && styles.dotActive]} />
          ))}
        </View>
        <Button
          mode="contained"
          buttonColor={COLORS.primary}
          contentStyle={{ height: 48 }}
          onPress={() => (step === SLIDES.length - 1 ? finish() : setStep((s) => s + 1))}
        >
          {step === SLIDES.length - 1 ? 'Get Started' : 'Next'}
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, padding: 24, justifyContent: 'space-between' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { fontSize: 15, fontWeight: '700', color: COLORS.deepNavy },
  center: { alignItems: 'center', paddingHorizontal: 12 },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: COLORS.skyTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.deepNavy, textAlign: 'center' },
  body: { fontSize: 15, color: COLORS.muted, textAlign: 'center', marginTop: 12, lineHeight: 22 },
  footer: { gap: 16 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border },
  dotActive: { width: 24, backgroundColor: COLORS.primary },
});
