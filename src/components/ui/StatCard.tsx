import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { cardShadow } from '@/utils/shadows';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface StatCardProps {
  value: string;
  label: string;
  sub?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  glyph?: string;
  onPress?: () => void;
}

export function StatCard({ value, label, sub, iconName, glyph, onPress }: StatCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (onPress) scale.value = withSpring(0.96);
  };

  const handlePressOut = () => {
    if (onPress) scale.value = withSpring(1);
  };

  const handlePress = () => {
    if (!onPress) return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[cardShadow, animatedStyle]}
      className="flex-1 bg-surface dark:bg-surface rounded-3xl p-4 gap-1.5 border border-border/60 dark:border-border/60"
    >
      <View className="flex-row items-center gap-2">
        <View className="w-8 h-8 rounded-xl bg-primary/10 dark:bg-primary/20 items-center justify-center">
          {iconName ? (
            <Ionicons name={iconName} size={18} color="#4F46E5" />
          ) : (
            <Text className="text-primary font-bold text-sm">{glyph || '★'}</Text>
          )}
        </View>
        <Text className="text-muted dark:text-muted text-xs font-semibold">{label}</Text>
      </View>
      <Text className="text-ink dark:text-ink text-2xl font-extrabold tracking-tight">{value}</Text>
      {sub ? <Text className="text-faint dark:text-faint text-xs font-medium">{sub}</Text> : null}
    </AnimatedPressable>
  );
}
