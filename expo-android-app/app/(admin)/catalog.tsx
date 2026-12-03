import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, SegmentedButtons, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function AdminCatalogScreen() {
  const { data, adminSaveCourse, adminDeleteCourse, adminSaveEbook, adminDeleteEbook } = useExpoStore();
  const [tab, setTab] = useState<'courses' | 'ebooks'>('courses');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('1499');

  const handleAdd = () => {
    if (!title.trim()) return;
    if (tab === 'courses') {
      adminSaveCourse({
        id: `course-${Date.now()}`,
        title: title.trim(),
        category: 'Lifestyle',
        price: Number(price) || 1499,
        description: 'Added by Super Admin on mobile.',
        instructor: 'Institute Faculty',
        published: true,
        purchasesCount: 0,
        lessons: [
          {
            id: `l-${Date.now()}`,
            title: 'Module 01: Overview',
            duration: '12:00',
            summary: 'Guided introduction.',
            keyTakeaways: ['Daily awareness'],
          },
        ],
      });
    } else {
      adminSaveEbook({
        id: `ebook-${Date.now()}`,
        title: title.trim(),
        author: 'Healthy Lifestyle Institute',
        price: Number(price) || 299,
        description: 'Added by Super Admin on mobile.',
        pdfFileName: 'institute-guide.pdf',
        published: true,
        purchasesCount: 0,
        pagesCount: 60,
        chapters: [{ title: 'Chapter 1', content: 'Digital eBook chapter content.' }],
      });
    }
    setTitle('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Courses & eBooks Management</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <SegmentedButtons
          value={tab}
          onValueChange={(v) => setTab(v as 'courses' | 'ebooks')}
          buttons={[
            { value: 'courses', label: `Courses (${data.courses.length})` },
            { value: 'ebooks', label: `eBooks (${data.ebooks.length})` },
          ]}
        />

        <Card style={styles.card}>
          <Card.Content style={{ gap: 10 }}>
            <Text style={styles.cardTitle}>Quick Add {tab === 'courses' ? 'Course' : 'eBook'}</Text>
            <TextInput label="Title" mode="outlined" value={title} onChangeText={setTitle} />
            <TextInput label="Price (INR)" mode="outlined" keyboardType="numeric" value={price} onChangeText={setPrice} />
            <Button mode="contained" buttonColor={COLORS.primary} onPress={handleAdd}>
              Add & Publish
            </Button>
          </Card.Content>
        </Card>

        {tab === 'courses'
          ? data.courses.map((c) => (
              <Card key={c.id} style={styles.card}>
                <Card.Content style={{ gap: 6 }}>
                  <Text style={styles.cardTitle}>{c.title}</Text>
                  <Text style={styles.meta}>
                    {c.category} · ₹{c.price} · {c.published ? 'Published' : 'Unpublished'}
                  </Text>
                  <View style={styles.row}>
                    <Button mode="outlined" onPress={() => adminSaveCourse({ ...c, published: !c.published })}>
                      {c.published ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Button mode="text" textColor={COLORS.danger} onPress={() => adminDeleteCourse(c.id)}>
                      Delete
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))
          : data.ebooks.map((b) => (
              <Card key={b.id} style={styles.card}>
                <Card.Content style={{ gap: 6 }}>
                  <Text style={styles.cardTitle}>{b.title}</Text>
                  <Text style={styles.meta}>
                    {b.pdfFileName} · ₹{b.price} · {b.published ? 'Published' : 'Unpublished'}
                  </Text>
                  <View style={styles.row}>
                    <Button mode="outlined" onPress={() => adminSaveEbook({ ...b, published: !b.published })}>
                      {b.published ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Button mode="text" textColor={COLORS.danger} onPress={() => adminDeleteEbook(b.id)}>
                      Delete
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 16, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.deepNavy },
  meta: { fontSize: 12, color: COLORS.muted },
  row: { flexDirection: 'row', gap: 8, marginTop: 4 },
});
