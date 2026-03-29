import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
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
  TextInput,
} from 'react-native';

export default function FundTransferScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const dangerRed = '#D32F2F';

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} backHref="/(tabs)/wallet-bank-details" title="Send Money" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText style={styles.sectionLabel}>TRANSACTION DETAILS</ThemedText>
          <ThemedText style={styles.title}>Executive Fund Transfer</ThemedText>

          {/* Amount Box */}
          <View style={styles.amountBox}>
             <ThemedText style={styles.amountLabel}>AMOUNT TO TRANSFER</ThemedText>
             <View style={styles.amountInputRow}>
                <ThemedText style={styles.currency}>₹</ThemedText>
                <TextInput 
                   style={styles.amountInput}
                   placeholder="0"
                   value="50000"
                   keyboardType="numeric"
                />
             </View>
             <View style={styles.amountUnderline} />
          </View>

          {/* Breakdown Card */}
          <View style={[styles.breakdownCard, { borderLeftColor: primaryPink }]}>
             <View style={styles.row}>
                <ThemedText style={styles.labelFlat}>Transfer Amount</ThemedText>
                <ThemedText style={styles.valueFlat}>₹50,000</ThemedText>
             </View>
             
             <View style={styles.row}>
                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                   <ThemedText style={[styles.labelFlat, { color: dangerRed }]}>TDS Deduction</ThemedText>
                   <View style={styles.miniBadge}><ThemedText style={styles.miniBadgeText}>2%</ThemedText></View>
                </View>
                <ThemedText style={[styles.valueFlat, { color: dangerRed }]}>-₹1,000</ThemedText>
             </View>

             <View style={styles.divider} />

             <View style={[styles.row, { marginTop: 12 }]}>
                <View>
                   <ThemedText style={[styles.labelFlat, { fontWeight: '800' }]}>NET AMOUNT TO BANK</ThemedText>
                   <ThemedText style={styles.netAmount}>₹49,000</ThemedText>
                </View>
                <View style={styles.verifiedBadge}>
                   <ThemedText style={styles.verifiedText}>VERIFIED</ThemedText>
                </View>
             </View>
          </View>

          <ThemedText style={styles.sectionLabel}>RECEIVING ACCOUNT</ThemedText>

          {/* Bank Card */}
          <View style={styles.bankCard}>
             <View style={styles.bankInfo}>
                <View style={[styles.bankIconBox, { backgroundColor: primaryPink }]}>
                   <MaterialCommunityIcons name="bank" size={28} color="#fff" />
                </View>
                <View>
                   <ThemedText style={styles.bankName}>HDFC BANK LTD</ThemedText>
                   <ThemedText style={styles.accountMask}>A/C: •••• 8842  IFSC: HDFC0001245</ThemedText>
                </View>
             </View>
             <TouchableOpacity>
                <ThemedText style={[styles.changeLink, { color: primaryPink }]}>Change</ThemedText>
             </TouchableOpacity>
          </View>

          <TouchableOpacity 
             style={[styles.sendButton, { backgroundColor: primaryPink }]}
             onPress={() => router.push('/(tabs)')}
          >
             <ThemedText style={styles.sendText}>Send to Bank Account</ThemedText>
             <Ionicons name="chevron-forward" size={20} color="#fff" />
          </TouchableOpacity>

          <ThemedText style={styles.disclaimer}>
             By clicking "Send to Bank Account", you authorize Executive Wallet to process this transaction. TDS is mandatory as per Section 194N of the Income Tax Act.
          </ThemedText>

        </ScrollView>
        <Footer activeTab="Wallet" />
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
    paddingTop: 30,
    paddingBottom: 100,
    flexGrow: 1,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#7B7B7B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#810055',
    marginBottom: 32,
    lineHeight: 34,
  },
  amountBox: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  amountLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1B1C19',
    letterSpacing: 1,
    marginBottom: 20,
    opacity: 0.7,
  },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  currency: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B1C19',
  },
  amountInput: {
    fontSize: 48,
    fontWeight: '900',
    color: '#1B1C19',
    letterSpacing: -1,
    flex: 1,
    paddingTop: 4,
  },
  amountUnderline: {
    height: 2,
    backgroundColor: '#1B1C19',
    marginTop: 8,
    width: '100%',
  },
  breakdownCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    borderLeftWidth: 6,
    marginBottom: 40,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  labelFlat: {
    fontSize: 14,
    fontWeight: '600',
    color: '#554149',
  },
  valueFlat: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B1C19',
  },
  netAmount: {
    fontSize: 28,
    fontWeight: '900',
    color: '#810055',
  },
  miniBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: '#fce4ec',
    borderRadius: 4,
  },
  miniBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#810055',
  },
  divider: {
    height: 1,
    backgroundColor: '#f5f5f5',
    marginVertical: 12,
  },
  verifiedBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#ffd8e7',
    borderRadius: 20,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#810055',
  },
  bankCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5F4EF',
    padding: 24,
    borderRadius: 24,
    marginBottom: 40,
  },
  bankInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bankIconBox: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 4,
  },
  accountMask: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7B7B7B',
  },
  changeLink: {
    fontSize: 12,
    fontWeight: '800',
  },
  sendButton: {
    height: 64,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 24,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  sendText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  disclaimer: {
    fontSize: 11,
    color: '#7B7B7B',
    lineHeight: 16,
    textAlign: 'center',
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
});
