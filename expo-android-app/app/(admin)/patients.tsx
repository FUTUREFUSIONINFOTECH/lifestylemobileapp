import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Searchbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function AdminPatientsScreen() {
  const { data, adminUpdatePatient } = useExpoStore();
  const [search, setSearch] = useState('');

  const filtered = data.patients.filter((p) => {
    const q = search.trim().toLowerCase();
    return !q || p.fullName.toLowerCase().includes(q) || p.uid.toLowerCase().includes(q);
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Patient Management</Text>
      </View>
      <View style={{ padding: 16, paddingBottom: 0 }}>
        <Searchbar placeholder="Search patients..." value={search} onChangeText={setSearch} style={{ backgroundColor: COLORS.white }} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {filtered.map((p) => {
          const runs = data.submissions.filter((s) => s.uid === p.uid).length;
          return (
            <Card key={p.uid} style={styles.card}>
              <Card.Content style={{ gap: 6 }}>
                <Text style={styles.uid}>{p.uid} · {p.accountStatus}</Text>
                <Text style={styles.cardTitle}>{p.fullName}</Text>
                <Text style={styles.meta}>
                  {p.email} · {p.mobile} · {runs} questionnaire(s)
                </Text>
                <View style={styles.row}>
                  <Button mode="outlined" onPress={() => adminUpdatePatient(p.uid, { accountStatus: 'Active' })}>
                    Activate
                  </Button>
                  <Button mode="outlined" onPress={() => adminUpdatePatient(p.uid, { accountStatus: 'Inactive' })}>
                    Deactivate
                  </Button>
                </View>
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
  scroll: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  uid: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.deepNavy },
  meta: { fontSize: 12, color: COLORS.muted },
  row: { flexDirection: 'row', gap: 8, marginTop: 6 },
});
