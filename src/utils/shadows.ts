import { Platform, type ViewStyle } from 'react-native';

/** Soft, elegant card elevation. Cross-platform (iOS shadow + Android elevation). */
export const cardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  android: { elevation: 3 },
  default: {},
}) as ViewStyle;

/** Stronger elevation for floating elements (FAB, sheets). */
export const floatShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
  },
  android: { elevation: 8 },
  default: {},
}) as ViewStyle;
