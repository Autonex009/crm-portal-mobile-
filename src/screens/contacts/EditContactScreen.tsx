import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { FormField } from '@/components/ui';
import { useContact } from '@/hooks/useContacts';

export default function EditContactScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: contact } = useContact(id);

  const [first, ...rest] = (contact?.name ?? '').split(' ');
  const fields = [
    { label: 'Company *', value: contact?.company, select: true },
    { label: 'First Name *', value: first },
    { label: 'Last Name *', value: rest.join(' ') },
    { label: 'Email *', value: contact?.email },
    { label: 'Phone', value: contact?.phone },
    { label: 'Job Title', value: contact?.title },
  ];

  return (
    <View className="flex-1 bg-canvas">
      <ScrollView contentContainerClassName="px-4 pt-4 pb-6 gap-4">
        <Text className="text-muted text-sm">Update this contact's details.</Text>
        {fields.map((f) => (
          <FormField key={f.label} label={f.label} value={f.value} select={f.select} />
        ))}
      </ScrollView>
      <View className="flex-row gap-2.5 p-4 bg-surface">
        <Pressable onPress={() => router.back()} className="flex-1 h-12 rounded-2xl border border-border items-center justify-center">
          <Text className="text-ink font-bold">Cancel</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} className="flex-[2] h-12 rounded-2xl bg-accent items-center justify-center">
          <Text className="text-white font-bold">Save Changes</Text>
        </Pressable>
      </View>
    </View>
  );
}
