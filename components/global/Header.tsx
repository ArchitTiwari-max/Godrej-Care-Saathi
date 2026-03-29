import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { router } from 'expo-router';

interface HeaderProps {
  showBackButton?: boolean;
  backHref?: any;
  title?: string;
  onNotificationPress?: () => void;
  onMenuPress?: () => void;
}

export function Header({
  showBackButton = false,
  backHref,
  title = 'Godrej Care+ Saathi',
  onNotificationPress,
  onMenuPress,
}: HeaderProps) {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.header, { backgroundColor: 'transparent', paddingTop: 28 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {showBackButton ? (
          <TouchableOpacity 
            onPress={() => backHref ? router.push(backHref) : router.back()} 
            style={styles.menuButton}
          >
            <Ionicons name="arrow-back-outline" size={28} color="#810055" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
            <Ionicons name="menu" size={28} color="#810055" />
          </TouchableOpacity>
        )}
        <ThemedText type="title" style={{ color: '#810055', fontSize: 18, fontWeight: '700', marginLeft: 12 }}>
          {title}
        </ThemedText>
      </View>
      <TouchableOpacity onPress={onNotificationPress} style={styles.notificationButton}>
        <Ionicons name="notifications-outline" size={24} color="#666666" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  menuButton: {
    padding: 0,
  },
  notificationButton: {
    padding: 0,
  },
});
