import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Searchbar, SegmentedButtons } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function EbooksScreen() {
  const router = useRouter();
  const { data, hasPurchased } = useExpoStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'mine'>('all');

  const books = data.ebooks.filter((b) => {
    if (!b.published) return false;
    if (filter === 'mine' && !hasPurchased(b.id)) return false;
    if (search.trim() && !b.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>eBook Library</Text>
      </View>
      <View style={styles.controls}>
        <Searchbar placeholder="Search eBooks..." value={search} onChangeText={setSearch} style={styles.search} />
        <SegmentedButtons
          value={filter}
          onValueChange={(v) => setFilter(v as 'all' | 'mine')}
          buttons={[
            { value: 'all', label: 'All eBooks' },
            { value: 'mine', label: 'My eBooks' },
          ]}
        />
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {books.map((book) => (
          <Card key={book.id} style={styles.card} onPress={() => router.push(`/ebook/${book.id}`)}>
            <Card.Content>
              <Text style={styles.meta}>
                Digital PDF · {book.pagesCount} pages · {book.author}
              </Text>
              <Text style={styles.cardTitle}>{book.title}</Text>
              <Text style={styles.desc}>{book.description}</Text>
              <Text style={styles.price}>
                {hasPurchased(book.id) ? 'Purchased · Open Reader →' : `₹${book.price.toLocaleString('en-IN')}`}
              </Text>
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
  controls: { paddingHorizontal: 16, paddingTop: 12, gap: 10 },
  search: { backgroundColor: COLORS.white },
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  meta: { fontSize: 11, color: COLORS.muted },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy, marginTop: 4 },
  desc: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  price: { fontSize: 15, fontWeight: '800', color: COLORS.primary, marginTop: 10 },
});
