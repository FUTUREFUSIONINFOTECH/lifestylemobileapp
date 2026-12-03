import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function EbookDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data, hasPurchased, completeSimulatedPurchase } = useExpoStore();
  const book = data.ebooks.find((b) => b.id === id);
  const owned = book ? hasPurchased(book.id) : false;
  const [chapterIdx, setChapterIdx] = useState(0);

  if (!book) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ padding: 20 }}>eBook not found.</Text>
      </SafeAreaView>
    );
  }

  const chapter = book.chapters[chapterIdx] || book.chapters[0];

  const handleBuy = () => {
    Alert.alert(
      'Simulated eBook Checkout',
      `Purchase "${book.title}" for ₹${book.price.toLocaleString('en-IN')}? (Demo transaction)`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay (Demo)',
          onPress: () => {
            const ord = completeSimulatedPurchase(
              { id: book.id, title: book.title, type: 'eBook', amount: book.price },
              'UPI (Demo)'
            );
            if (ord) Alert.alert('Unlocked', `Order ${ord.id} confirmed.`);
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
          {book.title}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.card}>
          <Card.Content style={{ gap: 8 }}>
            <Text style={styles.meta}>
              {book.pdfFileName} · {book.pagesCount} pages · {book.author}
            </Text>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.body}>{book.description}</Text>
            {!owned && (
              <Button mode="contained" buttonColor={COLORS.primary} onPress={handleBuy}>
                Buy eBook · ₹{book.price.toLocaleString('en-IN')}
              </Button>
            )}
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content style={{ gap: 10 }}>
            <Text style={styles.meta}>
              {owned ? 'Full eBook Reader' : 'Chapter 1 Sample Preview'}
            </Text>
            <Text style={styles.chapterTitle}>{chapter?.title}</Text>
            <Text style={styles.chapterBody}>{chapter?.content}</Text>
            {owned && book.chapters.length > 1 && (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                <Button
                  mode="outlined"
                  disabled={chapterIdx === 0}
                  onPress={() => setChapterIdx((i) => Math.max(0, i - 1))}
                >
                  Previous
                </Button>
                <Button
                  mode="contained"
                  disabled={chapterIdx >= book.chapters.length - 1}
                  onPress={() => setChapterIdx((i) => Math.min(book.chapters.length - 1, i + 1))}
                >
                  Next
                </Button>
              </View>
            )}
          </Card.Content>
        </Card>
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
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  meta: { fontSize: 11, color: COLORS.muted },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.deepNavy },
  body: { fontSize: 13, color: COLORS.ink, lineHeight: 20 },
  chapterTitle: { fontSize: 16, fontWeight: '700', color: COLORS.deepNavy },
  chapterBody: { fontSize: 14, color: COLORS.ink, lineHeight: 22 },
});
