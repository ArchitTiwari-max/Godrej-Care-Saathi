import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PaymentScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} title="Godrej Care+ Saathi" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Step */}
          <View style={styles.centerSection}>
            <ThemedText style={styles.stepText}>STEP 05 — PAYMENT</ThemedText>
            
            <ThemedText style={styles.payableLabel}>TOTAL AMOUNT PAYABLE</ThemedText>
            
            <View style={styles.priceRow}>
              <ThemedText style={[styles.currency, { color: primaryPink }]}>₹</ThemedText>
              <ThemedText style={[styles.price, { color: primaryPink, fontFamily: Fonts.body }]}>1,999</ThemedText>
            </View>

            <View style={styles.planBadge}>
              <View style={styles.greenDot} />
              <ThemedText style={styles.planBadgeText}>Protection Plan</ThemedText>
            </View>
          </View>

          {/* Payment Method Section */}
          <View style={styles.sectionTitleRow}>
            <ThemedText style={styles.sectionTitle}>Select Payment Method</ThemedText>
          </View>

          <View style={styles.paymentMethodsRow}>
            <TouchableOpacity 
               style={styles.paymentCard} 
               activeOpacity={0.8}
               onPress={() => router.push('/(tabs)/success')}
            >
              <View style={[styles.iconBox, { backgroundColor: '#ffd8e7' }]}>
                <Ionicons name="card-outline" size={28} color={primaryPink} />
              </View>
              <ThemedText style={styles.paymentLabel}>Razorpay</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity 
               style={styles.paymentCard} 
               activeOpacity={0.8}
               onPress={() => router.push('/(tabs)/success')}
            >
              <View style={[styles.iconBox, { backgroundColor: '#ffd8e7' }]}>
                <Ionicons name="wallet-outline" size={28} color={primaryPink} />
              </View>
              <ThemedText style={styles.paymentLabel}>Google Pay</ThemedText>
            </TouchableOpacity>
          </View>

          {/* Trust Badges */}
          <View style={styles.trustBadgesRow}>
            <View style={styles.trustItem}>
              <MaterialCommunityIcons name="shield-check" size={24} color="#ABB2A7" />
              <ThemedText style={styles.trustLabel}>SSL SECURE</ThemedText>
            </View>
            <View style={styles.trustItem}>
              <MaterialCommunityIcons name="shield-outline" size={24} color="#ABB2A7" />
              <ThemedText style={styles.trustLabel}>PCI COMPLIANT</ThemedText>
            </View>
            <View style={styles.trustItem}>
              <MaterialCommunityIcons name="heart-outline" size={24} color="#ABB2A7" />
              <ThemedText style={styles.trustLabel}>ZOPPER CARE</ThemedText>
            </View>
          </View>

          {/* Security Text */}
          <ThemedText style={styles.securityText}>
            Your transaction is secured with end-to-end 256-bit encryption.
          </ThemedText>

          {/* Power Footer */}
          <View style={styles.zopperFooter}>
            <ThemedText style={styles.zopperText}>SECURE PAYMENT POWERED BY</ThemedText>
            <ThemedText style={[styles.zopperBrand, { color: primaryPink }]}>Zopper</ThemedText>
          </View>

        </ScrollView>
        <Footer activeTab="none" />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 100, // Extra space for fixed footer
    flexGrow: 1,
  },
  centerSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  stepText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#554149',
    marginBottom: 24,
    fontFamily: Fonts.light,
    alignSelf: 'flex-start',
  },
  payableLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#554149',
    letterSpacing: 1,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 10, // Prevent clipping at the top
  },
  currency: {
    fontSize: 24,
    fontWeight: '800',
    marginRight: 8,
    marginTop: 10,
  },
  price: {
    fontSize: 64,
    fontWeight: '800',
    lineHeight: 74, // Matches font size better
  },
  planBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 12,
  },
  greenDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2E7D32',
  },
  planBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B1C19',
  },
  sectionTitleRow: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1C19',
  },
  paymentMethodsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 60,
  },
  paymentCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  paymentLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B1C19',
  },
  trustBadgesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  trustItem: {
    alignItems: 'center',
    gap: 8,
  },
  trustLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#ABB2A7',
    letterSpacing: 0.5,
  },
  securityText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#998d92',
    lineHeight: 18,
    paddingHorizontal: 40,
    marginBottom: 40,
  },
  zopperFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  zopperText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#554149',
    letterSpacing: 0.5,
  },
  zopperBrand: {
    fontSize: 14,
    fontWeight: '800',
  },
});
