import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { resetPatientPassword } = useExpoStore();
  const [identifier, setIdentifier] = useState('');
  const [newPass, setNewPass] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const handleReset = () => {
    const res = resetPatientPassword(identifier, newPass);
    if (!res.ok) setMsg(res.error || 'Could not reset password.');
    else router.replace('/auth/login');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.box}>
        <Text style={styles.title}>Reset Demo Password</Text>
        <Text style={styles.sub}>Enter your registered User ID or email and choose a new password.</Text>
        {msg && <Text style={styles.err}>{msg}</Text>}
        <TextInput label="User ID or Email" mode="outlined" value={identifier} onChangeText={setIdentifier} />
        <TextInput label="New Password" mode="outlined" secureTextEntry value={newPass} onChangeText={setNewPass} />
        <Button mode="contained" buttonColor={COLORS.primary} onPress={handleReset}>
          Update Password
        </Button>
        <Button mode="text" onPress={() => router.back()}>
          Cancel
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background, padding: 20, justifyContent: 'center' },
  box: { gap: 12 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.deepNavy },
  sub: { fontSize: 13, color: COLORS.muted },
  err: { color: COLORS.danger, fontSize: 13 },
});
