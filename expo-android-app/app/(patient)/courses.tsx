import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Chip, ProgressBar, Searchbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

const CATEGORIES = ['All', 'My Courses', 'Lifestyle', 'Wellness', 'Stress Management', 'Personal Development'];

export default function CoursesScreen() {
  const router = useRouter();
  const { data, currentPatient, hasPurchased } = useExpoStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const courses = data.courses.filter((c) => {
    if (!c.published) return false;
    if (category === 'My Courses' && !hasPurchased(c.id)) return false;
    if (category !== 'All' && category !== 'My Courses' && c.category !== category) return false;
    if (search.trim() && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Video Courses</Text>
      </View>
      <View style={styles.controls}>
        <Searchbar placeholder="Search courses..." value={search} onChangeText={setSearch} style={styles.search} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              selected={category === cat}
              onPress={() => setCategory(cat)}
              style={styles.chip}
            >
              {cat}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {courses.map((course) => {
          const owned = hasPurchased(course.id);
          const key = currentPatient ? `${currentPatient.uid}::${course.id}` : '';
          const done = (data.completedLessons[key] || []).length;
          const total = Math.max(1, course.lessons.length);
          const ratio = done / total;
          return (
            <Card key={course.id} style={styles.card} onPress={() => router.push(`/course/${course.id}`)}>
              <Card.Content>
                <Text style={styles.meta}>
                  {course.category} · {course.lessons.length} lessons
                </Text>
                <Text style={styles.cardTitle}>{course.title}</Text>
                <Text style={styles.desc}>{course.description}</Text>
                {owned ? (
                  <View style={{ marginTop: 10 }}>
                    <Text style={styles.enrolled}>
                      Enrolled · {done}/{total} lessons completed
                    </Text>
                    <ProgressBar progress={ratio} color={COLORS.mintGreen} style={{ marginTop: 6, borderRadius: 4 }} />
                  </View>
                ) : (
                  <Text style={styles.price}>₹{course.price.toLocaleString('en-IN')}</Text>
                )}
              </Card.Content>
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 16, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.deepNavy },
  controls: { paddingHorizontal: 16, paddingTop: 12, gap: 10 },
  search: { backgroundColor: COLORS.white },
  chips: { gap: 8, paddingBottom: 4 },
  chip: { backgroundColor: COLORS.white },
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  meta: { fontSize: 11, color: COLORS.muted },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy, marginTop: 4 },
  desc: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  enrolled: { fontSize: 12, fontWeight: '700', color: COLORS.mintDark },
  price: { fontSize: 15, fontWeight: '800', color: COLORS.primary, marginTop: 10 },
});
