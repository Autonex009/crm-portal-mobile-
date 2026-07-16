import { useRef } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import { useUIStore } from '@/store/useUIStore';

export function useScrollTabBar() {
  const setTabBarVisible = useUIStore((state) => state.setTabBarVisible);
  const tabBarVisible = useUIStore((state) => state.tabBarVisible);
  const lastScrollY = useRef(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentY = event.nativeEvent.contentOffset.y;
    const contentHeight = event.nativeEvent.contentSize.height;
    const layoutHeight = event.nativeEvent.layoutMeasurement.height;

    // Ignore bounce effects (iOS specific)
    if (currentY < 0 || currentY + layoutHeight > contentHeight) {
      return;
    }

    const diff = currentY - lastScrollY.current;

    // Only respond to scroll differences larger than 10 pixels to avoid flickering
    if (Math.abs(diff) > 10) {
      if (diff > 0 && currentY > 50) {
        // Scrolling down -> hide tab bar
        if (tabBarVisible) {
          setTabBarVisible(false);
        }
      } else if (diff < 0) {
        // Scrolling up -> show tab bar
        if (!tabBarVisible) {
          setTabBarVisible(true);
        }
      }
      lastScrollY.current = currentY;
    }
  };

  return handleScroll;
}
