import { Text, View } from 'react-native';

interface AvatarProps {
  initials: string;
  size?: number;
}

/** Circular initials avatar for contacts / profiles. */
export function Avatar({ initials, size = 44 }: AvatarProps) {
  return (
    <View
      className="rounded-full items-center justify-center bg-primary/10"
      style={{ width: size, height: size }}>
      <Text className="font-extrabold text-primary" style={{ fontSize: size * 0.32 }}>
        {initials}
      </Text>
    </View>
  );
}
