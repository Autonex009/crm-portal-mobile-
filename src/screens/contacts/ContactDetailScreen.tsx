import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Avatar, Card, Screen } from '@/components/ui';
import { useContact } from '@/hooks/useContacts';
import { routes } from '@/navigation/routes';

export default function ContactDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: contact } = useContact(id);

  if (!contact) {
    return (
      <Screen>
        <Text className="text-muted">Contact not found.</Text>
      </Screen>
    );
  }

  const fields = [
    { label: 'Company', value: contact.company },
    { label: 'Job Title', value: contact.title },
    { label: 'Email', value: contact.email },
    { label: 'Phone', value: contact.phone },
  ];

  return (
    <Screen>
      <Card className="items-center gap-2.5">
        <Avatar initials={contact.initials} size={72} />
        <Text className="text-ink text-xl font-extrabold">{contact.name}</Text>
        <Text className="text-muted text-sm">{contact.title} · {contact.company}</Text>
      </Card>

      <Card className="p-0">
        {fields.map((f) => (
          <View key={f.label} className="px-4 py-3.5 border-b border-divider gap-0.5">
            <Text className="text-faint text-xs font-bold uppercase">{f.label}</Text>
            <Text className="text-ink font-semibold text-sm">{f.value}</Text>
          </View>
        ))}
      </Card>

      <View className="gap-2.5">
        <Pressable onPress={() => router.push(routes.editContact(contact.id))} className="h-12 rounded-2xl border border-border bg-surface items-center justify-center">
          <Text className="text-ink font-bold">Edit</Text>
        </Pressable>
        <View className="flex-row gap-2.5">
          <Pressable className="flex-1 h-12 rounded-2xl border border-border bg-surface items-center justify-center">
            <Text className="text-ink-2 font-bold">Archive</Text>
          </Pressable>
          <Pressable className="flex-1 h-12 rounded-2xl border border-danger-border bg-surface items-center justify-center">
            <Text className="text-danger font-bold">Delete</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}
