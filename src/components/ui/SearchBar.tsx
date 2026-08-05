import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export function SearchBar({ value, onChangeText, placeholder = 'Search...', onClear }: SearchBarProps) {
  const handleClear = () => {
    onChangeText('');
    if (onClear) onClear();
  };

  return (
    <View className="flex-row items-center h-12 bg-surface dark:bg-surface rounded-2xl px-3.5 border border-border/70 dark:border-border/70 my-1">
      <Ionicons name="search-outline" size={18} color="#94A3B8" className="mr-2" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        className="flex-1 text-ink dark:text-ink text-sm font-medium h-full py-0"
      />
      {value.length > 0 && (
        <Pressable onPress={handleClear} className="p-1">
          <Ionicons name="close-circle" size={18} color="#94A3B8" />
        </Pressable>
      )}
    </View>
  );
}
