import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface FabProps {
  onPress: () => void;
  label?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export function Fab({ onPress, label, iconName = 'add' }: FabProps) {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  const handlePress = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={() => {
        scale.value = withSpring(0.88, { damping: 10 });
        rotation.value = withSpring(45, { damping: 12 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 12 });
        rotation.value = withSpring(0, { damping: 12 });
      }}
      style={[animatedStyle]}
      className="absolute right-5 bottom-24 w-14 h-14 rounded-full bg-primary items-center justify-center z-40 border-2 border-white/40 dark:border-white/20 shadow-2xl shadow-indigo-600/40"
    >
      <View className="items-center justify-center">
        {iconName ? (
          <Ionicons name={iconName} size={26} color="#FFFFFF" />
        ) : (
          <Text className="text-white text-2xl font-bold">{label || '+'}</Text>
        )}
      </View>
    </AnimatedPressable>
  );
}
