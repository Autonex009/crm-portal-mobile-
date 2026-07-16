import { Text, View } from 'react-native';

interface EmptyStateProps {
  message: string;
}

/** Dashed placeholder shown when a list is empty. */
export function EmptyState({ message }: EmptyStateProps) {
  return (
    <View className="border border-dashed border-border rounded-2xl py-10 px-5 items-center">
      <Text className="text-faint text-sm text-center">{message}</Text>
    </View>
  );
}
