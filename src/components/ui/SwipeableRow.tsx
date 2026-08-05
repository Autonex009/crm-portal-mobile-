import React from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export interface SwipeableRowProps {
  children: React.ReactNode;
  onSwipeRight?: () => void; // e.g. Call / Email
  rightActionIcon?: keyof typeof Ionicons.glyphMap;
  rightActionLabel?: string;
  onSwipeLeft?: () => void; // e.g. Delete / Archive
  leftActionIcon?: keyof typeof Ionicons.glyphMap;
  leftActionLabel?: string;
}

export const SwipeableRow: React.FC<SwipeableRowProps> = ({
  children,
  onSwipeRight,
  rightActionIcon = 'call',
  rightActionLabel = 'Call',
  onSwipeLeft,
  leftActionIcon = 'trash',
  leftActionLabel = 'Delete',
}) => {
  const renderRightActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    if (!onSwipeLeft) return null;
    const trans = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [0, 80],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={{ transform: [{ translateX: trans }] }}
        className="w-20 bg-danger justify-center items-center rounded-2xl my-1.5 ml-2"
      >
        <Pressable
          onPress={() => {
            try {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            } catch {}
            onSwipeLeft();
          }}
          className="items-center justify-center w-full h-full"
        >
          <Ionicons name={leftActionIcon} size={20} color="#FFFFFF" />
          <Text className="text-[10px] font-bold text-white mt-1">{leftActionLabel}</Text>
        </Pressable>
      </Animated.View>
    );
  };

  const renderLeftActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    if (!onSwipeRight) return null;
    const trans = dragX.interpolate({
      inputRange: [0, 80],
      outputRange: [-80, 0],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={{ transform: [{ translateX: trans }] }}
        className="w-20 bg-primary justify-center items-center rounded-2xl my-1.5 mr-2"
      >
        <Pressable
          onPress={() => {
            try {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            } catch {}
            onSwipeRight();
          }}
          className="items-center justify-center w-full h-full"
        >
          <Ionicons name={rightActionIcon} size={20} color="#FFFFFF" />
          <Text className="text-[10px] font-bold text-white mt-1">{rightActionLabel}</Text>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      renderLeftActions={renderLeftActions}
      friction={2}
      overshootRight={false}
      overshootLeft={false}
    >
      {children}
    </Swipeable>
  );
};
