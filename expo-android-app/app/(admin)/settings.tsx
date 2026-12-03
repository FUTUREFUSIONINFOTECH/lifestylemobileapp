import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function AdminSettingsScreen() {
  const router = useRouter();
  const { data, adminUpdateSettings, logout, resetDemoData } = useExpoStore();
  const [banner, setBanner] = useState(data.settings.announcementBanner);
  const [newPass, setNewPass] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Admin Settings</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.card}>
          <Card.Content style={{ gap: 10 }}>
            <Text style={styles.cardTitle}>Announcement Banner</Text>
            <TextInput mode="outlined" multiline value={banner} onChangeText={setBanner} />
            <Button
              mode="contained"
              buttonColor={COLORS.primary}
              onPress={() => {
                adminUpdateSettings({ announcementBanner: banner });
                Alert.alert('Saved', 'Banner updated for patients.');
              }}
            >
              Save Settings
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content style={{ gap: 10 }}>
            <Text style={styles.cardTitle}>Change Super Admin Password</Text>
            <TextInput
              label="New Password"
              mode="outlined"
              secureTextEntry
              value={newPass}
              onChangeText={setNewPass}
            />
            <Button
              mode="outlined"
              onPress={() => {
                if (newPass.length < 6) {
                  Alert.alert('Invalid', 'Minimum 6 characters required.');
                  return;
                }
                adminUpdateSettings({ adminPassword: newPass });
                setNewPass('');
                Alert.alert('Updated', 'Admin password updated.');
              }}
            >
              Update Password
            </Button>
          </Card.Content>
        </Card>

        <Button mode="outlined" onPress={resetDemoData}>
          Reset Demo Data
        </Button>
        <Button
          mode="contained"
          buttonColor={COLORS.danger}
          onPress={() => {
            logout();
            router.replace('/auth/login');
          }}
        >
          Logout Super Admin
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
  card: { backgroundColor: COLORS.white, borderRadius: 14 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.deepNavy },
});
