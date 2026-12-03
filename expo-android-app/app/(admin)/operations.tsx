import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, SegmentedButtons, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function AdminOperationsScreen() {
  const { data, adminUpdateEnquiryStatus, adminSaveQuestion, adminDeleteQuestion } = useExpoStore();
  const [tab, setTab] = useState<'enquiries' | 'questionnaire' | 'reports'>('enquiries');
  const [prompt, setPrompt] = useState('');

  const addQuickQuestion = () => {
    if (!prompt.trim()) return;
    adminSaveQuestion({
      id: `q-${Date.now()}`,
      prompt: prompt.trim(),
      options: [
        { letter: 'A', label: 'Never', score: 0 },
        { letter: 'B', label: 'Rarely', score: 1 },
        { letter: 'C', label: 'Sometimes', score: 2 },
        { letter: 'D', label: 'Often', score: 3 },
        { letter: 'E', label: 'Always', score: 4 },
      ],
    });
    setPrompt('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Operations & Reports</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <SegmentedButtons
          value={tab}
          onValueChange={(v) => setTab(v as 'enquiries' | 'questionnaire' | 'reports')}
          buttons={[
            { value: 'enquiries', label: 'Enquiries' },
            { value: 'questionnaire', label: 'Questions' },
            { value: 'reports', label: 'Reports' },
          ]}
        />

        {tab === 'enquiries' &&
          data.enquiries.map((e) => (
            <Card key={e.id} style={styles.card}>
              <Card.Content style={{ gap: 6 }}>
                <Text style={styles.cardTitle}>{e.subject}</Text>
                <Text style={styles.meta}>
                  {e.name} · {e.type} · {e.status}
                </Text>
                <Text style={styles.body}>{e.message}</Text>
                <View style={styles.row}>
                  <Button mode="outlined" onPress={() => adminUpdateEnquiryStatus(e.id, 'Contacted')}>
                    Contacted
                  </Button>
                  <Button mode="contained" buttonColor={COLORS.mintDark} onPress={() => adminUpdateEnquiryStatus(e.id, 'Completed')}>
                    Completed
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ))}

        {tab === 'questionnaire' && (
          <>
            <Card style={styles.card}>
              <Card.Content style={{ gap: 10 }}>
                <Text style={styles.cardTitle}>Add A–E Question</Text>
                <TextInput label="Question prompt" mode="outlined" value={prompt} onChangeText={setPrompt} />
                <Button mode="contained" buttonColor={COLORS.primary} onPress={addQuickQuestion}>
                  Add Question
                </Button>
              </Card.Content>
            </Card>
            {data.questions.map((q, idx) => (
              <Card key={q.id} style={styles.card}>
                <Card.Content style={{ gap: 6 }}>
                  <Text style={styles.cardTitle}>
                    Q{idx + 1}. {q.prompt}
                  </Text>
                  <Button mode="text" textColor={COLORS.danger} onPress={() => adminDeleteQuestion(q.id)}>
                    Delete
                  </Button>
                </Card.Content>
              </Card>
            ))}
          </>
        )}

        {tab === 'reports' && (
          <Card style={styles.card}>
            <Card.Content style={{ gap: 8 }}>
              <Text style={styles.cardTitle}>Institute Summary Report</Text>
              <Text style={styles.body}>Patients Registered: {data.patients.length}</Text>
              <Text style={styles.body}>Total Orders: {data.orders.length}</Text>
              <Text style={styles.body}>Questionnaire Submissions: {data.submissions.length}</Text>
              <Text style={styles.body}>Enquiries Logged: {data.enquiries.length}</Text>
            </Card.Content>
          </Card>
        )}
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
  body: { fontSize: 13, color: COLORS.ink },
  row: { flexDirection: 'row', gap: 8, marginTop: 6 },
});
