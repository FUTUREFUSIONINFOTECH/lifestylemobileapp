import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function AdminDashboardScreen() {
  const { data } = useExpoStore();
  const courseRev = data.courses.reduce((s, c) => s + c.price * c.purchasesCount, 0);
  const ebookRev = data.ebooks.reduce((s, b) => s + b.price * b.purchasesCount, 0);
  const totalOrders =
    data.courses.reduce((s, c) => s + c.purchasesCount, 0) +
    data.ebooks.reduce((s, b) => s + b.purchasesCount, 0);
  const pendingEnq = data.enquiries.filter((e) => e.status === 'Pending').length;

  const metrics = [
    { label: 'Registered Patients', val: String(data.patients.length) },
    { label: 'Video Courses', val: String(data.courses.length) },
    { label: 'Digital eBooks', val: String(data.ebooks.length) },
    { label: 'Total Purchases', val: String(totalOrders) },
    { label: 'Course Sales', val: `₹${courseRev.toLocaleString('en-IN')}` },
    { label: 'eBook Sales', val: `₹${ebookRev.toLocaleString('en-IN')}` },
    { label: 'Total Enquiries', val: String(data.enquiries.length) },
    { label: 'Pending Enquiries', val: String(pendingEnq) },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Super Admin Dashboard</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.grid}>
          {metrics.map((m) => (
            <Card key={m.label} style={styles.kpiCard}>
              <Card.Content>
                <Text style={styles.kpiLabel}>{m.label}</Text>
                <Text style={styles.kpiVal}>{m.val}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        <Text style={styles.sec}>Recent Registrations</Text>
        {data.patients.slice(0, 4).map((p) => (
          <Card key={p.uid} style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>
                {p.fullName} ({p.uid})
              </Text>
              <Text style={styles.meta}>
                {p.email} · Status: {p.accountStatus}
              </Text>
            </Card.Content>
          </Card>
        ))}

        <Text style={styles.sec}>Recent Purchases</Text>
        {data.orders.slice(0, 4).map((o) => (
          <Card key={o.id} style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>{o.itemTitle}</Text>
              <Text style={styles.meta}>
                {o.patientName} · ₹{o.amount.toLocaleString('en-IN')} · {o.id}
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
  scroll: { padding: 16, gap: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { width: '48%', backgroundColor: COLORS.white, borderRadius: 14 },
  kpiLabel: { fontSize: 11, color: COLORS.muted },
  kpiVal: { fontSize: 18, fontWeight: '800', color: COLORS.primary, marginTop: 4 },
  sec: { fontSize: 15, fontWeight: '800', color: COLORS.deepNavy, marginTop: 6 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.deepNavy },
  meta: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
});
