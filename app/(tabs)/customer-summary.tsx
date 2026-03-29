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
} from 'react-native';

export default function CustomerSummaryScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC'; // Using the background color visible in the screenshot
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';
  const cardLightBg = '#EAE9E4';

  const assets = [
    {
      id: '1',
      name: 'AC - Godrej Split',
      model: 'VLT-2023-SX',
      icon: 'snow',
    },
    {
      id: '2',
      name: 'Refrigerator - Godrej',
      model: 'Ra-G550-INV',
      icon: 'file-tray-stacked-outline', // closest approximation to the fridge icon
    },
    {
      id: '3',
      name: 'Smart TV - Godrej',
      model: 'LG-C2-65',
      icon: 'tv-outline',
    }
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} title="Godrej Care+ Saathi" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Step & Title */}
          <View style={styles.titleSection}>
            <ThemedText style={styles.stepText}>STEP 02 — REVIEW AND EDIT</ThemedText>
            <ThemedText type="title" style={[styles.title, { color: primaryPink }]}>
              Customer Found
            </ThemedText>
          </View>

          {/* Customer Profile Card */}
          <View style={[styles.profileCard, { borderColor: primaryPink }]}>
            <ThemedText style={styles.profileName}>Rajesh Kumar</ThemedText>
            
            <View style={styles.contactRow}>
              <Ionicons name="call-outline" size={14} color={textGrey} />
              <ThemedText style={styles.contactText}>+91 7408108617</ThemedText>
            </View>
            
            <View style={styles.contactRow}>
              <Ionicons name="mail-outline" size={14} color={textGrey} />
              <ThemedText style={styles.contactText}>rajesh@gmail.com</ThemedText>
            </View>

            <View style={[styles.addressBox, { backgroundColor: cardLightBg }]}>
              <Ionicons name="location-outline" size={18} color={primaryPink} />
              <ThemedText style={styles.addressText}>
                123, Sector 5, Gurgaon,{"\n"}Haryana, 122001
              </ThemedText>
            </View>

            <View style={styles.editButtonContainer}>
              <TouchableOpacity style={[styles.editButton, { backgroundColor: primaryPink }]}>
                <Ionicons name="pencil" size={14} color="#FFF" />
                <ThemedText style={styles.editButtonText}>Edit Profile</ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Products Header */}
          <View style={styles.productsHeader}>
            <ThemedText style={styles.sectionTitle}>Your Products</ThemedText>
            <ThemedText style={styles.itemsCount}>3 Registered Items</ThemedText>
          </View>

          {/* Products List */}
          <View style={styles.productsList}>
            {assets.map((asset) => (
              <View
                key={asset.id}
                style={[styles.productCard, { borderLeftColor: primaryPink }]}
              >
                <View style={styles.productContent}>
                  <View style={[styles.productIconBox, { backgroundColor: lightBgColor }]}>
                    <Ionicons name={asset.icon as any} size={24} color={primaryPink} />
                  </View>
                  <View style={styles.productDetails}>
                    <ThemedText style={styles.productName}>{asset.name}</ThemedText>
                    <ThemedText style={styles.productModel}>Model: {asset.model}</ThemedText>
                  </View>
                  <TouchableOpacity 
                    style={[styles.selectButton, { backgroundColor: cardLightBg }]}
                    onPress={() => {
                      router.push({
                        pathname: '/(tabs)/selected-product',
                        params: { id: asset.id }
                      });
                    }}
                  >
                    <ThemedText style={[styles.selectButtonText, { color: primaryPink }]}>Select</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {/* Create New Product Action */}
          <View style={styles.bottomActionContainer}>
            <TouchableOpacity style={[styles.createNewButton, { borderColor: primaryPink }]}>
              <Ionicons name="add-circle" size={20} color={primaryPink} />
              <ThemedText style={[styles.createNewText, { color: primaryPink }]}>Create New Product</ThemedText>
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
    paddingTop: 8,
    paddingBottom: 100, // Room for fixed footer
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
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    borderWidth: 3,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#554149',
    fontWeight: '500',
  },
  addressBox: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    marginBottom: 20,
    gap: 12,
  },
  addressText: {
    fontSize: 13,
    color: '#554149',
    lineHeight: 20,
    flex: 1,
    fontWeight: '500',
  },
  editButtonContainer: {
    alignItems: 'center',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  productsHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1C19',
  },
  itemsCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7B7B7B',
    marginBottom: 2,
  },
  productsList: {
    gap: 16,
    marginBottom: 32,
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderLeftWidth: 4,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  productContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  productDetails: {
    flex: 1,
    paddingRight: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1C19',
    marginBottom: 4,
  },
  productModel: {
    fontSize: 12,
    color: '#7B7B7B',
    fontWeight: '500',
  },
  selectButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  selectButtonText: {
    fontSize: 14,
    fontWeight: '800',
  },
  bottomActionContainer: {
    marginTop: 8,
    marginBottom: 20,
  },
  createNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderWidth: 1.5,
    borderRadius: 16,
    gap: 10,
  },
  createNewText: {
    fontSize: 16,
    fontWeight: '700',
  },
});