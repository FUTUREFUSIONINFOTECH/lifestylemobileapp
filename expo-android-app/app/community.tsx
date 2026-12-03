import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../src/storage/appStore';
import { COLORS } from '../src/theme/colors';

export default function CommunityScreen() {
  const router = useRouter();
  const { data, currentPatient, submitCommunityJoin, submitCommunityPost } = useExpoStore();
  const [topic, setTopic] = useState('');
  const [postText, setPostText] = useState('');

  const approvedPosts = data.communityPosts.filter((p) => p.status === 'Approved');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Button mode="text" onPress={() => router.back()}>
          ← Back
        </Button>
        <Text style={styles.topTitle}>Articles & Community</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.warn}>
          <Text style={styles.warnText}>
            Community Guidelines: All posts are moderated. Never share private medical records, lab
            reports, or prescriptions publicly.
          </Text>
        </View>

        <Text style={styles.sec}>Health & Lifestyle Articles</Text>
        {data.articles
          .filter((a) => a.published)
          .map((art) => (
            <Card key={art.id} style={styles.card}>
              <Card.Content>
                <Text style={styles.meta}>
                  {art.category} · {art.readTime}
                </Text>
                <Text style={styles.cardTitle}>{art.title}</Text>
                <Text style={styles.body}>{art.body}</Text>
              </Card.Content>
            </Card>
          ))}

        <Text style={styles.sec}>Moderated Community Posts ({approvedPosts.length})</Text>
        {approvedPosts.map((p) => (
          <Card key={p.id} style={styles.card}>
            <Card.Content>
              <Text style={styles.meta}>
                {p.authorName} · {p.topic}
              </Text>
              <Text style={styles.body}>{p.content}</Text>
            </Card.Content>
          </Card>
        ))}

        <Card style={styles.card}>
          <Card.Content style={{ gap: 10 }}>
            <Text style={styles.cardTitle}>Share a Habit Reflection</Text>
            <TextInput
              label="Reflection (no medical records)"
              mode="outlined"
              multiline
              value={postText}
              onChangeText={setPostText}
            />
            <Button
              mode="contained"
              buttonColor={COLORS.primary}
              onPress={() => {
                const res = submitCommunityPost(currentPatient?.fullName || 'Learner', 'Habit', postText);
                if (!res.ok) Alert.alert('Blocked', res.error);
                else {
                  setPostText('');
                  Alert.alert('Submitted', 'Post sent for moderator approval.');
                }
              }}
            >
              Submit Post
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content style={{ gap: 10 }}>
            <Text style={styles.cardTitle}>Request to Join Live Community</Text>
            <TextInput label="Topics of interest" mode="outlined" value={topic} onChangeText={setTopic} />
            <Button
              mode="contained"
              buttonColor={COLORS.mintDark}
              onPress={() => {
                submitCommunityJoin(currentPatient?.fullName || 'Learner', currentPatient?.email || '', topic);
                setTopic('');
                Alert.alert('Requested', 'Join request sent to Super Admin.');
              }}
            >
              Request to Join
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 12 },
  warn: { backgroundColor: '#FFFBEB', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#FDE68A' },
  warnText: { fontSize: 12, color: '#78350F' },
  sec: { fontSize: 15, fontWeight: '800', color: COLORS.deepNavy, marginTop: 6 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  meta: { fontSize: 11, color: COLORS.muted },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.deepNavy, marginTop: 4 },
  body: { fontSize: 13, color: COLORS.ink, marginTop: 4 },
});
