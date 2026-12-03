import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Card, ProgressBar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../src/storage/appStore';
import { QuestionnaireSubmission } from '../src/types';
import { COLORS } from '../src/theme/colors';

export default function QuestionnaireScreen() {
  const router = useRouter();
  const { data, submitQuestionnaire } = useExpoStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuestionnaireSubmission | null>(null);

  const q = data.questions[step];

  const handleSubmit = () => {
    const payload = data.questions.map((item) => ({
      questionId: item.id,
      optionIndex: answers[item.id] ?? 0,
    }));
    const res = submitQuestionnaire(payload);
    if (res) setResult(res);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Button mode="text" onPress={() => router.back()}>
          ← Back
        </Button>
        <Text style={styles.topTitle}>Wellness Questionnaire</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Self-reflection only. Scores are not a medical diagnosis or treatment plan.
          </Text>
        </View>

        {result ? (
          <Card style={styles.card}>
            <Card.Content style={{ alignItems: 'center', gap: 8 }}>
              <Text style={styles.score}>{result.percent}%</Text>
              <Text style={styles.band}>{result.band}</Text>
              <Text style={styles.meta}>
                Score: {result.score} / {result.maxScore}
              </Text>
              <Button
                mode="contained"
                buttonColor={COLORS.primary}
                onPress={() => {
                  setResult(null);
                  setAnswers({});
                  setStep(0);
                }}
              >
                Retake
              </Button>
            </Card.Content>
          </Card>
        ) : (
          q && (
            <Card style={styles.card}>
              <Card.Content style={{ gap: 12 }}>
                <Text style={styles.meta}>
                  Question {step + 1} of {data.questions.length}
                </Text>
                <ProgressBar progress={(step + 1) / data.questions.length} color={COLORS.primary} />
                <Text style={styles.prompt}>{q.prompt}</Text>
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === idx;
                  return (
                    <TouchableOpacity
                      key={opt.letter}
                      style={[styles.option, selected && styles.optionActive]}
                      onPress={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                    >
                      <Text style={styles.optText}>
                        {opt.letter}. {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <Button mode="outlined" disabled={step === 0} onPress={() => setStep((s) => s - 1)}>
                    Previous
                  </Button>
                  {step < data.questions.length - 1 ? (
                    <Button
                      mode="contained"
                      style={{ flex: 1 }}
                      disabled={answers[q.id] === undefined}
                      onPress={() => setStep((s) => s + 1)}
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      mode="contained"
                      buttonColor={COLORS.mintDark}
                      style={{ flex: 1 }}
                      disabled={answers[q.id] === undefined}
                      onPress={handleSubmit}
                    >
                      Submit
                    </Button>
                  )}
                </View>
              </Card.Content>
            </Card>
          )
        )}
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
  },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 14 },
  notice: { backgroundColor: COLORS.skySurface, padding: 12, borderRadius: 12 },
  noticeText: { fontSize: 12, color: COLORS.deepNavy },
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  meta: { fontSize: 12, color: COLORS.muted },
  prompt: { fontSize: 17, fontWeight: '700', color: COLORS.deepNavy },
  option: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  optionActive: { borderColor: COLORS.primary, backgroundColor: COLORS.skyTint },
  optText: { fontSize: 14, color: COLORS.ink },
  score: { fontSize: 36, fontWeight: '800', color: COLORS.primary },
  band: { fontSize: 18, fontWeight: '700', color: COLORS.deepNavy },
});
