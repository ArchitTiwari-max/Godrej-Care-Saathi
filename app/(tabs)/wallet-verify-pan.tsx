import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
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
  TextInput,
} from 'react-native';

export default function VerifyPanScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textGrey = '#554149';
  
  const [pan, setPan] = useState('');

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} backHref="/(tabs)/wallet" title="Executive Wallet" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Security Badge */}
          <View style={[styles.badge, { backgroundColor: '#FCE4EC' }]}>
             <ThemedText style={[styles.badgeText, { color: primaryPink }]}>SECURITY PROTOCOL</ThemedText>
          </View>

          <ThemedText style={styles.title}>Verify PAN</ThemedText>
          <ThemedText style={styles.subtitle}>
             Verification is required for processing payments. Please provide your Permanent Account Number.
          </ThemedText>

          {/* PAN Input Card */}
          <View style={[styles.inputCard, { borderLeftColor: primaryPink }]}>
             <ThemedText style={styles.inputLabel}>ENTER PAN NUMBER</ThemedText>
             <TextInput 
                style={styles.input}
                placeholder="A B C D E 1 2 3 4 F"
                placeholderTextColor="#BBB"
                value={pan}
                onChangeText={setPan}
                autoCapitalize="characters"
             />
             <View style={styles.inputFooter}>
                <Ionicons name="information-circle-outline" size={14} color={textGrey} />
                <ThemedText style={styles.inputFooterText}>Must be 10 characters (Alphanumeric)</ThemedText>
             </View>
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
             <View style={[styles.infoIcon, { backgroundColor: '#ffd8e7' }]}>
                <Ionicons name="shield-checkmark" size={18} color={primaryPink} />
             </View>
             <View style={styles.infoContent}>
                <ThemedText style={styles.infoHeader}>Why we need this?</ThemedText>
                <ThemedText style={styles.infoText}>
                   To comply with financial regulations and ensure high-value transaction security within the Executive Wallet ecosystem.
                </ThemedText>
             </View>
          </View>

          <TouchableOpacity 
             style={[styles.continueButton, { backgroundColor: pan.length === 10 ? primaryPink : '#9E9499' }]}
             onPress={() => router.push('/(tabs)/wallet-bank-details')}
             disabled={pan.length < 10}
          >
             <ThemedText style={styles.continueText}>Verify & Continue</ThemedText>
             <Ionicons name={pan.length === 10 ? "arrow-forward" : "lock-closed"} size={20} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportCenter}>
             <ThemedText style={styles.supportText}>Facing issues? <ThemedText style={{ color: primaryPink, fontWeight: '700' }}>Contact Support</ThemedText></ThemedText>
          </TouchableOpacity>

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
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#554149',
    lineHeight: 24,
    marginBottom: 40,
    opacity: 0.8,
  },
  inputCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderLeftWidth: 6,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1B1C19',
    letterSpacing: 1,
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#EAE9E4',
    height: 60,
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1C19',
    letterSpacing: 2,
  },
  inputFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  inputFooterText: {
    fontSize: 12,
    color: '#7B7B7B',
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#F5F4EF',
    padding: 24,
    borderRadius: 24,
    gap: 16,
    marginBottom: 40,
  },
  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoHeader: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#554149',
    lineHeight: 20,
    fontWeight: '500',
  },
  continueButton: {
    height: 64,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 32,
  },
  continueText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  supportCenter: {
    alignItems: 'center',
  },
  supportText: {
    fontSize: 14,
    color: '#554149',
  },
});
