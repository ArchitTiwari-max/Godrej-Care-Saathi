import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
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

export default function VerificationScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const lightBgColor = '#F2F1EC';
  const primaryPink = '#810055';
  const textDark = '#1B1C19';
  const textGrey = '#554149';
  const borderGrey = '#EAE9E4';

  const UploadBox = ({ title, sub, icon, isVideo = false, badgeText = "Required" }: any) => (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
        <View style={[styles.badge, { backgroundColor: '#EAE9E4' }]}>
           <ThemedText style={styles.badgeText}>{badgeText}</ThemedText>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[
          styles.uploadBox, 
          { borderColor: '#FADAE6', borderStyle: 'dashed' }
        ]}
        activeOpacity={0.7}
      >
        {isVideo ? (
          <View style={styles.videoPlaceholder}>
            <View style={[styles.videoCircle, { backgroundColor: primaryPink }]}>
               <Ionicons name="videocam" size={32} color="#ffffff" />
            </View>
            <ThemedText style={[styles.videoTitle, { color: primaryPink }]}>Record 30s - 2min Video</ThemedText>
            <ThemedText style={styles.videoSub}>Tap to open camera</ThemedText>
          </View>
        ) : (
          <View style={styles.imagePlaceholder}>
            <View style={styles.iconCircle}>
               <Ionicons name={icon} size={28} color={primaryPink} />
            </View>
            <ThemedText style={styles.imageSub}>{sub}</ThemedText>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  return (
    <ThemedView style={[styles.container, { backgroundColor: lightBgColor }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header 
          showBackButton={true} 
          backHref="/(tabs)/contract-plan"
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
            <ThemedText style={styles.stepText}>STEP 04 — VERIFICATION</ThemedText>
            <View style={styles.titleRow}>
               <ThemedText type="title" style={[styles.title, { color: primaryPink }]}>
                 Upload Product Proofs
               </ThemedText>
            </View>
            <View style={[styles.titleUnderline, { backgroundColor: primaryPink }]} />
          </View>

          {/* Upload Sections */}
          <UploadBox 
            title="Upload Invoice Image" 
            sub="Capture or browse invoice" 
            icon="camera" 
          />

          <UploadBox 
            title="Product Serial Number Image" 
            sub="Upload serial number plate" 
            icon="barcode-outline" 
          />

          <UploadBox 
            title="Product Working Video" 
            isVideo={true}
            badgeText="Mandatory"
          />

          {/* Instruction Box */}
          <View style={[styles.instructionBox, { borderLeftColor: primaryPink }]}>
            <Ionicons name="information-circle" size={20} color={primaryPink} style={styles.infoIcon} />
            <ThemedText style={styles.instructionText}>
              <ThemedText style={{ fontWeight: '800' }}>Instruction: </ThemedText>
              The video must be at least 30 seconds to 2 minute long and clearly show the product in working condition.
            </ThemedText>
          </View>

          {/* Action Button */}
          <View style={styles.buttonContainer}>
             <TouchableOpacity 
               style={[styles.submitButton, { backgroundColor: primaryPink }]} 
               activeOpacity={0.9}
               onPress={() => router.push('/(tabs)/confirm-warranty')}
             >
                <ThemedText style={styles.submitText}>Final Review & Submit</ThemedText>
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
    marginBottom: 32,
  },
  stepText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#554149',
    marginBottom: 12,
    fontFamily: Fonts.light,
  },
  titleRow: {
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
  },
  titleUnderline: {
    width: 50,
    height: 4,
    borderRadius: 2,
  },
  sectionContainer: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1C19',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8b8b8b',
  },
  uploadBox: {
    height: 160,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FAF9F6',
    borderWidth: 1,
    borderColor: '#EAE9E4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  imageSub: {
    fontSize: 14,
    color: '#554149',
    fontWeight: '500',
  },
  videoPlaceholder: {
    alignItems: 'center',
    paddingVertical: 20,
    width: '100%',
  },
  videoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  videoSub: {
    fontSize: 13,
    color: '#998d92',
    fontWeight: '600',
  },
  instructionBox: {
    flexDirection: 'row',
    backgroundColor: '#FAF9F6',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    gap: 12,
    marginBottom: 32,
  },
  infoIcon: {
    marginTop: 2,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#554149',
    lineHeight: 20,
    fontWeight: '500',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  submitButton: {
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
  submitText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});
