import React from 'react';
import {
  Pressable,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClear?: () => void;
  containerClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onClear,
  value,
  onChangeText,
  placeholder,
  containerClassName = '',
  editable = true,
  ...props
}) => {
  return (
    <View className={`w-full mb-3 ${containerClassName}`}>
      {label && (
        <Text className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-muted mb-1.5 ml-0.5">
          {label}
        </Text>
      )}

      <View
        className={`flex-row items-center rounded-xl px-3.5 h-12 bg-surface2 dark:bg-surface2 border ${
          error
            ? 'border-danger dark:border-danger'
            : 'border-border/60 dark:border-border/60'
        } ${!editable ? 'opacity-60' : 'opacity-100'}`}
      >
        {leftIcon && <View className="mr-2.5">{leftIcon}</View>}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          editable={editable}
          className="flex-1 text-sm font-medium text-ink dark:text-ink h-full py-0"
          {...props}
        />

        {value && onClear ? (
          <Pressable onPress={onClear} className="p-1">
            <Ionicons name="close-circle" size={18} color="#94A3B8" />
          </Pressable>
        ) : rightIcon ? (
          <View className="ml-2">{rightIcon}</View>
        ) : null}
      </View>

      {error ? (
        <Text className="text-xs font-medium text-danger mt-1 ml-1">{error}</Text>
      ) : null}
    </View>
  );
};
