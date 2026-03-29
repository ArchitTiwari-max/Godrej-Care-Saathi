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

export default function ConfirmWarrantyScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';
  const accentBlue = '#1B73E8';

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} title="Godrej Care+ Saathi" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Title */}
          <View style={styles.titleSection}>
             <ThemedText style={styles.titleMain}>Confirm your</ThemedText>
             <ThemedText style={[styles.titleSub, { color: primaryPink }]}>Warranty.</ThemedText>
          </View>

          {/* Detailed Summary Card */}
          <View style={[styles.summaryCard, { borderLeftColor: primaryPink }]}>
             {/* Customer Header */}
             <View style={styles.customerHeader}>
                <View style={[styles.avatarBox, { backgroundColor: '#ffd8e7' }]}>
                   <Ionicons name="person-outline" size={24} color={primaryPink} />
                </View>
                <View>
                   <ThemedText style={styles.labelSmall}>CUSTOMER NAME</ThemedText>
                   <ThemedText style={styles.customerName}>Rajesh Kumar</ThemedText>
                </View>
             </View>

             <View style={styles.divider} />

             {/* Boxes Row */}
             <View style={styles.boxesRow}>
                <View style={[styles.infoBox, { backgroundColor: '#F5F4EF' }]}>
                   <ThemedText style={styles.boxLabel}>PRODUCT TYPE</ThemedText>
                   <ThemedText style={styles.boxValue}>AC - Godrej Split</ThemedText>
                </View>
                <View style={[styles.infoBox, { backgroundColor: '#F5F4EF' }]}>
                   <ThemedText style={styles.boxLabel}>BRAND</ThemedText>
                   <ThemedText style={styles.boxValue}>Godrej</ThemedText>
                </View>
             </View>

             {/* Model Reference */}
             <View style={[styles.modelRefCard, { backgroundColor: '#F5F4EF' }]}>
                <View>
                   <ThemedText style={styles.boxLabel}>MODEL REFERENCE</ThemedText>
                   <ThemedText style={styles.modelValue}>VLT-2023-SX</ThemedText>
                </View>
                <MaterialCommunityIcons name="qrcode" size={28} color={primaryPink} />
             </View>

             <View style={[styles.divider, { borderStyle: 'dashed' }]} />

             {/* Bottom Metadata */}
             <View style={styles.metadataRow}>
                <View>
                   <ThemedText style={styles.metaLabel}>Service Period</ThemedText>
                   <ThemedText style={styles.metaValue}>12 Months(Annual)</ThemedText>
                </View>
                <View style={styles.metaRight}>
                   <ThemedText style={styles.metaLabel}>Agreement Type</ThemedText>
                   <ThemedText style={[styles.metaValue, { color: primaryPink }]}>Premium AMC</ThemedText>
                </View>
             </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
             <TouchableOpacity 
               style={[styles.confirmButton, { backgroundColor: primaryPink }]}
               activeOpacity={0.9}
               onPress={() => router.push('/(tabs)/payment')}
             >
                <ThemedText style={styles.confirmText}>Confirm & Create AMC</ThemedText>
                <Ionicons name="checkmark-circle-outline" size={22} color="#ffffff" />
             </TouchableOpacity>

             <TouchableOpacity style={styles.editButton}>
                <ThemedText style={[styles.editText, { color: textGrey }]}>Edit Details</ThemedText>
             </TouchableOpacity>
          </View>

          {/* Verified Badge */}
          <View style={styles.verifiedContainer}>
             <MaterialCommunityIcons name="shield-check-outline" size={16} color="#ABB2A7" />
             <ThemedText style={styles.verifiedText}>VERIFIED AGREEMENT PROTOCOL</ThemedText>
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
  titleSection: {
    marginBottom: 40,
  },
  titleMain: {
    fontSize: 48,
    fontWeight: '800',
    color: '#1B1C19',
    lineHeight: 52,
  },
  titleSub: {
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 52,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderLeftWidth: 6,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
    marginBottom: 40,
  },
  customerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  avatarBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelSmall: {
    fontSize: 10,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 1,
    marginBottom: 4,
  },
  customerName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B1C19',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F1EC',
    width: '100%',
    marginBottom: 24,
  },
  boxesRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  infoBox: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  boxLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 1,
  },
  boxValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B1C19',
    lineHeight: 22,
  },
  modelRefCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  modelValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1C19',
    marginTop: 4,
  },
  metadataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    fontSize: 12,
    color: '#998d92',
    fontWeight: '500',
    marginBottom: 6,
  },
  metaValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B1C19',
  },
  metaRight: {
    alignItems: 'flex-end',
  },
  actionsContainer: {
    alignItems: 'center',
    gap: 20,
    marginBottom: 40,
  },
  confirmButton: {
    backgroundColor: '#810055',
    width: '100%',
    height: 64,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  confirmText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  editButton: {
    padding: 10,
  },
  editText: {
    fontSize: 16,
    fontWeight: '700',
  },
  verifiedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#ABB2A7',
  },
});
