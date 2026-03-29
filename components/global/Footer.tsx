import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Keyboard, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { router } from 'expo-router';
import { useNavigation, CommonActions } from '@react-navigation/native';

interface FooterProps {
  activeTab?: string;
}

export function Footer({ activeTab = 'Home' }: FooterProps) {
  const colorScheme = useColorScheme();
  
  // High-def fallback for theme colors
  const safeThemeColors = React.useMemo(() => {
    const theme = colorScheme === 'dark' ? 'dark' : 'light';
    return Colors[theme] || Colors.light || { surface: '#ffffff', text: '#000000' };
  }, [colorScheme]);

  const navigation = useNavigation();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const hideSubscription = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => setKeyboardVisible(false)
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  if (isKeyboardVisible) return null;

  const tabs = [
    { id: 'Home', label: 'Home', icon: 'home', route: '/(tabs)' },
    { id: 'PlanSold', label: 'Plan Sold', icon: 'paper-plane', route: '/(tabs)/plan-sold' },
    { id: 'Reports', label: 'Reports', icon: 'document-text', route: '/(tabs)/reports' },
    { id: 'Wallet', label: 'Wallet', icon: 'wallet', route: '/(tabs)/wallet' },
  ] as const;

  return (
    <View style={[styles.navContainer, { backgroundColor: safeThemeColors.surface, borderTopColor: 'rgba(0,0,0,0.1)' }]}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const iconColor = isActive ? '#ffffff' : '#998d92';
        const textColor = isActive ? '#ffffff' : '#998d92';

        return (
          <TouchableOpacity
            key={tab.id}
            style={[styles.navItem, isActive && { backgroundColor: '#810055' }]}
            onPress={() => {
              try {
                if (tab.id === 'Home') {
                  // The user wants QUICK NAV that ALWAYS directly opens Home.
                  // Since 'index.tsx' has an internal Stack with a 'Home' screen, 
                  // we drill down into the tabs navigator to force the inner stack to 'Home'.
                  if (navigation && (navigation as any).navigate) {
                     (navigation as any).navigate('index', { screen: 'Home' });
                  } else {
                     router.push('/(tabs)');
                  }
                } else {
                  router.push(tab.route as any);
                }
              } catch (e) {
                console.log('Nav error:', e);
              }
            }}
          >
            <Ionicons
              name={isActive ? tab.icon : `${tab.icon}-outline` as any}
              size={22}
              color={iconColor}
            />
            <ThemedText style={[styles.navLabel, { color: textColor }]}>
              {tab.label}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    paddingBottom: 28, // better safe area
    zIndex: 1000,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
});
