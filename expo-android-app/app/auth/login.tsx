import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, SegmentedButtons, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function LoginScreen() {
  const router = useRouter();
  const { loginPatient, loginAdmin } = useExpoStore();
  const [role, setRole] = useState<'patient' | 'admin'>('patient');
  const [identifier, setIdentifier] = useState('DRLI98765432');
  const [password, setPassword] = useState('Patient@123');
  const [adminUser, setAdminUser] = useState('superadmin');
  const [adminPass, setAdminPass] = useState('Admin@123');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    setError(null);
    if (role === 'patient') {
      const res = loginPatient(identifier, password);
      if (!res.ok) setError(res.error || 'Login failed');
      else router.replace('/(patient)/home');
    } else {
      const res = loginAdmin(adminUser, adminPass);
      if (!res.ok) setError(res.error || 'Invalid Super Admin credentials');
      else router.replace('/(admin)/dashboard');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Image source={require('../../assets/institute-logo.webp')} style={styles.logo} />
            <Text style={styles.title}>Diabetes Reversal Lifestyle Institute</Text>
            <Text style={styles.subtitle}>Android Mobile Demo Application</Text>
          </View>

          <SegmentedButtons
            value={role}
            onValueChange={(v) => {
              setError(null);
              setRole(v as 'patient' | 'admin');
            }}
            buttons={[
              { value: 'patient', label: 'Patient App' },
              { value: 'admin', label: 'Super Admin' },
            ]}
            style={{ marginBottom: 16 }}
          />

          {error && <Text style={styles.error}>{error}</Text>}

          {role === 'patient' ? (
            <View style={styles.form}>
              <TextInput
                label="User ID / Email / Mobile"
                mode="outlined"
                value={identifier}
                onChangeText={setIdentifier}
              />
              <TextInput
                label="Password"
                mode="outlined"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
              <Button mode="contained" buttonColor={COLORS.primary} contentStyle={{ height: 48 }} onPress={handleSubmit}>
                Sign In to Patient App
              </Button>
              <Button mode="text" onPress={() => router.push('/auth/forgot-password')}>
                Forgot Password?
              </Button>
              <Button mode="outlined" onPress={() => router.push('/auth/register')}>
                New Patient? Register Account
              </Button>
            </View>
          ) : (
            <View style={styles.form}>
              <TextInput label="Admin Username" mode="outlined" value={adminUser} onChangeText={setAdminUser} />
              <TextInput
                label="Admin Password"
                mode="outlined"
                secureTextEntry
                value={adminPass}
                onChangeText={setAdminPass}
              />
              <Button mode="contained" buttonColor={COLORS.deepNavy} contentStyle={{ height: 48 }} onPress={handleSubmit}>
                Login to Super Admin Portal
              </Button>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, justifyContent: 'center', flexGrow: 1 },
  header: { alignItems: 'center', marginBottom: 24 },
  logo: { width: 72, height: 72, borderRadius: 18, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.deepNavy, textAlign: 'center' },
  subtitle: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  form: { gap: 12 },
  error: {
    backgroundColor: '#FEF2F2',
    color: COLORS.danger,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 13,
  },
});
