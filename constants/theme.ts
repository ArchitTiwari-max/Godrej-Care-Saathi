/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#1b1c19',
    background: '#faf9f4',
    tint: '#590039',
    icon: '#554149',
    tabIconDefault: '#554149',
    tabIconSelected: '#590039',
    primary: '#590039',
    primaryContainer: '#810055',
    onPrimary: '#ffffff',
    surface: '#faf9f4',
    onSurface: '#1b1c19',
    surfaceVariant: '#e3e3de',
    onSurfaceVariant: '#554149',
    surfaceContainer: '#efeee9',
    surfaceContainerLow: '#f5f4ef',
    surfaceContainerHighest: '#e3e3de',
    surfaceContainerLowest: '#ffffff',
    outline: '#88717a',
    outlineVariant: '#dbbfc9',
    card: '#ffffff',
    error: '#ba1a1a',
    secondary: '#884b69',
  },
  dark: {
    text: '#f2f1ec',
    background: '#1b1c19',
    tint: '#ffafd3',
    icon: '#dbbfc9',
    tabIconDefault: '#dbbfc9',
    tabIconSelected: '#ffafd3',
    primary: '#ffafd3',
    primaryContainer: '#880a5b',
    onPrimary: '#3d0026',
    surface: '#1b1c19',
    onSurface: '#f2f1ec',
    surfaceVariant: '#554149',
    onSurfaceVariant: '#dbbfc9',
    surfaceContainer: '#30312e',
    surfaceContainerLow: '#2a2b27',
    surfaceContainerHighest: '#554149',
    surfaceContainerLowest: '#1b1c19',
    outline: '#88717a',
    outlineVariant: '#dbbfc9',
    card: '#30312e',
    error: '#ffdad6',
    secondary: '#884b69',
  },
};

export const Fonts = {
  display: 'Manrope',
  body: 'Inter',
  light: 'GEG-Light',
  highlight: 'GEG-BodyCopyHighlight',
  sans: 'normal',
  serif: 'serif',
  rounded: 'normal',
  mono: 'monospace',
};

export const Gradients = {
  primary: ['#590039', '#810055'] as const,
  primaryLight: ['#ffd8e7', '#ffafd3'] as const,
  surface: ['#faf9f4', '#f5f4ef'] as const,
};
