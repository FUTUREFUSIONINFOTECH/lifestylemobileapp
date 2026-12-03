import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Bell, BookOpen, ClipboardCheck, GraduationCap, HeartHandshake, Users } from 'lucide-react-native';
import { useExpoStore } from '../../src/storage/appStore';
import { COLORS } from '../../src/theme/colors';

export default function PatientHomeScreen() {
  const router = useRouter();
  const { data, currentPatient, hasPurchased } = useExpoStore();
  const courses = data.courses.filter((c) => c.published);
  const ebooks = data.ebooks.filter((b) => b.published);
  const activeAnnouncement = data.announcements.find((a) => a.active);
  const unreadCount = data.notifications.filter(
    (n) => (!n.uid || n.uid === currentPatient?.uid) && !n.readByUids.includes(currentPatient?.uid || '')
  ).length;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <Image source={require('../../assets/institute-logo.webp')} style={styles.logo} />
          <View>
            <Text style={styles.smallLabel}>{data.settings.shortName}</Text>
            <Text style={styles.greeting}>Hello, {currentPatient?.fullName || 'Learner'}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.bellBtn} onPress={() => router.push('/notifications')}>
          <Bell size={22} color={COLORS.deepNavy} />
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Profile Summary */}
        <View style={styles.heroCard}>
          <Text style={styles.heroUid}>Patient ID · {currentPatient?.uid}</Text>
          <Text style={styles.heroName}>{currentPatient?.fullName}</Text>
          <Text style={styles.heroSub}>
            {courses.filter((c) => hasPurchased(c.id)).length} Enrolled Courses ·{' '}
            {data.submissions.filter((s) => s.uid === currentPatient?.uid).length} Wellness Check-ins
          </Text>
        </View>

        {/* Announcement Banner */}
        {activeAnnouncement && (
          <View style={styles.announcement}>
            <Text style={styles.annLabel}>Institute Announcement · {activeAnnouncement.date}</Text>
            <Text style={styles.annTitle}>{activeAnnouncement.title}</Text>
            <Text style={styles.annBody}>{activeAnnouncement.body}</Text>
          </View>
        )}

        {/* Wellness Questionnaire Shortcut */}
        <Card style={styles.card}>
          <Card.Content style={styles.rowBetween}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={styles.cardTitle}>Wellness Questionnaire</Text>
              <Text style={styles.muted}>
                Self-reflection check-in ({data.questions.length} questions · A–E). Not a diagnosis.
              </Text>
            </View>
            <Button mode="contained" buttonColor={COLORS.primary} onPress={() => router.push('/questionnaire')}>
              Start
            </Button>
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.grid}>
          {[
            { label: 'Courses', icon: GraduationCap, route: '/(patient)/courses' as const },
            { label: 'eBooks', icon: BookOpen, route: '/(patient)/ebooks' as const },
            { label: 'Counselling', icon: HeartHandshake, route: '/enquiries' as const },
            { label: 'Community', icon: Users, route: '/community' as const },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity key={item.label} style={styles.quickCard} onPress={() => router.push(item.route)}>
                <Icon size={22} color={COLORS.primary} />
                <Text style={styles.quickLabel}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Featured Courses */}
        <Text style={styles.sectionTitle}>Featured Courses</Text>
        {courses.slice(0, 3).map((course) => (
          <Card
            key={course.id}
            style={styles.card}
            onPress={() => router.push(`/course/${course.id}`)}
          >
            <Card.Content>
              <Text style={styles.meta}>
                {course.category} · {course.lessons.length} lessons
              </Text>
              <Text style={styles.cardTitle}>{course.title}</Text>
              <Text style={styles.muted} numberOfLines={2}>
                {course.description}
              </Text>
              <Text style={styles.price}>
                {hasPurchased(course.id) ? 'Enrolled · Open Course →' : `₹${course.price.toLocaleString('en-IN')}`}
              </Text>
            </Card.Content>
          </Card>
        ))}

        {/* Featured eBooks */}
        <Text style={styles.sectionTitle}>Featured eBooks</Text>
        {ebooks.slice(0, 2).map((book) => (
          <Card
            key={book.id}
            style={styles.card}
            onPress={() => router.push(`/ebook/${book.id}`)}
          >
            <Card.Content>
              <Text style={styles.meta}>Digital eBook · {book.pagesCount} pages</Text>
              <Text style={styles.cardTitle}>{book.title}</Text>
              <Text style={styles.muted}>{book.author}</Text>
              <Text style={styles.price}>
                {hasPurchased(book.id) ? 'In My eBooks · Read →' : `₹${book.price.toLocaleString('en-IN')}`}
              </Text>
            </Card.Content>
          </Card>
        ))}

        <View style={styles.disclaimer}>
          <ClipboardCheck size={16} color={COLORS.deepNavy} />
          <Text style={styles.disclaimerText}>{data.settings.medicalDisclaimer}</Text>
        </View>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 38, height: 38, borderRadius: 10 },
  smallLabel: { fontSize: 11, color: COLORS.muted },
  greeting: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy },
  bellBtn: { padding: 10, borderRadius: 12, backgroundColor: COLORS.skySurface },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.primary,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: '700' },
  scroll: { padding: 16, gap: 14, paddingBottom: 32 },
  heroCard: { backgroundColor: COLORS.deepNavy, borderRadius: 18, padding: 18 },
  heroUid: { color: '#CBE7FA', fontSize: 12 },
  heroName: { color: COLORS.white, fontSize: 20, fontWeight: '800', marginTop: 4 },
  heroSub: { color: '#DCEFFA', fontSize: 12, marginTop: 6 },
  announcement: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
  },
  annLabel: { fontSize: 11, fontWeight: '700', color: COLORS.mintDark },
  annTitle: { fontSize: 15, fontWeight: '700', color: '#064E3B', marginTop: 2 },
  annBody: { fontSize: 12, color: '#065F46', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.deepNavy, marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quickCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },
  quickLabel: { fontSize: 14, fontWeight: '700', color: COLORS.deepNavy },
  card: { backgroundColor: COLORS.white, borderRadius: 16 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  meta: { fontSize: 11, color: COLORS.muted, marginBottom: 4 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.deepNavy },
  muted: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
  price: { fontSize: 14, fontWeight: '800', color: COLORS.primary, marginTop: 8 },
  disclaimer: {
    flexDirection: 'row',
    gap: 8,
    padding: 14,
    borderRadius: 14,
    backgroundColor: COLORS.skySurface,
  },
  disclaimerText: { flex: 1, fontSize: 11, color: COLORS.muted, lineHeight: 16 },
});
