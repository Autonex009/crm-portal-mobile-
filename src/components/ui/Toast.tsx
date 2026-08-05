import React, { createContext, useContext, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export type ToastType = 'success' | 'error' | 'info';

interface ToastMessage {
  id: string;
  title: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (title: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (title: string, type: ToastType = 'success') => {
    try {
      Haptics.notificationAsync(
        type === 'success'
          ? Haptics.NotificationFeedbackType.Success
          : Haptics.NotificationFeedbackType.Warning
      );
    } catch {}

    const id = Date.now().toString();
    setToast({ id, title, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'success':
        return <Ionicons name="checkmark-circle" size={20} color="#16A34A" />;
      case 'error':
        return <Ionicons name="alert-circle" size={20} color="#DC2626" />;
      default:
        return <Ionicons name="information-circle" size={20} color="#4F46E5" />;
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Animated.View
          entering={FadeInUp.springify().damping(18)}
          exiting={FadeOutUp}
          className="absolute top-12 left-5 right-5 z-50 flex-row items-center p-3.5 rounded-2xl bg-surface dark:bg-surface border border-border/80 shadow-lg gap-3"
        >
          {getIcon(toast.type)}
          <Text className="flex-1 text-xs font-semibold text-ink dark:text-ink">
            {toast.title}
          </Text>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
