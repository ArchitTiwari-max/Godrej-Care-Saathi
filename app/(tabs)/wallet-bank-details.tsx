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

export default function BankDetailsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textGrey = '#554149';

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} backHref="/(tabs)/wallet-verify-pan" title="Enter Bank Details" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Security Badge */}
          <View style={[styles.badge, { backgroundColor: '#FCE4EC' }]}>
             <ThemedText style={[styles.badgeText, { color: primaryPink }]}>SECURE VERIFICATION</ThemedText>
          </View>

          <ThemedText style={styles.title}>Add your account details</ThemedText>
          <View style={[styles.titleUnderline, { backgroundColor: primaryPink }]} />

          {/* Holder Name Input */}
          <View style={[styles.inputCard, { borderLeftColor: primaryPink }]}>
             <ThemedText style={styles.inputLabel}>ACCOUNT HOLDER NAME</ThemedText>
             <TextInput 
                style={styles.input}
                placeholder="As per bank records"
                placeholderTextColor="#BBB"
             />
             <ThemedText style={styles.inputFooterText}>Ensure this matches your legal identity for faster verification.</ThemedText>
          </View>

          {/* Bank Number Inputs */}
          <View style={styles.inputCard}>
             <ThemedText style={styles.inputLabel}>BANK ACCOUNT NUMBER</ThemedText>
             <TextInput 
                style={styles.input}
                placeholder="•••• •••• ••••"
                keyboardType="numeric"
                secureTextEntry={true}
             />
             
             <View style={{ height: 24 }} />
             
             <ThemedText style={styles.inputLabel}>CONFIRM ACCOUNT NUMBER</ThemedText>
             <TextInput 
                style={styles.input}
                placeholder="Enter account number again"
                keyboardType="numeric"
             />
          </View>

          {/* IFSC Input */}
          <View style={styles.inputCard}>
             <View style={styles.ifscHeader}>
                <ThemedText style={styles.inputLabel}>IFSC CODE</ThemedText>
                <TouchableOpacity>
                   <ThemedText style={[styles.findCode, { color: primaryPink }]}>FIND CODE</ThemedText>
                </TouchableOpacity>
             </View>
             <TextInput 
                style={styles.input}
                placeholder="E.G. SBIN0001234"
                autoCapitalize="characters"
             />
          </View>

          {/* Protection Box */}
          <View style={styles.protectionBox}>
             <Ionicons name="shield-checkmark" size={24} color={primaryPink} style={{ marginTop: 2 }} />
             <ThemedText style={styles.protectionText}>
                Your data is encrypted using banking-grade security protocols. Executive Wallet does not store your full account number after verification.
             </ThemedText>
          </View>

          <TouchableOpacity 
             style={[styles.saveButton, { backgroundColor: primaryPink }]}
             onPress={() => router.push('/(tabs)/wallet-send-money')}
          >
             <ThemedText style={styles.saveText}>Save & Proceed</ThemedText>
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
    color: '#810055',
    marginBottom: 12,
    lineHeight: 40,
  },
  titleUnderline: {
    width: 60,
    height: 4,
    borderRadius: 2,
    marginBottom: 40,
  },
  inputCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderLeftWidth: 0,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1B1C19',
    letterSpacing: 1,
    marginBottom: 12,
    opacity: 0.7,
  },
  ifscHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  findCode: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#EAE9E4',
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1C19',
  },
  inputFooterText: {
    fontSize: 11,
    color: '#7B7B7B',
    marginTop: 12,
    fontWeight: '600',
  },
  protectionBox: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: '#F5F4EF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 40,
    alignItems: 'flex-start',
  },
  protectionText: {
    flex: 1,
    fontSize: 13,
    color: '#554149',
    lineHeight: 18,
    fontWeight: '500',
  },
  saveButton: {
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  saveText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});
