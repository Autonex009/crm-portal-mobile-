import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Avatar, Card, Chip, EmptyState, SearchBar } from '@/components/ui';
import { useContacts } from '@/hooks/useContacts';
import { routes } from '@/navigation/routes';
import { useUIStore, type ContactView } from '@/store/useUIStore';

const VIEWS: ContactView[] = ['Active', 'Archived'];

export default function ContactsScreen() {
  const router = useRouter();
  const { data: contacts = [] } = useContacts();
  const { contactView, setContactView } = useUIStore();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return contacts.filter((c) => {
      const matchesView = contactView === 'Archived' ? !!c.archived : !c.archived;
      const matchesQuery = !q || [c.name, c.company, c.title, c.email].some((v) => v?.toLowerCase().includes(q));
      return matchesView && matchesQuery;
    });
  }, [contacts, contactView, search]);

  return (
    <View className="flex-1 bg-canvas">
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => router.push(routes.addContact)} className="mr-4">
              <Text className="text-2xl text-ink">+</Text>
            </Pressable>
          ),
        }}
      />
      <View className="px-4 pt-3 gap-2.5">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search contacts" />
        <View className="flex-row gap-2">
          {VIEWS.map((v) => (
            <View key={v} className="flex-1">
              <Chip label={v} active={contactView === v} onPress={() => setContactView(v)} />
            </View>
          ))}
        </View>
      </View>

      <ScrollView contentContainerClassName="px-4 pt-2.5 pb-24 gap-2.5">
        {filtered.map((c) => (
          <Card key={c.id} onPress={() => router.push(routes.contactDetail(c.id))} className="flex-row gap-3 items-center">
            <Avatar initials={c.initials} />
            <View className="min-w-0 flex-1">
              <Text className="text-ink font-bold text-base">{c.name}</Text>
              <Text className="text-muted text-xs">{c.title} · {c.company}</Text>
              <Text className="text-faint text-xs" numberOfLines={1}>{c.email} · {c.phone}</Text>
            </View>
          </Card>
        ))}
        {filtered.length === 0 ? <EmptyState message="No contacts found" /> : null}
      </ScrollView>
    </View>
  );
}
