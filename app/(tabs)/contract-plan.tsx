import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ContractPlanScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const [selectedYear, setSelectedYear] = useState('2');

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';
  const cardLightBg = '#EAE9E4';

  const years = [
    { id: '1', label: '1', sub: 'YEAR' },
    { id: '2', label: '2', sub: 'YEARS', recommended: true },
    { id: '3', label: '3', sub: 'YEARS' },
    { id: '4', label: '4', sub: 'YEARS' },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header 
          showBackButton={true} 
          backHref="/(tabs)/selected-product"
          title="Godrej Care+ Saathi" 
          onNotificationPress={() => {}} 
        />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Texts */}
          <View style={styles.titleSection}>
            <ThemedText style={styles.stepText}>STEP 03 — CREATE CONTRACT</ThemedText>
            <ThemedText type="title" style={[styles.title, { color: primaryPink }]}>
              Select Contract Plan
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Protect your investment with professional care.
            </ThemedText>
          </View>

          {/* Current Product Summary Card */}
          <View style={[styles.productSummaryCard, { borderLeftColor: primaryPink }]}>
             <View style={styles.summaryHeader}>
                <View>
                  <ThemedText style={styles.summaryLabel}>CURRENT PRODUCT</ThemedText>
                  <ThemedText style={styles.summaryTitle}>Split AC</ThemedText>
                  <ThemedText style={styles.summarySub}>Godrej 1.5 Ton</ThemedText>
                </View>
                <View style={styles.productIconBox}>
                   <Ionicons name="snow" size={24} color={primaryPink} />
                </View>
             </View>
             <View style={styles.summaryDetails}>
                <View style={styles.detailItem}>
                  <ThemedText style={styles.detailLabel}>SERIAL NUMBER</ThemedText>
                  <ThemedText style={styles.detailValue}>SN-8829-1234</ThemedText>
                </View>
                <View style={styles.detailItem}>
                  <ThemedText style={styles.detailLabel}>PURCHASE DATE</ThemedText>
                  <ThemedText style={styles.detailValue}>15 Nov 2023</ThemedText>
                </View>
             </View>
          </View>

          {/* Select Contract Type */}
          <View style={styles.sectionHeader}>
            <ThemedText style={[styles.sectionTitle, { color: primaryPink }]}>SELECT CONTRACT TYPE</ThemedText>
          </View>
          <TouchableOpacity style={styles.dropdownSelector}>
             <ThemedText style={styles.dropdownText}>Upto 1.5 Ton 1.5- 3years age</ThemedText>
             <Ionicons name="chevron-down" size={20} color={textGrey} />
          </TouchableOpacity>

          {/* Duration Section */}
          <View style={styles.durationTitleRow}>
            <ThemedText style={styles.durationTitle}>Duration</ThemedText>
            <View style={styles.recommendedBadge}>
               <ThemedText style={styles.recommendedText}>Recommended: 2 Years</ThemedText>
            </View>
          </View>

          <View style={styles.yearsGrid}>
            {years.map((y) => {
              const isSelected = selectedYear === y.id;
              return (
                <TouchableOpacity
                  key={y.id}
                  onPress={() => setSelectedYear(y.id)}
                  style={[
                    styles.yearCard,
                    { backgroundColor: isSelected ? primaryPink : '#ffffff' }
                  ]}
                >
                  <ThemedText style={[styles.yearLabel, { color: isSelected ? '#ffffff' : textDark }]}>
                    {y.label}
                  </ThemedText>
                  <ThemedText style={[styles.yearSub, { color: isSelected ? '#ffffff' : textGrey }]}>
                    {y.sub}
                  </ThemedText>
                  {isSelected && (
                    <View style={styles.checkIcon}>
                      <Ionicons name="checkmark-circle" size={16} color="#ffffff" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Price Cards Grid */}
          <View style={styles.priceRow}>
            <View style={[styles.priceCard, { backgroundColor: '#EAE9E4' }]}>
               <ThemedText style={[styles.priceLabel, { color: primaryPink }]}>PLAN MRP</ThemedText>
               <ThemedText style={[styles.priceValue, { color: primaryPink }]}>₹1,999</ThemedText>
            </View>
            <View style={[styles.priceCard, { backgroundColor: '#EAE9E4' }]}>
               <ThemedText style={styles.priceLabel}>PRODUCT INVOICE</ThemedText>
               <ThemedText style={styles.priceValue}>₹34,500</ThemedText>
            </View>
          </View>

          {/* Bottom Action */}
          <View style={styles.buttonContainer}>
             <TouchableOpacity 
               style={[styles.proceedButton, { backgroundColor: primaryPink }]} 
               activeOpacity={0.9}
               onPress={() => router.push('/(tabs)/verification')}
             >
                <ThemedText style={styles.proceedText}>Proceed to Verification</ThemedText>
                <Ionicons name="arrow-forward" size={20} color="#ffffff" />
             </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 100, // Extra space for fixed footer
    flexGrow: 1,
  },
  titleSection: {
    marginBottom: 24,
  },
  stepText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#554149',
    marginBottom: 8,
    fontFamily: Fonts.light,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#554149',
    lineHeight: 22,
    fontWeight: '500',
  },
  productSummaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    borderLeftWidth: 4,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F1EC',
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 1,
    marginBottom: 4,
  },
  summaryTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B1C19',
  },
  summarySub: {
    fontSize: 14,
    color: '#554149',
    fontWeight: '500',
  },
  productIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#f9f2f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryDetails: {
    flexDirection: 'row',
    gap: 40,
  },
  detailItem: {
     // flex: 1
  },
  detailLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B1C19',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  dropdownSelector: {
    height: 60,
    backgroundColor: '#FAF9F6',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#EAE9E4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1B1C19',
  },
  durationTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  durationTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1C19',
  },
  recommendedBadge: {
    backgroundColor: '#ffd8e7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  recommendedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#810055',
  },
  yearsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  yearCard: {
    width: '48%',
    height: 90,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    position: 'relative',
  },
  yearLabel: {
    fontSize: 32,
    fontWeight: '900',
  },
  yearSub: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  checkIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  priceRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },
  priceCard: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
  },
  priceLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#998d92',
    letterSpacing: 1,
    marginBottom: 16,
  },
  priceValue: {
    fontFamily: Fonts.body,
    fontSize: 32,
    fontWeight: '900',
    color: '#1B1C19',
    lineHeight: 40, // Enough height for the font
    paddingBottom: 8, // Specifically adding extra space for the comma tail
    letterSpacing: 0.5,
  },
  buttonContainer: {
    marginBottom: 20,
  },
  proceedButton: {
    height: 64,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  proceedText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});
