import { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useUIStore } from '@/store/useUIStore';

export default function TabsLayout() {
  const { colorScheme } = useColorScheme();
  const dark = colorScheme === 'dark';
  const theme = dark
    ? { bg: '#0B0D14', ink: '#F1F5F9' }
    : { bg: '#F6F7FB', ink: '#0F172A' };

  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: theme.bg },
        headerShadowVisible: false,
        headerTintColor: theme.ink,
        headerTitleStyle: { fontWeight: '800', color: theme.ink },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="billing"
        options={{
          title: 'Billing',
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
        }}
      />
    </Tabs>
  );
}

function FloatingTabBar({ state, descriptors, navigation }: any) {
  const { bottom } = useSafeAreaInsets();
  const tabBarVisible = useUIStore((s) => s.tabBarVisible);

  const translateY = useSharedValue(0);
  const opacityVal = useSharedValue(1);

  useEffect(() => {
    translateY.value = withTiming(tabBarVisible ? 0 : 120, { duration: 250 });
    opacityVal.value = withTiming(tabBarVisible ? 1 : 0, { duration: 200 });
  }, [tabBarVisible]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacityVal.value,
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          bottom: 20 + (bottom > 0 ? bottom - 10 : 0),
          left: 20,
          right: 20,
          height: 64,
          borderRadius: 32,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          shadowColor: '#4F46E5',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.15,
          shadowRadius: 16,
          elevation: 8,
        },
        animatedStyle,
      ]}
      className="bg-surface/95 dark:bg-surface/95 border border-border/80"
    >
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          try {
            Haptics.selectionAsync();
          } catch {}

          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';
        if (route.name === 'index') {
          iconName = isFocused ? 'home' : 'home-outline';
        } else if (route.name === 'billing') {
          iconName = isFocused ? 'receipt' : 'receipt-outline';
        } else if (route.name === 'more') {
          iconName = isFocused ? 'grid' : 'grid-outline';
        }

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            className="flex-1 items-center justify-center h-full"
          >
            <View
              className={`items-center justify-center px-4 py-1.5 rounded-full ${
                isFocused ? 'bg-primary/10 dark:bg-primary/20' : ''
              }`}
            >
              <Ionicons
                name={iconName}
                size={22}
                color={isFocused ? '#4F46E5' : '#94A3B8'}
              />
              <Text
                className={`text-[10px] font-bold mt-0.5 ${
                  isFocused ? 'text-primary' : 'text-faint'
                }`}
              >
                {label}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </Animated.View>
  );
}
