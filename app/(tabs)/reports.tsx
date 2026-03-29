import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ReportsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const successGreen = '#4CAF50';
  
  const [activeInterval, setActiveInterval] = useState<'Total' | 'Month' | 'Day' | 'Custom'>('Total');

  const chartData = [
    { label: 'OCT', value: 0.4, color: '#eab6d5' },
    { label: 'NOV', value: 0.5, color: '#d88ebc' },
    { label: 'DEC', value: 0.35, color: '#cc6ea9' },
    { label: 'JAN', value: 0.7, color: '#b94e8e' },
    { label: 'FEB', value: 0.6, color: '#a62e73' },
    { label: 'MAR', value: 0.85, color: '#810055' },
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
          {/* Revenue Tracking Header */}
          <View style={styles.revenueHeader}>
             <ThemedText style={styles.revenueLabel}>TOTAL REVENUE TRACKING</ThemedText>
             <View style={styles.revenueValueRow}>
                <ThemedText style={styles.revenueValue}>₹931,471</ThemedText>
                <View style={[styles.growthBadge, { backgroundColor: '#C8E6C9' }]}>
                   <ThemedText style={[styles.growthText, { color: successGreen }]}>+14.2%</ThemedText>
                </View>
             </View>
          </View>

          {/* Interval Toggle Filters */}
          <View style={styles.filterRow}>
             <TouchableOpacity 
               style={[styles.filterChip, activeInterval === 'Total' && { backgroundColor: primaryPink }]}
               onPress={() => setActiveInterval('Total')}
             >
                <ThemedText style={[styles.filterChipText, activeInterval === 'Total' && { color: '#fff' }]}>Total</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.filterChip, activeInterval === 'Month' && { backgroundColor: primaryPink }]}
               onPress={() => setActiveInterval('Month')}
             >
                <ThemedText style={[styles.filterChipText, activeInterval === 'Month' && { color: '#fff' }]}>Month</ThemedText>
             </TouchableOpacity>
             <TouchableOpacity 
               style={[styles.filterChip, activeInterval === 'Day' && { backgroundColor: primaryPink }]}
               onPress={() => setActiveInterval('Day')}
             >
                <ThemedText style={[styles.filterChipText, activeInterval === 'Day' && { color: '#fff' }]}>Day</ThemedText>
             </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={[styles.customDateChip, activeInterval === 'Custom' && { backgroundColor: primaryPink }]}
            onPress={() => setActiveInterval('Custom')}
          >
             <ThemedText style={[styles.filterChipText, activeInterval === 'Custom' && { color: '#fff' }]}>Custom</ThemedText>
             <Ionicons name="calendar-outline" size={16} color={activeInterval === 'Custom' ? '#fff' : '#666'} />
          </TouchableOpacity>

          {/* Monthly Trends Chart Card */}
          <View style={styles.chartCard}>
             <View style={styles.chartHeader}>
                <View>
                   <ThemedText style={styles.chartTitle}>Monthly Trends</ThemedText>
                   <ThemedText style={styles.chartSubtitle}>Performance comparison over the last 2 quarters</ThemedText>
                </View>
             </View>
             
             <View style={styles.legendRow}>
                <View style={[styles.legendDot, { backgroundColor: primaryPink }]} />
                <ThemedText style={styles.legendText}>Revenue</ThemedText>
             </View>

             <View style={styles.barChartContainer}>
                {chartData.map((bar, index) => (
                   <View key={index} style={styles.barColumn}>
                      <View style={styles.barBackground}>
                         <View 
                           style={[
                             styles.barFill, 
                             { height: `${bar.value * 100}%`, backgroundColor: bar.color }
                           ]} 
                         />
                      </View>
                      <ThemedText style={styles.barLabel}>{bar.label}</ThemedText>
                   </View>
                ))}
             </View>
          </View>

          {/* Metric Cards Row */}
          <View style={styles.metricsGrid}>
             <View style={styles.metricBigCard}>
                <View>
                   <ThemedText style={styles.mLabel}>PLANS SOLD</ThemedText>
                   <ThemedText style={styles.mValue}>1,240</ThemedText>
                </View>
                <View style={[styles.mIconBox, { backgroundColor: '#ffd8e7' }]}>
                   <MaterialCommunityIcons name="tag-outline" size={24} color={primaryPink} />
                </View>
             </View>

             <View style={styles.metricBigCard}>
                <View>
                   <ThemedText style={styles.mLabel}>PLAN VALUE (MRP)</ThemedText>
                   <ThemedText style={styles.mValue}>₹2.4M</ThemedText>
                </View>
                <View style={[styles.mIconBox, { backgroundColor: '#ffd8e7' }]}>
                   <Ionicons name="card-outline" size={24} color={primaryPink} />
                </View>
             </View>
          </View>

          {/* Additional Insights Section */}
          <View style={styles.insightsSection}>
             <ThemedText style={styles.sectionHeader}>Additional Insights</ThemedText>
             
             <View style={styles.insightCard}>
                <View style={[styles.insightIcon, { backgroundColor: '#C8E6C9' }]}>
                   <Ionicons name="map-outline" size={24} color="#2E7D32" />
                </View>
                <View>
                   <ThemedText style={styles.insightLabel}>TOP PERFORMING REGION</ThemedText>
                   <ThemedText style={styles.insightValue}>North Zone - 42%</ThemedText>
                </View>
             </View>

             <View style={styles.insightCard}>
                <View style={[styles.insightIcon, { backgroundColor: '#ffd8e7' }]}>
                   <MaterialCommunityIcons name="trending-up" size={24} color={primaryPink} />
                </View>
                <View>
                   <ThemedText style={styles.insightLabel}>ACTIVE AMC GROWTH</ThemedText>
                   <ThemedText style={[styles.insightValue, { color: successGreen }]}>+12% this month</ThemedText>
                </View>
             </View>
          </View>

        </ScrollView>
        <Footer activeTab="Reports" />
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
  revenueHeader: {
    marginBottom: 24,
  },
  revenueLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#7B7B7B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  revenueValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  revenueValue: {
    fontSize: 40,
    fontWeight: '900',
    color: '#1B1C19',
    letterSpacing: -1,
    paddingTop: 8,
    lineHeight: 48,
  },
  growthBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  growthText: {
    fontSize: 12,
    fontWeight: '800',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minWidth: 80,
    alignItems: 'center',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1C19',
  },
  customDateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignSelf: 'flex-start',
    marginBottom: 32,
  },
  chartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  chartHeader: {
    marginBottom: 24,
  },
  chartTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 4,
  },
  chartSubtitle: {
    fontSize: 13,
    color: '#7B7B7B',
    lineHeight: 18,
    marginBottom: 16,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 32,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1B1C19',
  },
  barChartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
    paddingBottom: 20,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barBackground: {
    width: 32, // Thinner bars for a cleaner look
    height: 140,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginBottom: 12,
  },
  barFill: {
    width: '100%',
    borderRadius: 12,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#7B7B7B',
  },
  metricsGrid: {
    gap: 20,
    marginBottom: 40,
  },
  metricBigCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  mLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#7B7B7B',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  mValue: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1B1C19',
    paddingTop: 4,
    lineHeight: 34,
  },
  mIconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightsSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 20,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 24,
    gap: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#7B7B7B',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  insightValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B1C19',
  },
});
