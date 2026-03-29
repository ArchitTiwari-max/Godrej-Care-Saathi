import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useNavigation } from '@react-navigation/native';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SuccessScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const navigation = useNavigation();

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';
  const successGreen = '#4CAF50';

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={false} title="Godrej Care+ Saathi" onNotificationPress={() => {}} onMenuPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Celebratory Icon */}
          <View style={styles.celebrationContainer}>
             <View style={[styles.outerCircle, { backgroundColor: primaryPink + '20' }]}>
                <View style={[styles.innerCircle, { backgroundColor: primaryPink }]}>
                   <Ionicons name="checkmark" size={48} color="#ffffff" />
                </View>
                <View style={[styles.confettiBadge, { backgroundColor: '#8BC34A' }]}>
                   <MaterialCommunityIcons name="party-popper" size={16} color="#ffffff" />
                </View>
             </View>
          </View>

          {/* Success Header */}
          <View style={styles.successHeader}>
            <ThemedText style={styles.successTitle}>AMC Created{"\n"}Successfully 🥳</ThemedText>
            <ThemedText style={styles.successSubtitle}>
              Your Annual Maintenance Contract has been created and added to the system.
            </ThemedText>
          </View>

          {/* Summary Card */}
          <View style={[styles.summaryCard, { borderLeftColor: primaryPink }]}>
             <View style={styles.cardHeader}>
                <View>
                   <ThemedText style={styles.cardLabel}>CONTRACT SUMMARY</ThemedText>
                   <ThemedText style={styles.contractNumber}>AMC-2024-8842</ThemedText>
                </View>
                <View style={[styles.activeBadge, { backgroundColor: '#E8F5E9' }]}>
                   <ThemedText style={[styles.activeText, { color: successGreen }]}>ACTIVE</ThemedText>
                </View>
             </View>

             <View style={styles.detailsList}>
                <View style={styles.detailItem}>
                   <ThemedText style={styles.detailLabel}>PRODUCT NAME</ThemedText>
                   <ThemedText style={styles.detailValue}>AC - Godrej Split</ThemedText>
                </View>
                <View style={styles.detailItem}>
                   <ThemedText style={styles.detailLabel}>MODEL NAME</ThemedText>
                   <ThemedText style={styles.detailValue}>VLT-2023-SX</ThemedText>
                </View>
                <View style={styles.detailItem}>
                   <ThemedText style={styles.detailLabel}>VALIDITY PERIOD</ThemedText>
                   <ThemedText style={styles.detailValue}>Oct 2024 – Oct 2026</ThemedText>
                </View>
                <View style={styles.detailItem}>
                   <ThemedText style={styles.detailLabel}>AGREEMENT TYPE</ThemedText>
                   <ThemedText style={styles.detailValue}>Premium AMC</ThemedText>
                </View>
             </View>

             <View style={styles.divider} />

             {/* Document Item */}
             <View style={[styles.docContainer, { backgroundColor: '#F5F5F5' }]}>
                <View style={styles.docIconBox}>
                   <Ionicons name="document-text-outline" size={24} color={primaryPink} />
                </View>
                <View style={styles.docInfo}>
                   <ThemedText style={styles.docName}>AMC_Document_v1.pdf</ThemedText>
                   <ThemedText style={styles.docMeta}>2.4 MB • Generated just now</ThemedText>
                </View>
                <TouchableOpacity>
                   <Ionicons name="download-outline" size={24} color="#666" />
                </TouchableOpacity>
             </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionContainer}>
             <TouchableOpacity 
               style={[styles.dashboardButton, { backgroundColor: primaryPink }]}
               onPress={() => {
                 try {
                   (navigation as any).navigate('index', { screen: 'Home' });
                 } catch (e) {
                   router.replace('/(tabs)');
                 }
               }}
             >
                <ThemedText style={styles.dashboardText}>Go to home </ThemedText>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
             </TouchableOpacity>

             <TouchableOpacity style={styles.viewDetailsButton}>
                <ThemedText style={[styles.viewDetailsText, { color: primaryPink }]}>View Contract Details</ThemedText>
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
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 100,
    flexGrow: 1,
  },
  celebrationContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  outerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  innerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  confettiBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  successTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1B1C19',
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: 16,
  },
  successSubtitle: {
    fontSize: 15,
    color: '#554149',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderLeftWidth: 6,
    padding: 24,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 1,
    marginBottom: 4,
  },
  contractNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1B1C19',
  },
  activeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  activeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  detailsList: {
    gap: 16,
    marginBottom: 24,
  },
  detailItem: {
    gap: 4,
  },
  detailLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#998d92',
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1C19',
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginBottom: 24,
  },
  docContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  docIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docInfo: {
    flex: 1,
  },
  docName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1C19',
  },
  docMeta: {
    fontSize: 11,
    color: '#998d92',
  },
  actionContainer: {
    gap: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  dashboardButton: {
    width: '100%',
    height: 64,
    borderRadius: 20,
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
  dashboardText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  viewDetailsButton: {
    padding: 10,
  },
  viewDetailsText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
