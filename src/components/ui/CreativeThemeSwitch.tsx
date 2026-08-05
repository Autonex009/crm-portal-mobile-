import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useColorScheme } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export function CreativeThemeSwitch() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const progress = useSharedValue(isDark ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(isDark ? 1 : 0, {
      damping: 15,
      stiffness: 120,
    });
  }, [isDark]);

  const toggleTheme = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}
    setColorScheme(isDark ? 'light' : 'dark');
  };

  const containerAnimatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ['#FEF3C7', '#1E1B4B'] // Gold warm vs Cosmic Indigo
    );
    const borderColor = interpolateColor(
      progress.value,
      [0, 1],
      ['#FDE047', '#4338CA']
    );
    return {
      backgroundColor,
      borderColor,
    };
  });

  const sliderAnimatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(progress.value, [0, 1], [0, 130]);
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ['#FFFFFF', '#312E81']
    );
    return {
      transform: [{ translateX }],
      backgroundColor,
    };
  });

  const sunIconStyle = useAnimatedStyle(() => {
    const rotation = interpolate(progress.value, [0, 1], [0, 180]);
    const scale = interpolate(progress.value, [0, 1], [1.1, 0.85]);
    const opacity = interpolate(progress.value, [0, 1], [1, 0.4]);
    return {
      transform: [{ rotate: `${rotation}deg` }, { scale }],
      opacity,
    };
  });

  const moonIconStyle = useAnimatedStyle(() => {
    const rotation = interpolate(progress.value, [0, 1], [-180, 0]);
    const scale = interpolate(progress.value, [0, 1], [0.85, 1.1]);
    const opacity = interpolate(progress.value, [0, 1], [0.4, 1]);
    return {
      transform: [{ rotate: `${rotation}deg` }, { scale }],
      opacity,
    };
  });

  return (
    <Pressable onPress={toggleTheme}>
      <Animated.View
        style={[containerAnimatedStyle]}
        className="w-full h-20 rounded-3xl p-2 border-2 flex-row items-center justify-between relative overflow-hidden shadow-lg"
      >
        {/* Animated Sliding Background Pill */}
        <Animated.View
          style={[sliderAnimatedStyle]}
          className="absolute left-2 top-2 bottom-2 w-[48%] rounded-2xl shadow-md border border-black/5 dark:border-white/10"
        />

        {/* Light Option (Sun) */}
        <View className="w-[48%] flex-row items-center justify-center gap-2.5 z-10 py-3">
          <Animated.View style={[sunIconStyle]}>
            <Ionicons name="sunny" size={22} color={isDark ? '#94A3B8' : '#D97706'} />
          </Animated.View>
          <Text
            className={`text-xs font-black uppercase tracking-wider ${
              !isDark ? 'text-amber-900' : 'text-slate-400'
            }`}
          >
            Daylight
          </Text>
        </View>

        {/* Dark Option (Moon) */}
        <View className="w-[48%] flex-row items-center justify-center gap-2.5 z-10 py-3">
          <Animated.View style={[moonIconStyle]}>
            <Ionicons name="moon" size={20} color={isDark ? '#818CF8' : '#64748B'} />
          </Animated.View>
          <Text
            className={`text-xs font-black uppercase tracking-wider ${
              isDark ? 'text-indigo-200' : 'text-slate-500'
            }`}
          >
            Midnight
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}
