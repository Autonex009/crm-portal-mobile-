import { Pressable, Text, View } from 'react-native';

import { cardShadow } from '@/utils/shadows';

interface StatCardProps {
  value: string;
  label: string;
  sub?: string;
  glyph: string;
  onPress?: () => void;
}

/** Dashboard stat tile: big number, label, and a small sub-line. */
export function StatCard({ value, label, sub, glyph, onPress }: StatCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={cardShadow}
      className="flex-1 bg-surface rounded-3xl p-4 gap-1.5 border border-border/60">
      <View className="flex-row items-center gap-2">
        <View className="w-8 h-8 rounded-xl bg-primary/10 items-center justify-center">
          <Text className="text-primary font-bold text-sm">{glyph}</Text>
        </View>
        <Text className="text-muted text-xs font-semibold">{label}</Text>
      </View>
      <Text className="text-ink text-4xl font-extrabold tracking-tight">{value}</Text>
      {sub ? <Text className="text-faint text-xs">{sub}</Text> : null}
    </Pressable>
  );
}
