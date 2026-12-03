import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, SegmentedButtons, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../src/storage/appStore';
import { EnquiryItem } from '../src/types';
import { COLORS } from '../src/theme/colors';

export default function EnquiriesScreen() {
  const router = useRouter();
  const { data, currentPatient, submitEnquiry } = useExpoStore();
  const [type, setType] = useState<EnquiryItem['type']>('Counselling');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!subject.trim() || !message.trim()) return;
    submitEnquiry({
      name: currentPatient?.fullName || 'Patient',
      email: currentPatient?.email || '',
      phone: currentPatient?.mobile || '',
      type,
      subject,
      message,
    });
    setSubject('');
    setMessage('');
    Alert.alert('Submitted', 'Your enquiry has been logged.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Button mode="text" onPress={() => router.back()}>
          ← Back
        </Button>
        <Text style={styles.topTitle}>Enquiry & Counselling</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <SegmentedButtons
          value={type}
          onValueChange={(v) => setType(v as EnquiryItem['type'])}
          buttons={[
            { value: 'Counselling', label: 'Counselling' },
            { value: 'Course Enquiry', label: 'Course' },
            { value: 'Workshop Enquiry', label: 'Workshop' },
          ]}
        />
        <TextInput label="Subject" mode="outlined" value={subject} onChangeText={setSubject} />
        <TextInput label="Message" mode="outlined" multiline numberOfLines={4} value={message} onChangeText={setMessage} />
        <Button mode="contained" buttonColor={COLORS.primary} onPress={handleSubmit}>
          Submit Enquiry
        </Button>

        <Text style={styles.sec}>History</Text>
        {data.enquiries
          .filter((e) => e.uid === currentPatient?.uid)
          .map((e) => (
            <Card key={e.id} style={styles.card}>
              <Card.Content>
                <Text style={styles.cardTitle}>{e.subject}</Text>
                <Text style={styles.meta}>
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
  topBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 12 },
  sec: { fontSize: 15, fontWeight: '800', color: COLORS.deepNavy, marginTop: 8 },
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.deepNavy },
  meta: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
});
