import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SelectPlanScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const navigation = useNavigation();
  const [selectedPlan, setSelectedPlan] = useState<'EW' | 'AMC'>('AMC');

  const lightPinkBg = '#f9f2f5';
  const pinkBlockBg = (themeColors as any).primaryFixedDim || '#ffd8e7';
  const darkIconColor = '#590039';

  const handlePlanSelect = (plan: 'EW' | 'AMC') => {
    setSelectedPlan(plan);
    // Navigate to Customer Details on selection
    navigation.navigate('CustomerDetails' as any);
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} title="Godrej Care+ Saathi" onNotificationPress={() => {}} />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Badge */}
          <View style={styles.badgeContainer}>
            <View style={[styles.badge, { backgroundColor: (themeColors as any).primaryFixed || '#ffd8e7' }]}>
              <ThemedText style={[styles.badgeText, { color: (themeColors as any).onPrimaryFixedVariant || '#880a5b' }]}>
                SERVICE SELECTION
              </ThemedText>
            </View>
          </View>

          {/* Heading Section */}
          <View style={styles.headingSection}>
            <ThemedText type="title" style={styles.title}>
              Select Service Plan
            </ThemedText>
            <ThemedText style={[styles.subtitle, { color: themeColors.onSurfaceVariant }]}>
              Choose the best coverage option for the customer's Godrej appliance.
            </ThemedText>
          </View>

          {/* Service Cards */}
          <View style={styles.cardsGrid}>
            {/* EW Plan Card */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => handlePlanSelect('EW')}
              style={[
                styles.card,
                { backgroundColor: themeColors.surfaceContainerLowest },
                selectedPlan === 'EW' && { 
                  borderColor: themeColors.primaryContainer, 
                  borderWidth: 2,
                  backgroundColor: lightPinkBg,
                }
              ]}
            >
              {selectedPlan === 'EW' && (
                <View style={[styles.selectedLabel, { backgroundColor: themeColors.primaryContainer }]}>
                  <Ionicons name="checkmark" size={12} color="#ffffff" />
                  <ThemedText style={styles.selectedText}>SELECTED</ThemedText>
                </View>
              )}
              
              <View style={styles.cardContent}>
                <View style={[styles.iconBox, { backgroundColor: selectedPlan === 'EW' ? darkIconColor : pinkBlockBg }]}>
                  <Ionicons name="shield-checkmark" size={32} color={selectedPlan === 'EW' ? "#ffffff" : darkIconColor} />
                </View>
                <View style={styles.cardTextContainer}>
                  <ThemedText type="subtitle" style={styles.cardTitle}>Sell EW Plan</ThemedText>
                  <ThemedText style={[styles.cardDescription, { color: themeColors.onSurfaceVariant }]}>
                    Extend manufacturer warranty for appliances beyond the standard period.
                  </ThemedText>
                  <View style={styles.actionLink}>
                    <ThemedText style={[styles.actionText, { color: themeColors.primaryContainer }]}>GET STARTED</ThemedText>
                    <Ionicons name="chevron-forward" size={16} color={themeColors.primaryContainer} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>

            {/* AMC Plan Card */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => handlePlanSelect('AMC')}
              style={[
                styles.card,
                { backgroundColor: themeColors.surfaceContainerLowest },
                selectedPlan === 'AMC' && { 
                  borderColor: themeColors.primaryContainer, 
                  borderWidth: 2,
                  backgroundColor: lightPinkBg,
                }
              ]}
            >
              {selectedPlan === 'AMC' && (
                <View style={[styles.selectedLabel, { backgroundColor: themeColors.primaryContainer }]}>
                  <Ionicons name="checkmark" size={12} color="#ffffff" />
                  <ThemedText style={styles.selectedText}>SELECTED</ThemedText>
                </View>
              )}
              
              <View style={styles.cardContent}>
                <View style={[styles.iconBox, { backgroundColor: selectedPlan === 'AMC' ? darkIconColor : pinkBlockBg }]}>
                  <Ionicons name="construct" size={30} color={selectedPlan === 'AMC' ? "#ffffff" : darkIconColor} />
                </View>
                <View style={styles.cardTextContainer}>
                  <ThemedText type="subtitle" style={styles.cardTitle}>Sell AMC Plan</ThemedText>
                  <ThemedText style={[styles.cardDescription, { color: themeColors.onSurfaceVariant }]}>
                    Annual Maintenance Contract for periodic health checkups and repair services.
                  </ThemedText>
                  <View style={styles.actionLink}>
                    <ThemedText style={[styles.actionText, { color: themeColors.primaryContainer }]}>GET STARTED</ThemedText>
                    <Ionicons name="chevron-forward" size={16} color={themeColors.primaryContainer} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Hero Decorative Element */}
          <View style={styles.heroContainer}>
            <Image
              source={require('@/assets/images/appliances_banner.png')}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <LinearGradient
                colors={['rgba(89, 0, 57, 0.4)', 'rgba(89, 0, 57, 0.85)']}
                style={StyleSheet.absoluteFill}
            />
            <View style={[styles.heroTextContainer, { zIndex: 10, padding: 25 }]}>
              <ThemedText style={[styles.heroLabel, { fontSize: 13, fontWeight: '700' }]}>Godrej Care Commitment</ThemedText>
              <ThemedText style={[styles.heroTitle, { fontSize: 26, fontWeight: '900' }]}>Protecting every home.</ThemedText>
            </View>
          </View>

          <View style={{ height: 40 }} />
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
  },
  badgeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  headingSection: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 38,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.9,
  },
  cardsGrid: {
    gap: 24,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 4,
    position: 'relative',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedLabel: {
    position: 'absolute',
    top: -12,
    right: 24,
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    gap: 4,
  },
  selectedText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardContent: {
    flexDirection: 'row',
    gap: 16,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  actionLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroContainer: {
    marginTop: 40,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroTextContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  heroLabel: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '800',
  },
});
