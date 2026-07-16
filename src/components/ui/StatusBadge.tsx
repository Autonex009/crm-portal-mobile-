import { Text, View } from 'react-native';

import type { PillColors } from '@/utils/statusColors';

interface StatusBadgeProps {
  label: string;
  colors: PillColors;
  /** Show a leading color dot instead of a filled pill. */
  dot?: boolean;
}

/** Status / stage pill. Colors come from utils/statusColors. */
export function StatusBadge({ label, colors, dot = false }: StatusBadgeProps) {
  if (dot) {
    return (
      <View className="flex-row items-center gap-2">
        <View className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.fg }} />
        <Text className="text-xs font-bold text-ink-2">{label}</Text>
      </View>
    );
  }
  return (
    <View className="px-2.5 py-1 rounded-full self-start" style={{ backgroundColor: colors.bg }}>
      <Text className="text-xs font-bold" style={{ color: colors.fg }}>
        {label}
      </Text>
    </View>
  );
}
