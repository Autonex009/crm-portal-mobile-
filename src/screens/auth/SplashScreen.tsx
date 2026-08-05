import React, { useEffect } from 'react';
import { DimensionValue, Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';

export function SplashScreen() {
  const finishSplash = useAuthStore((s) => s.finishSplash);

  const logoScale = useSharedValue(0.85);
  const logoOpacity = useSharedValue(0);
  const progressWidth = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 600 });
    logoScale.value = withSpring(1, { damping: 12 });
    progressWidth.value = withTiming(100, { duration: 2400 });

    const timer = setTimeout(() => {
      finishSplash();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%` as DimensionValue,
  }));

  return (
    <Pressable onPress={finishSplash} className="flex-1 bg-[#0F172A] justify-between p-8 items-center">
      <View className="flex-1 items-center justify-center gap-6">
        {/* Animated Brand Logo Icon */}
        <Animated.View
          style={[logoAnimatedStyle]}
          className="w-28 h-28 rounded-3xl bg-primary/20 items-center justify-center border-2 border-indigo-500/40 shadow-2xl shadow-indigo-500/50 relative"
        >
          <View className="w-20 h-20 rounded-2xl bg-primary items-center justify-center border border-white/20">
            <Ionicons name="stats-chart" size={40} color="#FFFFFF" />
          </View>
        </Animated.View>

        {/* Brand Text */}
        <View className="items-center gap-1.5">
          <Text className="text-white text-3xl font-black tracking-tight">CRM Mobile</Text>
          <Text className="text-indigo-300 text-xs font-bold uppercase tracking-widest">
            Enterprise Sales Intelligence
          </Text>
        </View>
      </View>

      {/* Loading Progress & Footer */}
      <View className="w-full gap-4 items-center mb-6">
        <View className="w-48 h-1.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
          <Animated.View
            style={[progressAnimatedStyle]}
            className="h-full bg-indigo-500 rounded-full"
          />
        </View>
        <Text className="text-slate-500 text-[11px] font-medium">Tap anywhere to skip</Text>
      </View>
    </Pressable>
  );
}
