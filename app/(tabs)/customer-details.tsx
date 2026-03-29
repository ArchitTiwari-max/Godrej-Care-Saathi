import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState, useEffect } from 'react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
  Keyboard,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function CustomerDetailsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <ThemedView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <Header showBackButton={true} title="Godrej Care+ Saathi" onNotificationPress={() => {}} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <View style={styles.headerSection}>
            <ThemedText type="title" style={styles.title}>
              Fill the{"\n"}
              <ThemedText type="title" style={[styles.title, { color: themeColors.primaryContainer }]}>Customer Details.</ThemedText>
            </ThemedText>
            <ThemedText style={[styles.subtitle, { color: themeColors.onSurfaceVariant }]}>
              Enter the customer's mobile number to proceed with the service plan registration.
            </ThemedText>
          </View>

          {/* Input Section */}
          <View style={styles.inputContainer}>
            <ThemedText style={[styles.inputLabel, { color: themeColors.onSurfaceVariant }]}>
              ENTER MOBILE NUMBER
            </ThemedText>
            
            <View style={[styles.inputWrapper, { borderBottomColor: themeColors.outlineVariant }]}>
              <ThemedText style={[styles.countryCode, { color: themeColors.onSurfaceVariant }]}>+91</ThemedText>
              <TextInput
                style={[styles.input, { color: themeColors.onSurface }]}
                placeholder="9956644505"
                placeholderTextColor={(themeColors as any).surfaceDim || '#dbdad5'}
                keyboardType="phone-pad"
                maxLength={10}
                value={mobileNumber}
                onChangeText={setMobileNumber}
              />
            </View>

            {/* Validation Hint */}
            {mobileNumber.length > 0 && mobileNumber.length < 10 && (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={18} color={themeColors.error} />
                <ThemedText style={[styles.errorText, { color: themeColors.error }]}>
                  Please enter a valid 10-digit number
                </ThemedText>
              </View>
            )}
          </View>

          {/* Action Section */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              activeOpacity={0.8}
              disabled={mobileNumber.length !== 10}
              onPress={() => navigation.navigate('CustomerSummary' as any)}
              style={[
                styles.button,
                { backgroundColor: themeColors.primaryContainer },
                mobileNumber.length !== 10 && { opacity: 0.6 }
              ]}
            >
              <ThemedText style={styles.buttonText}>Continue</ThemedText>
              <Ionicons name="arrow-forward" size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {/* Decorative Divider */}
          <View style={styles.decorativeDivider}>
             <View style={[styles.dividerLine, { backgroundColor: themeColors.primaryContainer }]} />
          </View>

        </ScrollView>
        {!isKeyboardVisible && (
          <View style={styles.footerWrapper}>
            <Footer activeTab="none" />
          </View>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  footerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: '#ffffff', // Ensures consistency
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 100, // Enough space for the absolute footer
    flexGrow: 1,
  },
  headerSection: {
    marginBottom: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    lineHeight: 44,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    maxWidth: '85%',
  },
  inputContainer: {
    marginBottom: 48,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 16,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    paddingBottom: 16,
  },
  countryCode: {
    fontSize: 24,
    fontWeight: '600',
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 2,
    padding: 0,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  errorText: {
    fontSize: 14,
    fontWeight: '500',
  },
  actionSection: {
    marginTop: 'auto',
    marginBottom: 40,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  decorativeDivider: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
    opacity: 0.2,
  },
  dividerLine: {
    width: 80,
    height: 4,
    borderRadius: 2,
  },
});
