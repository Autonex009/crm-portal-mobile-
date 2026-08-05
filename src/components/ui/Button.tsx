import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface ButtonProps {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  className = '',
  style,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = (e: GestureResponderEvent) => {
    if (disabled || loading) return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    onPress(e);
  };

  // Base variant styles
  const variantStyles = {
    primary: 'bg-primary text-white',
    secondary: 'bg-surface2 text-ink border border-border/80',
    ghost: 'bg-transparent text-primary',
    danger: 'bg-danger text-white',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 rounded-lg text-xs font-semibold',
    md: 'px-4 py-2.5 rounded-xl text-sm font-semibold',
    lg: 'px-5 py-3.5 rounded-2xl text-base font-semibold',
  };

  const containerSizes = {
    sm: 'h-9 min-w-[70px]',
    md: 'h-11 min-w-[100px]',
    lg: 'h-13 min-w-[130px]',
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[animatedStyle, style]}
      className={`flex-row items-center justify-center rounded-xl ${
        containerSizes[size]
      } ${variantStyles[variant].split(' ')[0]} ${
        disabled ? 'opacity-50' : 'opacity-100'
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'danger' ? '#FFFFFF' : '#4F46E5'}
        />
      ) : (
        <View className="flex-row items-center justify-center gap-2 px-3">
          {icon && iconPosition === 'left' && <View>{icon}</View>}
          <Text
            className={`${sizeStyles[size]} ${
              variant === 'primary' || variant === 'danger'
                ? 'text-white'
                : variant === 'ghost'
                ? 'text-primary dark:text-primary'
                : 'text-ink dark:text-ink'
            }`}
          >
            {label}
          </Text>
          {icon && iconPosition === 'right' && <View>{icon}</View>}
        </View>
      )}
    </AnimatedPressable>
  );
};
