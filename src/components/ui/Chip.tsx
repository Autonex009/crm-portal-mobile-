import { Pressable, Text, View } from 'react-native';

interface ChipProps {
  label: string;
  active?: boolean;
  count?: number;
  onPress?: () => void;
}

/** Filter chip / stage tab. Optionally shows a count badge. */
export function Chip({ label, active = false, count, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`h-9 px-4 rounded-full flex-row items-center gap-2 ${
        active ? 'bg-primary' : 'bg-surface border border-border'
      }`}>
      <Text className={`text-sm font-semibold ${active ? 'text-primary-fg' : 'text-sub'}`}>
        {label}
      </Text>
      {typeof count === 'number' ? (
        <View
          className={`min-w-5 h-5 px-1 rounded-full items-center justify-center ${
            active ? 'bg-white/25' : 'bg-chip'
          }`}>
          <Text className={`text-[11px] font-extrabold ${active ? 'text-primary-fg' : 'text-muted'}`}>
            {count}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}
