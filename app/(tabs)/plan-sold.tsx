import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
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

export default function PlanSoldScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';
  
  const [activeTab, setActiveTab] = useState<'AMC' | 'EW'>('AMC');
  const [timeFilter, setTimeFilter] = useState<'Today' | 'Month' | 'Total'>('Today');

  const transactions = [
    {
      id: 'UNK77010',
      name: 'Anjali Sharma',
      date: '20 Oct 2023',
      status: 'ACTIVE',
      payment: 'Success',
      method: 'UPI / Digital',
      statusColor: '#4CAF50',
      icon: 'checkmark-circle',
      payMethodIcon: 'wallet-outline'
    },
    {
      id: 'UNK77011',
      name: 'Rajesh Kumar',
      date: '18 Oct 2023',
      status: 'PENDING',
      payment: 'Pending',
      method: 'Direct Invoice',
      statusColor: '#FFA726',
      icon: 'ellipsis-horizontal-circle',
      payMethodIcon: 'receipt-outline'
    },
    {
      id: 'UNK77012',
      name: 'Suresh Varma',
      date: '15 Oct 2023',
      status: 'ACTIVE',
      payment: 'Success',
      method: 'Card / POS',
      statusColor: '#4CAF50',
      icon: 'checkmark-circle',
      payMethodIcon: 'card-outline'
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
          {/* Top Toggle Switch */}
          <View style={styles.tabToggleContainer}>
             <TouchableOpacity 
               style={[styles.tabButton, activeTab === 'AMC' && { backgroundColor: primaryPink }]}
               onPress={() => setActiveTab('AMC')}
             >
                <ThemedText style={[styles.tabButtonText, activeTab === 'AMC' && { color: '#fff' }]}>AMC Sold</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.tabButton, activeTab === 'EW' && { backgroundColor: primaryPink }]}
               onPress={() => setActiveTab('EW')}
             >
                <ThemedText style={[styles.tabButtonText, activeTab === 'EW' && { color: '#fff' }]}>EW Sold</ThemedText>
             </TouchableOpacity>
          </View>

          {/* Time Filter Chips */}
          <View style={styles.filterChipsRow}>
             <TouchableOpacity 
               style={[styles.chip, timeFilter === 'Today' && { backgroundColor: primaryPink }]}
               onPress={() => setTimeFilter('Today')}
             >
                <ThemedText style={[styles.chipText, timeFilter === 'Today' && { color: '#fff' }]}>Today</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.chip, timeFilter === 'Month' && { backgroundColor: primaryPink }]}
               onPress={() => setTimeFilter('Month')}
             >
                <ThemedText style={[styles.chipText, timeFilter === 'Month' && { color: '#fff' }]}>This Month</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.chip, timeFilter === 'Total' && { backgroundColor: primaryPink }]}
               onPress={() => setTimeFilter('Total')}
             >
                <ThemedText style={[styles.chipText, timeFilter === 'Total' && { color: '#fff' }]}>Total</ThemedText>
             </TouchableOpacity>
          </View>

          {/* Search Bar Row */}
          <View style={styles.searchRow}>
             <View style={styles.searchContainer}>
                <Ionicons name="search-outline" size={20} color="#666" style={styles.searchIcon} />
                <TextInput 
                   placeholder="Search Customer, Mobile, or Plan ID"
                   style={styles.searchInput}
                   placeholderTextColor="#666"
                />
             </View>
             <TouchableOpacity style={styles.filterBtn}>
                <MaterialCommunityIcons name="filter-variant" size={24} color="#1B1C19" />
             </TouchableOpacity>
          </View>

          {/* List Header */}
          <View style={styles.listHeader}>
             <ThemedText style={styles.listHeaderText}>RECENT TRANSACTIONS</ThemedText>
             <TouchableOpacity style={styles.sortBtn}>
                <ThemedText style={styles.sortText}>SORT BY: <ThemedText style={{ color: primaryPink }}>NEWEST</ThemedText></ThemedText>
                <Ionicons name="chevron-down" size={14} color={primaryPink} />
             </TouchableOpacity>
          </View>

          {/* Transaction Cards List */}
          <View style={styles.transactionsList}>
             {transactions.map((item, idx) => (
                <View key={idx} style={[styles.transCard, { borderLeftColor: primaryPink }]}>
                   <View style={styles.cardTopRow}>
                      <View>
                         <ThemedText style={styles.customerName}>{item.name}</ThemedText>
                         <ThemedText style={styles.planId}>{item.id}</ThemedText>
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                         <View style={[styles.statusBadge, { backgroundColor: item.status === 'ACTIVE' ? '#E8F5E9' : '#FFF3E0' }]}>
                            <ThemedText style={[styles.statusText, { color: item.statusColor }]}>{item.status}</ThemedText>
                         </View>
                         <ThemedText style={styles.dateText}>{item.date}</ThemedText>
                      </View>
                   </View>
                   
                   <View style={styles.cardDivider} />

                   <View style={styles.cardBottomRow}>
                      <View style={styles.infoGroup}>
                         <View style={[styles.infoIconBox, { backgroundColor: item.status === 'ACTIVE' ? '#E8F5E9' : '#FFF3E0' }]}>
                            <Ionicons name={item.icon as any} size={18} color={item.statusColor} />
                         </View>
                         <View>
                            <ThemedText style={styles.infoLabel}>PAYMENT</ThemedText>
                            <ThemedText style={[styles.infoValue, { color: item.statusColor }]}>{item.payment}</ThemedText>
                         </View>
                      </View>
                      
                      <View style={styles.infoGroup}>
                         <View style={[styles.infoIconBox, { backgroundColor: '#F3E5F5' }]}>
                            <Ionicons name={item.payMethodIcon as any} size={18} color={primaryPink} />
                         </View>
                         <View>
                            <ThemedText style={styles.infoLabel}>METHOD</ThemedText>
                            <ThemedText style={styles.infoValue}>{item.method}</ThemedText>
                         </View>
                      </View>
                   </View>
                </View>
             ))}
          </View>

          {/* Quick Metrics Card */}
          <View style={[styles.metricsCard, { backgroundColor: primaryPink }]}>
             <ThemedText style={styles.metricsTitle}>Quick Metrics</ThemedText>
             <ThemedText style={styles.metricsSubtitle}>Overview for October Cycle</ThemedText>
             
             <View style={styles.metricsRow}>
                <View style={styles.metricItem}>
                   <ThemedText style={styles.metricBigValue}>124</ThemedText>
                   <ThemedText style={styles.metricLabel}>TOTAL SOLD</ThemedText>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metricItem}>
                   <ThemedText style={styles.metricBigValue}>₹4.2k</ThemedText>
                   <ThemedText style={styles.metricLabel}>REVENUE</ThemedText>
                </View>
             </View>
          </View>

        </ScrollView>
        <Footer activeTab="PlanSold" />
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
    paddingTop: 20,
    paddingBottom: 100,
    flexGrow: 1,
  },
  tabToggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 6,
    borderRadius: 12,
    marginBottom: 24,
  },
  tabButton: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  tabButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1C19',
  },
  filterChipsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#554149',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    height: 56,
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1B1C19',
    fontWeight: '500',
  },
  filterBtn: {
    width: 56,
    height: 56,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  listHeaderText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1B1C19',
    letterSpacing: 1,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    fontSize: 11,
    fontWeight: '800',
  },
  transactionsList: {
    gap: 20,
    marginBottom: 40,
  },
  transCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderLeftWidth: 6,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  customerName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 4,
  },
  planId: {
    fontSize: 12,
    color: '#7B7B7B',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    color: '#7B7B7B',
    fontWeight: '700',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginBottom: 16,
  },
  cardBottomRow: {
    flexDirection: 'row',
    gap: 24,
  },
  infoGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1B1C19',
  },
  metricsCard: {
    borderRadius: 32,
    padding: 24,
    marginBottom: 20,
  },
  metricsTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 4,
  },
  metricsSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 24,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricBigValue: {
    fontSize: 36,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: 'rgba(255, 255, 255, 0.6)',
    letterSpacing: 1,
  },
  metricDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
});
