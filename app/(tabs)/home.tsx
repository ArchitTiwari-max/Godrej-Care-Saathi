import { ScrollView, StyleSheet, View, TouchableOpacity, Image as RNImage, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts, Gradients } from '@/constants/theme';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Footer } from '@/components/global/Footer';

export default function HomeScreen() {
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu-outline" size={28} color={colors.onSurface} />
          </TouchableOpacity>
          <ThemedText type="title" style={{ color: colors.primaryContainer, fontSize: 18, fontWeight: '700', marginLeft: 12 }}>
            Godrej Care+ Saathi
          </ThemedText>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={colors.onSurface} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <ThemedText type="title" style={styles.welcomeTitle}>
            Hey Technician
          </ThemedText>
          <ThemedText style={[styles.welcomeSubtitle, { color: colors.onSurfaceVariant }]}>
            Welcome back to your daily overview.
          </ThemedText>
        </View>

        {/* Performance Dashboard */}
        <View style={styles.dashboard}>
          {/* Today's Sales Card */}
          <TouchableOpacity activeOpacity={0.95}>
            <LinearGradient
                colors={Gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.mainCard, { shadowColor: colors.text }]}
            >
              <View
                style={[
                  styles.gradientDecoration,
                  { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
                ]}
              />
              <ThemedText
                style={[
                  styles.cardLabel,
                  { color: '#ffd8e7', fontSize: 12, letterSpacing: 1.4, textTransform: 'uppercase' },
                ]}>
                Today's Sales (₹)
              </ThemedText>
              <ThemedText style={[styles.mainValue, { color: '#ffffff', lineHeight: 56 }]}>₹2,850.00</ThemedText>
              <View style={styles.growthIndicator}>
                <ThemedText style={{ color: '#ffafd3', fontSize: 14 }}>
                  📈 12% increase from yesterday
                </ThemedText>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Secondary Metrics */}
          <View style={styles.metricsGrid}>
            {/* Pending Verifications */}
            <View
              style={[
                styles.metricCard,
                { backgroundColor: colors.surfaceContainerLow, flex: 1 },
              ]}>
              <ThemedText
                style={[
                  styles.metricLabel,
                  { color: colors.onSurfaceVariant, fontSize: 14, fontWeight: '600' },
                ]}>
                Pending Verifications
              </ThemedText>
              <View style={styles.metricValue}>
                <ThemedText style={[styles.metricNumber, { color: colors.primaryContainer }]}>
                  08
                </ThemedText>
                <ThemedText
                  style={[
                    styles.metricUnit,
                    { color: colors.onSurfaceVariant, fontSize: 12, opacity: 0.6 },
                  ]}>
                  Customers
                </ThemedText>
              </View>
            </View>

            {/* Incentives Earned */}
            <View
              style={[
                styles.metricCard,
                { backgroundColor: colors.surfaceContainerLow, flex: 1 },
              ]}>
              <ThemedText
                style={[
                  styles.metricLabel,
                  { color: colors.onSurfaceVariant, fontSize: 14, fontWeight: '600' },
                ]}>
                Incentives Earned
              </ThemedText>
              <View style={styles.metricValue}>
                <ThemedText style={[styles.metricNumber, { color: '#0b4d00' }]}>
                  ₹55,650
                </ThemedText>
                <ThemedText
                  style={[
                    styles.metricUnit,
                    { color: colors.onSurfaceVariant, fontSize: 12, opacity: 0.6 },
                  ]}>
                  This Month
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Sell Service Plans CTA */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate('SellServicePlans')}
        >
          <LinearGradient
            colors={Gradients.primary}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.ctaButton}
          >
            <ThemedText style={[styles.ctaText, { fontSize: 20, fontWeight: '800' }]}>
                Sell Service Plans
            </ThemedText>
            <ThemedText style={{ fontSize: 20, marginLeft: 8, color: '#ffffff' }}>→</ThemedText>
          </LinearGradient>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <ThemedText type="subtitle" style={{ color: colors.text, marginBottom: 16 }}>
            Quick Actions
          </ThemedText>
          <View style={styles.actionsGrid}>
            {/* Pending Plans */}
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surfaceContainerLowest }]}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: 'rgba(89, 0, 57, 0.1)' },
                ]}>
                <Ionicons name="time-outline" size={24} color={colors.primaryContainer} />
              </View>
              <ThemedText style={styles.actionLabel}>
                Pending{'\n'}Plans
              </ThemedText>
            </TouchableOpacity>

            {/* Transaction History */}
            <TouchableOpacity
              style={[
                styles.actionCard,
                { backgroundColor: colors.surfaceContainerLowest },
              ]}>
              <View style={[styles.actionIcon, { backgroundColor: '#ffd8e7' }]}>
                <Ionicons name="receipt-outline" size={24} color="#810055" />
              </View>
              <ThemedText style={styles.actionLabel}>
                Transaction{'\n'}History
              </ThemedText>
            </TouchableOpacity>

            {/* KYC Status */}
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surfaceContainerLowest }]}>
              <View style={[styles.actionIcon, { backgroundColor: '#aef596' }]}>
                <Ionicons name="id-card-outline" size={24} color="#16a34a" />
              </View>
              <ThemedText style={styles.actionLabel}>
                KYC Status
              </ThemedText>
            </TouchableOpacity>
            
            {/* AMC Price Sheet */}
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surfaceContainerLowest }]}>
              <View style={[styles.actionIcon, { backgroundColor: '#f3e8ff' }]}>
                <Ionicons name="shield-checkmark-outline" size={24} color="#9333ea" />
              </View>
              <ThemedText style={styles.actionLabel}>
                AMC Price{'\n'}Sheet
              </ThemedText>
            </TouchableOpacity>
            
            {/* EW Price Sheet */}
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surfaceContainerLowest }]}>
              <View style={[styles.actionIcon, { backgroundColor: '#dbeafe' }]}>
                <Ionicons name="build-outline" size={24} color="#3b82f6" />
              </View>
              <ThemedText style={styles.actionLabel}>
                EW Price{'\n'}Sheet
              </ThemedText>
            </TouchableOpacity>

            <View style={{ width: '31%' }} />
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
      <Footer activeTab="Home" />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  menuButton: {
    padding: 8,
  },
  menuIcon: {
    fontSize: 24,
  },
  notificationButton: {
    padding: 8,
  },
  notificationIcon: {
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
  },
  welcomeSection: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -0.9,
    marginBottom: 8,
    lineHeight: 46,
    paddingBottom: 4, // Prevents bottom clipping of 'y'
  },
  welcomeSubtitle: {
    fontSize: 16,
    opacity: 0.8,
  },
  dashboard: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  mainCard: {
    borderRadius: 24,
    padding: 32,
    marginBottom: 24,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  gradientDecoration: {
    position: 'absolute',
    width: 256,
    height: 256,
    borderRadius: 9999,
    top: -80,
    right: -80,
    opacity: 0.3,
  },
  cardLabel: {
    fontWeight: '600',
    marginBottom: 16,
    zIndex: 1,
  },
  mainValue: {
    fontSize: 48,
    fontWeight: '800',
    marginBottom: 16,
    zIndex: 1,
    lineHeight: 56,
  },
  growthIndicator: {
    marginTop: 16,
    paddingTop: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  metricCard: {
    borderRadius: 24,
    padding: 24,
    justifyContent: 'space-between',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  metricLabel: {
    marginBottom: 16,
  },
  metricValue: {
    flexDirection: 'column',
  },
  metricNumber: {
    fontFamily: Fonts.display,
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 4,
    lineHeight: 36,
  },
  metricUnit: {
    fontWeight: 'normal',
  },
  ctaButton: {
    marginHorizontal: 24,
    marginBottom: 32,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  ctaText: {
    color: '#ffffff',
    textAlign: 'center',
    flex: 1,
  },
  quickActionsSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  actionCard: {
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(219, 191, 201, 0.2)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    width: '31%', // Exactly 3 items per row
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1b1c19',
    textAlign: 'center',
    lineHeight: 14,
  },
});
