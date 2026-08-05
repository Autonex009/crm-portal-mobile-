import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectSheetProps {
  visible: boolean;
  title: string;
  options: SelectOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}

export const SelectSheet: React.FC<SelectSheetProps> = ({
  visible,
  title,
  options,
  selectedValue,
  onSelect,
  onClose,
}) => {
  const handleSelect = (val: string) => {
    try {
      Haptics.selectionAsync();
    } catch {}
    onSelect(val);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 bg-black/50 justify-end"
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="bg-surface dark:bg-surface rounded-t-3xl p-5 max-h-[70%]"
        >
          {/* Header */}
          <View className="flex-row items-center justify-between pb-4 border-b border-border/50">
            <Text className="text-base font-bold text-ink dark:text-ink">{title}</Text>
            <Pressable onPress={onClose} className="p-1 rounded-full bg-surface2">
              <Ionicons name="close" size={20} color="#64748B" />
            </Pressable>
          </View>

          {/* Options list */}
          <ScrollView className="py-2" showsVerticalScrollIndicator={false}>
            {options.map((opt) => {
              const isSelected = opt.value === selectedValue;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => handleSelect(opt.value)}
                  className={`flex-row items-center justify-between p-3.5 my-1 rounded-xl ${
                    isSelected ? 'bg-primary/10' : 'bg-transparent'
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-primary' : 'text-ink dark:text-ink'
                    }`}
                  >
                    {opt.label}
                  </Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={20} color="#4F46E5" />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};
