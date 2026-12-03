import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function ProfileScreen() {
  const router = useRouter();
  const { currentPatient, updatePatientProfile, logout, resetDemoData } = useExpoStore();
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(currentPatient?.fullName || '');
  const [mobile, setMobile] = useState(currentPatient?.mobile || '');
  const [address, setAddress] = useState(currentPatient?.address || '');

  if (!currentPatient) return null;

  const handleSave = () => {
    updatePatientProfile(currentPatient.uid, { fullName, mobile, address });
    setEditing(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Patient Profile</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.card}>
          <Card.Content style={{ gap: 6 }}>
            <Text style={styles.uid}>{currentPatient.uid}</Text>
            <Text style={styles.name}>{currentPatient.fullName}</Text>
            <Text style={styles.meta}>
              {currentPatient.email} · {currentPatient.mobile}
            </Text>
            <Text style={styles.meta}>
              Age {currentPatient.age} · {currentPatient.gender}
            </Text>
            <Text style={styles.meta}>{currentPatient.address}</Text>
            <Button mode="outlined" onPress={() => setEditing((v) => !v)} style={{ marginTop: 8 }}>
              {editing ? 'Cancel Edit' : 'Edit Profile'}
            </Button>
          </Card.Content>
        </Card>

        {editing && (
          <Card style={styles.card}>
            <Card.Content style={{ gap: 10 }}>
              <TextInput label="Full Name" mode="outlined" value={fullName} onChangeText={setFullName} />
              <TextInput label="Mobile" mode="outlined" value={mobile} onChangeText={setMobile} />
              <TextInput label="Address" mode="outlined" value={address} onChangeText={setAddress} />
              <Button mode="contained" buttonColor={COLORS.primary} onPress={handleSave}>
                Save Changes
              </Button>
            </Card.Content>
          </Card>
        )}

        <Button mode="outlined" onPress={() => router.push('/community')}>
          Community & Articles
        </Button>
        <Button mode="outlined" onPress={() => router.push('/notifications')}>
          Notifications
        </Button>
        <Button mode="outlined" onPress={resetDemoData}>
          Reset Demo Data
        </Button>
        <Button
          mode="contained"
          buttonColor={COLORS.danger}
          onPress={() =>
            Alert.alert('Logout', 'Sign out from this patient session?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Logout',
                style: 'destructive',
                onPress: () => {
                  logout();
                  router.replace('/auth/login');
                },
              },
            ])
          }
        >
          Logout
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 16, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.deepNavy },
  scroll: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  uid: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  name: { fontSize: 19, fontWeight: '800', color: COLORS.deepNavy },
  meta: { fontSize: 13, color: COLORS.muted },
});
