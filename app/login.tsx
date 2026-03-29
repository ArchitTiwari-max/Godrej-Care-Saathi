import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false)
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleLogin = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: themeColors.surface }]}>
      <View style={styles.backgroundContainer}>
        <View style={[styles.blurCircle1, { backgroundColor: themeColors.primaryContainer }]} />
        <View style={[styles.blurCircle2, { backgroundColor: themeColors.secondary }]} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText style={[styles.brandTitle, { color: themeColors.primaryContainer }]}>
            Godrej Care+ Saathi
          </ThemedText>
          <ThemedText style={[styles.brandSubtitle, { color: themeColors.onSurfaceVariant }]}>
            Empowering care, ensuring trust.
          </ThemedText>
          <ThemedText style={[styles.welcomeText, { color: themeColors.primaryContainer }]}>
            Welcome
          </ThemedText>
        </View>

        <ThemedView style={[styles.card, { backgroundColor: themeColors.surfaceContainerLowest }]}>
          <View style={styles.form}>
            {/* Username Field */}
            <View style={styles.inputSection}>
              <ThemedText style={[styles.label, { color: themeColors.onSurfaceVariant }]}>
                USERNAME
              </ThemedText>
              <View style={[styles.inputWrapper, { backgroundColor: themeColors.surfaceContainerLow }]}>
                <View style={styles.iconContainer}>
                  <IconSymbol name="person.fill" size={20} color={themeColors.outline} />
                </View>
                <TextInput
                  style={[styles.input, { color: themeColors.onSurface }]}
                  placeholder="Enter your username"
                  placeholderTextColor={themeColors.outlineVariant}
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputSection}>
              <ThemedText style={[styles.label, { color: themeColors.onSurfaceVariant }]}>
                PASSWORD
              </ThemedText>
              <View style={[styles.inputWrapper, { backgroundColor: themeColors.surfaceContainerLow }]}>
                <View style={styles.iconContainer}>
                  <IconSymbol name="lock.fill" size={20} color={themeColors.outline} />
                </View>
                <TextInput
                  style={[styles.input, { color: themeColors.onSurface }]}
                  placeholder="••••••••"
                  placeholderTextColor={themeColors.outlineVariant}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>
              <TouchableOpacity style={styles.forgotPassword}>
                <ThemedText style={[styles.forgotPasswordText, { color: themeColors.primaryContainer }]}>
                  Forgot Password?
                </ThemedText>
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, { backgroundColor: themeColors.primaryContainer }]}
              onPress={handleLogin}
              activeOpacity={0.9}
            >
              <ThemedText style={styles.loginButtonText}>Log In</ThemedText>
              <IconSymbol name="arrow.right" size={18} color={themeColors.onPrimary} />
            </TouchableOpacity>


          </View>
        </ThemedView>

        {/* Secure Login Indicator */}
        <View style={styles.secureLoginSection}>
          <View style={[styles.divider, { backgroundColor: themeColors.outlineVariant, opacity: 0.3 }]} />
          <ThemedText style={[styles.secureLoginText, { color: themeColors.outline }]}>
            SECURE LOGIN
          </ThemedText>
          <View style={[styles.divider, { backgroundColor: themeColors.outlineVariant, opacity: 0.3 }]} />
        </View>
      </ScrollView>

      {/* Footer */}
      {!isKeyboardVisible && (
        <View style={[styles.footer, { backgroundColor: themeColors.primaryContainer }]}>
          <View style={styles.footerContent}>
            <ThemedText style={styles.footerText}>© GODREJ</ThemedText>
            <View style={styles.dot} />
            <ThemedText style={styles.footerText}>POWERED BY ZOPPER</ThemedText>
          </View>
          <View style={styles.footerDecorativeLine} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  blurCircle1: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.05,
    transform: [{ scale: 1.5 }],
  },
  blurCircle2: {
    position: 'absolute',
    top: '50%',
    right: -100,
    width: 250,
    height: 250,
    borderRadius: 125,
    opacity: 0.05,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 120, // Space for footer
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '800',
    fontFamily: Fonts.display,
    letterSpacing: -0.5,
    lineHeight: 34,
    paddingBottom: 4,
  },
  brandSubtitle: {
    fontSize: 14,
    fontFamily: Fonts.body,
    marginTop: 8,
    opacity: 0.8,
    letterSpacing: 0.5,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 16,
    fontFamily: Fonts.display,
  },
  card: {
    borderRadius: 16,
    padding: 32,
    width: '100%',
    shadowColor: '#1b1c19',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  form: {
    gap: 24,
  },
  inputSection: {
    gap: 6,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    height: 56,
    paddingHorizontal: 14,
  },
  iconContainer: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: Fonts.body,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  forgotPasswordText: {
    fontSize: 11,
    fontWeight: '500',
  },
  loginButton: {
    flexDirection: 'row',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
    shadowColor: '#810055',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },

  secureLoginSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    gap: 16,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  secureLoginText: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 16,
    alignItems: 'center',
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  footerText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  footerDecorativeLine: {
    width: 48,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 1,
    marginTop: 8,
  }
});
