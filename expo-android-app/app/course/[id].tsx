import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Card, Checkbox } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data, currentPatient, hasPurchased, completeSimulatedPurchase, toggleLessonComplete } = useExpoStore();
  const course = data.courses.find((c) => c.id === id);
  const owned = course ? hasPurchased(course.id) : false;
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  if (!course) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ padding: 20 }}>Course not found.</Text>
      </SafeAreaView>
    );
  }

  const key = currentPatient ? `${currentPatient.uid}::${course.id}` : '';
  const completedIds = data.completedLessons[key] || [];
  const lesson = course.lessons[activeLessonIdx];

  const handleSimulatedPurchase = () => {
    Alert.alert(
      'Simulated Demo Checkout',
      `Complete simulated purchase of "${course.title}" for ₹${course.price.toLocaleString('en-IN')}? No real money is charged.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay (Demo)',
          onPress: () => {
            const ord = completeSimulatedPurchase(
              { id: course.id, title: course.title, type: 'Course', amount: course.price },
              'UPI (Demo)'
            );
            if (ord) {
              Alert.alert('Order Confirmed', `Order ID: ${ord.id}. Course unlocked!`);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Button mode="text" onPress={() => router.back()}>
          ← Back
        </Button>
        <Text style={styles.topTitle} numberOfLines={1}>
          {course.title}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.playerBox}>
          <Text style={styles.playerMeta}>
            {owned ? 'Full Video Lesson' : 'Lesson 1 Free Preview'} · {lesson?.duration}
          </Text>
          <Text style={styles.playerTitle}>{lesson?.title}</Text>
          <Text style={styles.playerSummary}>{lesson?.summary}</Text>
          <Button
            mode="contained"
            buttonColor={COLORS.mintGreen}
            style={{ marginTop: 12 }}
            onPress={() => setPlaying((p) => !p)}
          >
            {playing ? 'Pause Lesson' : 'Play Video Lesson'}
          </Button>
        </View>

        <Card style={styles.card}>
          <Card.Content style={{ gap: 8 }}>
            <Text style={styles.title}>{course.title}</Text>
            <Text style={styles.meta}>
              {course.category} · {course.instructor}
            </Text>
            <Text style={styles.body}>{course.description}</Text>
            {!owned && (
              <Button mode="contained" buttonColor={COLORS.primary} onPress={handleSimulatedPurchase}>
                Purchase Course · ₹{course.price.toLocaleString('en-IN')}
              </Button>
            )}
          </Card.Content>
        </Card>

        <Text style={styles.sectionTitle}>Lessons ({course.lessons.length})</Text>
        {course.lessons.map((l, idx) => {
          const unlocked = owned || idx === 0;
          const isDone = completedIds.includes(l.id);
          return (
            <TouchableOpacity
              key={l.id}
              style={styles.lessonRow}
              onPress={() => {
                if (!unlocked) Alert.alert('Locked', 'Purchase this course to unlock.');
                else setActiveLessonIdx(idx);
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.lessonTitle}>
                  {idx + 1}. {l.title}
                </Text>
                <Text style={styles.meta}>
                  {l.duration} · {unlocked ? 'Available' : 'Locked'}
                </Text>
              </View>
              {owned && (
                <Checkbox
                  status={isDone ? 'checked' : 'unchecked'}
                  onPress={() => toggleLessonComplete(course.id, l.id)}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingRight: 16,
  },
  topTitle: { flex: 1, fontSize: 16, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 14 },
  playerBox: { backgroundColor: COLORS.deepNavy, borderRadius: 18, padding: 18 },
  playerMeta: { color: '#CBE7FA', fontSize: 11 },
  playerTitle: { color: COLORS.white, fontSize: 18, fontWeight: '800', marginTop: 6 },
  playerSummary: { color: '#DCEFFA', fontSize: 13, marginTop: 4 },
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.deepNavy },
  meta: { fontSize: 12, color: COLORS.muted },
  body: { fontSize: 13, color: COLORS.ink, lineHeight: 20 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: COLORS.deepNavy },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  lessonTitle: { fontSize: 14, fontWeight: '700', color: COLORS.deepNavy },
});
