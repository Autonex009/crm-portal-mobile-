import { Pressable, Text } from 'react-native';

import { floatShadow } from '@/utils/shadows';

interface FabProps {
  onPress: () => void;
  label?: string;
}

/** Floating action button, bottom-right. Used on Lead Detail to log activity. */
export function Fab({ onPress, label = '+' }: FabProps) {
  return (
    <Pressable
      onPress={onPress}
      style={floatShadow}
      className="absolute right-5 bottom-6 w-14 h-14 rounded-full bg-primary items-center justify-center">
      <Text className="text-primary-fg text-2xl font-bold">{label}</Text>
    </Pressable>
  );
}
