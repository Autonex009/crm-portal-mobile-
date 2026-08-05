import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { useAuthStore } from '@/store/useAuthStore';

type AuthMode = 'signin' | 'signup';
type UserRole = 'Director' | 'Exec' | 'Lead';

export function LoginScreen() {
  const login = useAuthStore((s) => s.login);
  const { showToast } = useToast();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('Director');
  const [email, setEmail] = useState('karan@crmmobile.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Shared values for tab indicator and card transitions
  const tabPosition = useSharedValue(0);
  const cardOpacity = useSharedValue(1);

  const switchMode = (newMode: AuthMode) => {
    if (newMode === mode) return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}

    setMode(newMode);
    setErrors({});
    tabPosition.value = withSpring(newMode === 'signin' ? 0 : 1, { damping: 14 });

    cardOpacity.value = withSequence(
      withTiming(0.4, { duration: 150 }),
      withTiming(1, { duration: 200 })
    );
  };

  const handleAuthSubmit = () => {
    Keyboard.dismiss();

    if (!email.trim()) {
      setErrors({ email: 'Email address is required' });
      return;
    }
    if (!password.trim() || password.length < 6) {
      setErrors({ password: 'Password must be at least 6 characters' });
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setErrors({ fullName: 'Full Name is required for registration' });
      return;
    }

    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {}

    login(email);
    if (mode === 'signin') {
      showToast('Welcome back to CRM Mobile!', 'success');
    } else {
      showToast('Account registered successfully!', 'success');
    }
  };

  const handleBiometricLogin = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}
    login('karan@crmmobile.com');
    showToast('Biometric authentication verified', 'success');
  };

  const tabIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tabPosition.value * 140 }],
  }));

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
  }));

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-slate-50 dark:bg-canvas"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-5 py-10 gap-6"
          showsVerticalScrollIndicator={false}
        >
          {/* Header & Brand Icon */}
          <View className="items-center gap-3 mt-4">
            <View className="w-16 h-16 rounded-2xl bg-indigo-500/10 items-center justify-center border border-indigo-500/20 shadow-md shadow-indigo-500/10">
              <Ionicons name="stats-chart" size={32} color="#4F46E5" />
            </View>
            <View className="items-center">
              <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {mode === 'signin' ? 'Welcome Back' : 'Create Your Account'}
              </Text>
              <Text className="text-slate-500 dark:text-slate-400 text-xs font-semibold mt-1 text-center">
                {mode === 'signin'
                  ? 'Sign in to access real-time CRM deals & leads'
                  : 'Join CRM Mobile to accelerate your sales pipeline'}
              </Text>
            </View>
          </View>

          {/* Mode Switcher Segmented Control */}
          <View className="mx-4 h-12 bg-slate-200/70 dark:bg-surface2 rounded-2xl p-1 flex-row relative border border-slate-300/60 dark:border-border/60">
            <Animated.View
              style={[tabIndicatorStyle]}
              className="absolute left-1 top-1 bottom-1 w-[140px] bg-white dark:bg-surface rounded-xl border border-slate-200 dark:border-border/80 shadow-sm"
            />
            <Pressable
              onPress={() => switchMode('signin')}
              className="flex-1 items-center justify-center z-10"
            >
              <Text
                className={`text-xs font-bold ${
                  mode === 'signin' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
                }`}
              >
                Sign In
              </Text>
            </Pressable>
            <Pressable
              onPress={() => switchMode('signup')}
              className="flex-1 items-center justify-center z-10"
            >
              <Text
                className={`text-xs font-bold ${
                  mode === 'signup' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
                }`}
              >
                Create Account
              </Text>
            </Pressable>
          </View>

          {/* Main Auth Form Card */}
          <Animated.View
            style={[cardAnimatedStyle]}
            className="bg-white dark:bg-surface border border-slate-200 dark:border-border/80 rounded-3xl p-6 gap-4 shadow-xl shadow-slate-200/50 dark:shadow-none"
          >
            {mode === 'signup' && (
              <>
                <Input
                  label="Full Name"
                  placeholder="e.g. Karan Paigude"
                  value={fullName}
                  onChangeText={(text) => {
                    setFullName(text);
                    if (errors.fullName) setErrors((e) => ({ ...e, fullName: '' }));
                  }}
                  error={errors.fullName}
                />

                <Input
                  label="Company Name"
                  placeholder="e.g. Autonex Solutions"
                  value={companyName}
                  onChangeText={setCompanyName}
                />

                {/* Role Selection Chips */}
                <View className="gap-1.5">
                  <Text className="text-slate-600 dark:text-slate-400 text-xs font-bold">Sales Role</Text>
                  <View className="flex-row gap-2">
                    {(['Director', 'Exec', 'Lead'] as UserRole[]).map((r) => (
                      <Pressable
                        key={r}
                        onPress={() => {
                          try {
                            Haptics.selectionAsync();
                          } catch {}
                          setSelectedRole(r);
                        }}
                        className={`flex-1 py-2.5 rounded-xl border items-center justify-center ${
                          selectedRole === r
                            ? 'bg-indigo-50 border-indigo-600 dark:bg-indigo-500/20 dark:border-indigo-500'
                            : 'bg-slate-100/80 border-slate-200 dark:bg-surface2/50 dark:border-border/60'
                        }`}
                      >
                        <Text
                          className={`text-xs font-bold ${
                            selectedRole === r ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600'
                          }`}
                        >
                          {r === 'Director' ? 'Director' : r === 'Exec' ? 'Account Exec' : 'Team Lead'}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </>
            )}

            <Input
              label="Work Email Address"
              placeholder="karan@crmmobile.com"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((e) => ({ ...e, email: '' }));
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <View className="gap-1.5 relative">
              <Input
                label="Password"
                placeholder="Enter 6+ characters"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors((e) => ({ ...e, password: '' }));
                }}
                secureTextEntry={!showPassword}
                error={errors.password}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 p-2"
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#64748B"
                />
              </Pressable>
            </View>

            {/* Quick Actions & Remember Me */}
            <View className="flex-row items-center justify-between mt-1">
              {mode === 'signin' ? (
                <>
                  <Pressable
                    onPress={() => {
                      setRememberMe(!rememberMe);
                      try {
                        Haptics.selectionAsync();
                      } catch {}
                    }}
                    className="flex-row items-center gap-2"
                  >
                    <View
                      className={`w-4 h-4 rounded border items-center justify-center ${
                        rememberMe ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-slate-100'
                      }`}
                    >
                      {rememberMe && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
                    </View>
                    <Text className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                      Remember me
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => showToast('Password reset link dispatched', 'info')}
                  >
                    <Text className="text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                      Forgot Password?
                    </Text>
                  </Pressable>
                </>
              ) : (
                <Pressable
                  onPress={() => {
                    setEmail('karan@crmmobile.com');
                    setPassword('password123');
                    setFullName('Karan Paigude');
                    setCompanyName('Autonex Corp');
                    showToast('Filled sample registration data', 'info');
                  }}
                >
                  <Text className="text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                    Fill Demo Signup
                  </Text>
                </Pressable>
              )}
            </View>

            {/* Primary Action Button */}
            <Button
              label={mode === 'signin' ? 'Sign In to Dashboard' : 'Complete Account Registration'}
              variant="primary"
              onPress={handleAuthSubmit}
              className="mt-2"
            />

            {/* Divider */}
            <View className="flex-row items-center gap-3 my-1">
              <View className="flex-1 h-[1px] bg-slate-200 dark:bg-border/60" />
              <Text className="text-slate-400 text-[10px] uppercase font-bold">Or continue with</Text>
              <View className="flex-1 h-[1px] bg-slate-200 dark:bg-border/60" />
            </View>

            {/* Quick Auth Social Buttons */}
            <View className="flex-row gap-3">
              <Pressable
                onPress={handleBiometricLogin}
                className="flex-1 flex-row items-center justify-center gap-2 h-11 rounded-2xl border border-slate-200 dark:border-border/80 bg-slate-100/70 dark:bg-surface2/30"
              >
                <Ionicons name="finger-print-outline" size={20} color="#4F46E5" />
                <Text className="text-slate-800 dark:text-slate-200 font-bold text-xs">FaceID</Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  try {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  } catch {}
                  login('google.user@crmmobile.com');
                  showToast('Signed in via Google Workspace', 'success');
                }}
                className="flex-1 flex-row items-center justify-center gap-2 h-11 rounded-2xl border border-slate-200 dark:border-border/80 bg-slate-100/70 dark:bg-surface2/30"
              >
                <Ionicons name="logo-google" size={18} color="#EA4335" />
                <Text className="text-slate-800 dark:text-slate-200 font-bold text-xs">Google</Text>
              </Pressable>
            </View>
          </Animated.View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
