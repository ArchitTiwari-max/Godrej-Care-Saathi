import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].primaryContainer,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].onSurfaceVariant,
        headerShown: false,
        tabBarStyle: { display: 'none' }, // Hides the Expo Native tab bar in favor of the custom global Footer component.
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="plan-sold"
        options={{
          title: 'Plan Sold',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Reports',
          tabBarIcon: ({ color }) => <Ionicons name="document-text-outline" size={28} color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ color }) => <Ionicons name="wallet-outline" size={28} color={color} />,
        }}
      />
      
      {/* Hide internal stack screens from the Tab Bar */}
      <Tabs.Screen name="explore" options={{ href: null }} />
      <Tabs.Screen name="home" options={{ href: null }} />
      <Tabs.Screen name="sell-service-plans" options={{ href: null }} />
      <Tabs.Screen name="customer-details" options={{ href: null }} />
      <Tabs.Screen name="customer-summary" options={{ href: null }} />
      <Tabs.Screen name="selected-product" options={{ href: null }} />
      <Tabs.Screen name="contract-plan" options={{ href: null }} />
      <Tabs.Screen name="verification" options={{ href: null }} />
      <Tabs.Screen name="confirm-warranty" options={{ href: null }} />
      <Tabs.Screen name="payment" options={{ href: null }} />
      <Tabs.Screen name="success" options={{ href: null }} />
      <Tabs.Screen name="wallet-verify-pan" options={{ href: null }} />
      <Tabs.Screen name="wallet-bank-details" options={{ href: null }} />
      <Tabs.Screen name="wallet-send-money" options={{ href: null }} />
    </Tabs>
  );
}
