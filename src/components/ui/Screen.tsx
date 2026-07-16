import { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useScrollTabBar } from '@/hooks/useScrollTabBar';

interface ScreenProps {
  children: ReactNode;
  scroll?: boolean;
  /** Extra bottom padding to clear the tab bar / footer. */
  contentClassName?: string;
}

/** Safe-area page wrapper. Scrolls by default. */
export function Screen({ children, scroll = true, contentClassName = '' }: ScreenProps) {
  const handleScroll = useScrollTabBar();

  const inner = (
    <View className={`px-4 pt-3 pb-24 gap-4 ${contentClassName}`}>{children}</View>
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-canvas">
      {scroll ? (
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          onScroll={handleScroll} 
          scrollEventThrottle={16}
        >
          {inner}
        </ScrollView>
      ) : (
        <View className="flex-1">{inner}</View>
      )}
    </SafeAreaView>
  );
}
