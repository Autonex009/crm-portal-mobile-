import { Tabs, useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { routes } from '@/navigation/routes';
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
  const tabBarVisible = useUIStore((state) => state.tabBarVisible);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: withTiming(tabBarVisible ? 0 : 120, { duration: 250 }),
        },
      ],
      opacity: withTiming(tabBarVisible ? 1 : 0, { duration: 200 }),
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
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.12,
          shadowRadius: 10,
          elevation: 6,
        },
        animatedStyle,
      ]}
      className="bg-surface/95 border border-border/80"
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
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        let glyph = '⌂';
        if (route.name === 'billing') {
          glyph = '₹';
        } else if (route.name === 'more') {
          glyph = '≡';
        }

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            className="flex-1 items-center justify-center h-full"
          >
            <View className={`items-center justify-center w-12 h-12 rounded-full ${isFocused ? 'bg-primary/10' : ''}`}>
              <Text 
                className={`text-xl font-bold leading-none ${isFocused ? 'text-primary' : 'text-faint'}`}
              >
                {glyph}
              </Text>
              <Text 
                className={`text-[10px] font-bold mt-0.5 leading-none ${isFocused ? 'text-primary' : 'text-faint'}`}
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
