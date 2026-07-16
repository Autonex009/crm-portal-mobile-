import { Pressable, Text, View } from 'react-native';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Row header with an optional trailing action link (e.g. "View all →"). */
export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <View className="flex-row items-baseline justify-between">
      <Text className="text-base font-bold text-ink">{title}</Text>
      {actionLabel ? (
        <Pressable onPress={onAction}>
          <Text className="text-sm font-semibold text-ink-2">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
