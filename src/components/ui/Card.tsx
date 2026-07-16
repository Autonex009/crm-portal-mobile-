import { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cardShadow } from '@/utils/shadows';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  /** Disable the elevation shadow (e.g. for flat inset panels). */
  flat?: boolean;
  className?: string;
}

/** Rounded elevated surface used across list rows, detail panels, and tiles. */
export function Card({ children, onPress, flat = false, className = '' }: CardProps) {
  const base = `bg-surface rounded-3xl p-4 border border-border/60 ${className}`;
  const shadow = flat ? undefined : cardShadow;
  if (onPress) {
    return (
      <Pressable onPress={onPress} className={base} style={shadow}>
        {children}
      </Pressable>
    );
  }
  return (
    <View className={base} style={shadow}>
      {children}
    </View>
  );
}
