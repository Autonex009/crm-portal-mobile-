/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0F172A', // slate-900
    background: '#F6F7FB', // canvas light
    surface: '#FFFFFF',
    surface2: '#F0F2F8',
    backgroundElement: '#F0F2F8',
    backgroundSelected: '#E0E3F0',
    textSecondary: '#475569', // slate-600
    primary: '#4F46E5', // indigo-600
    border: '#E2E8F0',
    danger: '#DC2626',
    success: '#16A34A',
  },
  dark: {
    text: '#F1F5F9', // slate-100
    background: '#0B0D14', // canvas dark
    surface: '#161821',
    surface2: '#1E212D',
    backgroundElement: '#1E212D',
    backgroundSelected: '#292E40',
    textSecondary: '#94A3B8', // slate-400
    primary: '#818CF8', // indigo-400
    border: '#2D313F',
    danger: '#F87171',
    success: '#4ADE80',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
