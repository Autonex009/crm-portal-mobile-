import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { FormField } from '@/components/ui';

const FIELDS = [
  { label: 'Company Name *', placeholder: 'Acme Corp' },
  { label: 'Domain', placeholder: 'acme.com' },
  { label: 'Industry', placeholder: 'Select industry', select: true },
];

export default function AddCompanyScreen() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-canvas">
      <ScrollView contentContainerClassName="px-4 pt-4 pb-6 gap-4">
        <Text className="text-muted text-sm">Create a new company record.</Text>
        {FIELDS.map((f) => (
          <FormField key={f.label} label={f.label} placeholder={f.placeholder} select={f.select} />
        ))}
      </ScrollView>
      <View className="flex-row gap-2.5 p-4 bg-surface">
        <Pressable onPress={() => router.back()} className="flex-1 h-12 rounded-2xl border border-border items-center justify-center">
          <Text className="text-ink font-bold">Cancel</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} className="flex-[2] h-12 rounded-2xl bg-accent items-center justify-center">
          <Text className="text-white font-bold">Create Company</Text>
        </Pressable>
      </View>
    </View>
  );
}
