import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function WalletScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#7B7B7B';
  const successGreen = '#2E7D32';
  const dangerRed = '#D32F2F';

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'DEBIT' | 'CREDIT'>('ALL');

  const transactions = [
    {
      id: '882947201948',
      date: '21 Mar, 2026',
      amount: '+ ₹ 59.97',
      type: 'CREDIT',
      desc: 'Amount credited as incentive against plan sold to Customer ID #4492.',
      color: '#4CAF50'
    },
    {
      id: '882947201822',
      date: '19 Mar, 2026',
      amount: '- ₹ 450.00',
      type: 'DEBIT',
      desc: 'Utility bill payment for account #8820-9912. Status: Success.',
      color: '#F44336'
    },
    {
      id: '882947201755',
      date: '18 Mar, 2026',
      amount: '+ ₹ 1,200.00',
      type: 'CREDIT',
      desc: 'Wallet top-up via UPI transaction bank reference ending in 4902.',
      color: '#4CAF50'
    }
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={false} title="Godrej Care+ Saathi" onNotificationPress={() => {}} onMenuPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Wallet Card */}
          <LinearGradient
            colors={['#810055', '#590039']}
            style={styles.walletCard}
          >
             <View style={styles.cardTop}>
                <ThemedText style={styles.cardLabel}>AVAILABLE WALLET BALANCE</ThemedText>
                <View style={styles.balanceRow}>
                   <ThemedText style={styles.currency}>₹</ThemedText>
                   <ThemedText style={styles.balance}>1,307.35</ThemedText>
                </View>
             </View>
             
             <View style={styles.cardBottom}>
                <View>
                   <ThemedText style={styles.holderLabel}>ACCOUNT HOLDER</ThemedText>
                   <ThemedText style={styles.holderName}>Aditya Sharma</ThemedText>
                </View>
                <View style={styles.nfcIconBox}>
                   <MaterialIcons name="contactless" size={32} color="rgba(255, 255, 255, 0.4)" />
                </View>
             </View>
          </LinearGradient>

          {/* Quick Actions Row */}
          <View style={styles.actionRow}>
             <TouchableOpacity 
               style={styles.actionBtn}
               onPress={() => router.push('/(tabs)/wallet-verify-pan')}
             >
                <View style={[styles.actionIcon, { backgroundColor: '#ffd8e7' }]}>
                   <Ionicons name="send-outline" size={22} color={primaryPink} />
                </View>
                <ThemedText style={styles.actionLabel}>Send Money</ThemedText>
             </TouchableOpacity>

             <TouchableOpacity style={styles.actionBtn}>
                <View style={[styles.actionIcon, { backgroundColor: '#ffd8e7' }]}>
                   <Ionicons name="time-outline" size={24} color={primaryPink} />
                </View>
                <ThemedText style={styles.actionLabel}>Transaction History</ThemedText>
             </TouchableOpacity>
          </View>

          {/* Transactions Header */}
          <View style={styles.listHeader}>
             <ThemedText style={styles.listTitle}>Wallet{"\n"}Transactions</ThemedText>
             <TouchableOpacity style={styles.filterBtn}>
                <MaterialCommunityIcons name="filter-variant" size={24} color="#1B1C19" />
             </TouchableOpacity>
          </View>

          {/* Filter Toggles */}
          <View style={styles.toggleContainer}>
             <TouchableOpacity 
               style={[styles.toggleBtn, activeFilter === 'ALL' && styles.activeToggle]}
               onPress={() => setActiveFilter('ALL')}
             >
                <ThemedText style={[styles.toggleText, activeFilter === 'ALL' && styles.activeToggleText]}>ALL</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.toggleBtn, activeFilter === 'DEBIT' && styles.activeToggle]}
               onPress={() => setActiveFilter('DEBIT')}
             >
                <ThemedText style={[styles.toggleText, activeFilter === 'DEBIT' && styles.activeToggleText]}>DEBIT</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.toggleBtn, activeFilter === 'CREDIT' && styles.activeToggle]}
               onPress={() => setActiveFilter('CREDIT')}
             >
                <ThemedText style={[styles.toggleText, activeFilter === 'CREDIT' && styles.activeToggleText]}>CREDIT</ThemedText>
             </TouchableOpacity>
          </View>

          {/* Transactions List */}
          <View style={styles.transactionsList}>
             {transactions.map((txn, index) => (
                <View key={index} style={[styles.txnCard, { borderLeftColor: txn.color }]}>
                   <View style={styles.txnTop}>
                      <View>
                         <ThemedText style={styles.txnId}>TXN: {txn.id}</ThemedText>
                         <ThemedText style={styles.txnDate}>{txn.date}</ThemedText>
                      </View>
                      <ThemedText style={[styles.txnAmount, { color: txn.type === 'CREDIT' ? successGreen : dangerRed }]}>
                         {txn.amount}
                      </ThemedText>
                   </View>
                   <ThemedText style={styles.txnDesc}>{txn.desc}</ThemedText>
                </View>
             ))}
          </View>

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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
    flexGrow: 1,
  },
  walletCard: {
    borderRadius: 32,
    padding: 32,
    height: 220,
    justifyContent: 'space-between',
    marginBottom: 32,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  cardTop: {
    gap: 12,
  },
  cardLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  currency: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 6,
  },
  balance: {
    color: '#ffffff',
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: -1,
    lineHeight: 52,
    paddingTop: 8,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  holderLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 4,
  },
  holderName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  nfcIconBox: {
    opacity: 0.6,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1B1C19',
    textAlign: 'center',
    lineHeight: 20,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  listTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1B1C19',
    lineHeight: 30,
  },
  filterBtn: {
    width: 52,
    height: 52,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#f1f1ee', // slightly darker than bg
    padding: 6,
    borderRadius: 16,
    marginBottom: 32,
  },
  toggleBtn: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  activeToggle: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#7B7B7B',
  },
  activeToggleText: {
    color: '#810055',
  },
  transactionsList: {
    gap: 20,
    marginBottom: 20,
  },
  txnCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderLeftWidth: 6,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  txnTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  txnId: {
    fontSize: 10,
    fontWeight: '800',
    color: '#998d92',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  txnDate: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1B1C19',
  },
  txnAmount: {
    fontSize: 18,
    fontWeight: '900',
  },
  txnDesc: {
    fontSize: 14,
    lineHeight: 22,
    color: '#554149',
    fontWeight: '500',
  },
});
