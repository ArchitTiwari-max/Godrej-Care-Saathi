import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useMemo } from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Fonts } from '@/constants/theme';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';

export default function SelectedProductScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  
  const params = useLocalSearchParams<{ id?: string }>();
  const productId = params?.id || '1'; // Default to 1 (AC) if no ID passed

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const linkBlue = '#1B73E8';
  const cardShadowPink = '#810055';

  const productData = useMemo(() => {
    if (productId === '1') {
      return {
        id: '1',
        title: 'Godrej Split AC',
        model: 'Model ID: V123-2024-PREMIUM',
        image: require('@/assets/images/godrej_ac.png'),
        specs: [
          { icon: 'snow', label: 'CAPACITY', value: '1.5 Ton - 5 Star' },
          { icon: 'calendar-outline', label: 'INSTALLATION DATE', value: 'Oct 12, 2023' },
          { icon: 'shield-checkmark', label: 'WARRANTY STATUS', value: 'Active till Oct 2024', valueColor: '#16a34a' }
        ]
      };
    } else if (productId === '2') {
      return {
        id: '2',
        title: 'Godrej Refrigerator',
        model: 'Model ID: Ra-G550-INV',
        image: require('@/assets/images/godrej_ref.png'),
        specs: [
          { icon: 'file-tray-stacked-outline', label: 'CAPACITY', value: '350L Double Door' },
          { icon: 'calendar-outline', label: 'PURCHASE DATE', value: 'Aug 15, 2022' },
          { icon: 'shield-checkmark', label: 'WARRANTY STATUS', value: 'Active till Aug 2025', valueColor: '#16a34a' }
        ]
      };
    } else {
      return {
        id: '3',
        title: 'Godrej Smart TV',
        model: 'Model ID: LG-C2-65',
        image: require('@/assets/images/godrej_tv.png'),
        specs: [
          { icon: 'tv-outline', label: 'DISPLAY', value: '65" 4K HDR' },
          { icon: 'calendar-outline', label: 'PURCHASE DATE', value: 'Jan 05, 2021' },
          { icon: 'alert-circle', label: 'WARRANTY STATUS', value: 'Expired', valueColor: '#dc2626' }
        ]
      };
    }
  }, [productId]);

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header 
          showBackButton={true} 
          backHref="/(tabs)/customer-summary"
          title="Godrej Care+ Saathi" 
          onNotificationPress={() => {}} 
        />

        <ScrollView
          style={{ flex: 1, marginBottom: 80 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Texts */}
          <View style={styles.headerSection}>
            <ThemedText type="title" style={[styles.mainTitle, { color: primaryPink }]}>
              Confirm your{"\n"}Product selection.
            </ThemedText>
            
            <TouchableOpacity activeOpacity={0.8} style={styles.linkWrapper}>
              <ThemedText style={[styles.technicalLink, { color: '#1B1C19' }]}>
                Check the technical details before{"\n"}proceeding with the Extended{"\n"}Warranty Contract.
              </ThemedText>
            </TouchableOpacity>
          </View>

          {/* Product Shadow Card */}
          <View style={styles.cardContainer}>
            <View style={[styles.cardShadowBlock, { backgroundColor: cardShadowPink }]} />
            
            <View style={styles.productCard}>
              <View style={styles.imageContainer}>
                <Image 
                  source={productData.image} 
                  style={styles.productImage} 
                  resizeMode="contain" 
                />
              </View>
              
              <View style={styles.productInfo}>
                <ThemedText style={styles.productTitle}>{productData.title}</ThemedText>
                <ThemedText style={styles.productModel}>{productData.model}</ThemedText>
                
                <View style={styles.specsList}>
                  {productData.specs.map((spec, index) => (
                    <View key={index} style={styles.specRow}>
                      <View style={styles.specIconBox}>
                        <Ionicons name={spec.icon as any} size={20} color={primaryPink} />
                      </View>
                      <View style={styles.specTexts}>
                        <ThemedText style={styles.specLabel}>{spec.label}</ThemedText>
                        <ThemedText style={[styles.specValue, spec.valueColor && { color: spec.valueColor }]}>
                          {spec.value}
                        </ThemedText>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity 
              style={[styles.primaryButton, { backgroundColor: primaryPink }]} 
              activeOpacity={0.9}
              onPress={() => router.push('/(tabs)/contract-plan')}
            >
              <ThemedText style={styles.primaryButtonText}>Create AMC</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.secondaryButton}>
              <ThemedText style={[styles.secondaryButtonText, { color: primaryPink }]}>Change Product</ThemedText>
            </TouchableOpacity>
          </View>

          {/* Disclaimer Info */}
          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={20} color={primaryPink} style={styles.infoIcon} />
            <ThemedText style={styles.infoText}>
              By creating an AMC, you agree to our <ThemedText style={[styles.infoTermsLink, { color: primaryPink }]}>Service Terms</ThemedText> and scheduled maintenance windows.
            </ThemedText>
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
    paddingTop: 8,
    paddingBottom: 100, // Extra padding for fixed footer
    flexGrow: 1,
  },
  headerSection: {
    marginBottom: 32,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 38,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  linkWrapper: {
    alignSelf: 'flex-start',
  },
  technicalLink: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '400',
    fontFamily: Fonts.light,
  },
  linkUnderline: {
    height: 1.5,
    marginTop: 2,
    width: '100%',
  },
  cardContainer: {
    position: 'relative',
    marginBottom: 40,
  },
  cardShadowBlock: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: -10,
    bottom: -15,
    borderRadius: 36,
    borderTopLeftRadius: 16,
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    paddingTop: 32,
    position: 'relative',
    zIndex: 2,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  imageContainer: {
    height: 180,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    overflow: 'hidden',
  },
  productImage: {
    width: '120%', 
    height: '100%',
  },
  productInfo: {
    // Info styling
  },
  productTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1B1C19',
    marginBottom: 4,
  },
  productModel: {
    fontSize: 14,
    color: '#7B7B7B',
    fontWeight: '500',
    marginBottom: 24,
  },
  specsList: {
    gap: 20,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  specIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F2F1EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  specTexts: {
    flex: 1,
    justifyContent: 'center',
  },
  specLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#7B7B7B',
    marginBottom: 4,
  },
  specValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1C19',
  },
  actionsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  primaryButton: {
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '800',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#FAF9F6',
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  infoIcon: {
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#554149',
    lineHeight: 22,
  },
  infoTermsLink: {
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});
