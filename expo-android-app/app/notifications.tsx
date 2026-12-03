import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../src/storage/appStore';
import { COLORS } from '../src/theme/colors';

export default function NotificationsScreen() {
  const router = useRouter();
  const { data, currentPatient, markAllNotificationsRead } = useExpoStore();
  const items = data.notifications.filter((n) => !n.uid || n.uid === currentPatient?.uid);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Button mode="text" onPress={() => router.back()}>
          ← Back
        </Button>
        <Text style={styles.topTitle}>Notifications</Text>
        <Button mode="text" onPress={markAllNotificationsRead}>
          Mark Read
        </Button>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {items.map((n) => (
          <Card key={n.id} style={styles.card}>
            <Card.Content>
              <Text style={styles.meta}>
                {n.category} · {new Date(n.createdAt).toLocaleDateString()}
              </Text>
              <Text style={styles.cardTitle}>{n.title}</Text>
              <Text style={styles.body}>{n.message}</Text>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 10 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  meta: { fontSize: 11, color: COLORS.primary },
  cardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.deepNavy, marginTop: 4 },
  body: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
});
