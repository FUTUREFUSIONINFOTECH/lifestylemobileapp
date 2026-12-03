import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function ActivityScreen() {
  const router = useRouter();
  const { data, currentPatient } = useExpoStore();
  const myOrders = data.orders.filter((o) => o.uid === currentPatient?.uid);
  const myQuiz = data.submissions.filter((s) => s.uid === currentPatient?.uid);
  const myEnquiries = data.enquiries.filter((e) => e.uid === currentPatient?.uid);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Activity & History</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.quickRow}>
          <Button mode="outlined" onPress={() => router.push('/questionnaire')} style={{ flex: 1 }}>
            Questionnaire
          </Button>
          <Button mode="outlined" onPress={() => router.push('/enquiries')} style={{ flex: 1 }}>
            Enquiries
          </Button>
        </View>

        <Text style={styles.sec}>Purchase History ({myOrders.length})</Text>
        {myOrders.map((o) => (
          <Card key={o.id} style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>{o.itemTitle}</Text>
              <Text style={styles.muted}>
                {o.id} · {o.itemType} · ₹{o.amount.toLocaleString('en-IN')} · {o.status}
              </Text>
            </Card.Content>
          </Card>
        ))}

        <Text style={styles.sec}>Wellness Questionnaire History ({myQuiz.length})</Text>
        {myQuiz.map((q) => (
          <Card key={q.id} style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>
                {q.band} ({q.percent}%)
              </Text>
              <Text style={styles.muted}>
                Score {q.score}/{q.maxScore} · {new Date(q.submittedAt).toLocaleDateString()}
              </Text>
            </Card.Content>
          </Card>
        ))}

        <Text style={styles.sec}>Enquiry History ({myEnquiries.length})</Text>
        {myEnquiries.map((e) => (
          <Card key={e.id} style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>{e.subject}</Text>
              <Text style={styles.muted}>
                {e.type} · Status: {e.status}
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
  scroll: { padding: 16, gap: 10 },
  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  sec: { fontSize: 15, fontWeight: '800', color: COLORS.deepNavy, marginTop: 8 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.deepNavy },
  muted: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
});
