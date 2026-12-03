import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Checkbox, SegmentedButtons, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { PatientAccount } from '../../src/types';
import { COLORS } from '../../src/theme/colors';

export default function RegisterScreen() {
  const router = useRouter();
  const { registerPatient } = useExpoStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [age, setAge] = useState('38');
  const [gender, setGender] = useState<PatientAccount['gender']>('Female');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = () => {
    setError(null);
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Password and Confirm Password must match.');
      return;
    }
    const res = registerPatient({
      fullName,
      email,
      mobile,
      age: Number(age) || 35,
      gender,
      address,
      password,
      consentAccepted: consent,
    });
    if (!res.ok) setError(res.error || 'Registration failed');
    else router.replace('/(patient)/home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Patient Registration</Text>
          <Text style={styles.sub}>Create a persistent demo account on this device.</Text>
          {error && <Text style={styles.error}>{error}</Text>}

          <View style={styles.form}>
            <TextInput label="Full Name *" mode="outlined" value={fullName} onChangeText={setFullName} />
            <TextInput label="Email *" mode="outlined" keyboardType="email-address" value={email} onChangeText={setEmail} />
            <TextInput label="Mobile Number *" mode="outlined" keyboardType="phone-pad" value={mobile} onChangeText={setMobile} />
            <TextInput label="Age *" mode="outlined" keyboardType="numeric" value={age} onChangeText={setAge} />
            <SegmentedButtons
              value={gender}
              onValueChange={(v) => setGender(v as PatientAccount['gender'])}
              buttons={[
                { value: 'Female', label: 'Female' },
                { value: 'Male', label: 'Male' },
                { value: 'Other', label: 'Other' },
              ]}
            />
            <TextInput label="Address *" mode="outlined" multiline value={address} onChangeText={setAddress} />
            <TextInput label="Password *" mode="outlined" secureTextEntry value={password} onChangeText={setPassword} />
            <TextInput label="Confirm Password *" mode="outlined" secureTextEntry value={confirm} onChangeText={setConfirm} />

            <View style={styles.consentRow}>
              <Checkbox status={consent ? 'checked' : 'unchecked'} onPress={() => setConsent((c) => !c)} />
              <Text style={styles.consentText} onPress={() => setConsent((c) => !c)}>
                I understand this is a lifestyle education demo app and consent to local storage of my registration profile.
              </Text>
            </View>

            <Button mode="contained" buttonColor={COLORS.primary} contentStyle={{ height: 48 }} onPress={handleRegister}>
              Create Patient Account
            </Button>
            <Button mode="text" onPress={() => router.back()}>
              Back to Sign In
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, gap: 12 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.deepNavy },
  sub: { fontSize: 13, color: COLORS.muted, marginBottom: 8 },
  form: { gap: 10 },
  consentRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 4 },
  consentText: { flex: 1, fontSize: 12, color: COLORS.muted, lineHeight: 18 },
  error: { backgroundColor: '#FEF2F2', color: COLORS.danger, padding: 12, borderRadius: 12, fontSize: 13 },
});
