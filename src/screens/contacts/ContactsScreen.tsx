import React, { useMemo, useState } from 'react';
import { Linking, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Card, Chip, EmptyState, SearchBar } from '@/components/ui';
import { SwipeableRow } from '@/components/ui/SwipeableRow';
import { useToast } from '@/components/ui/Toast';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';
import { useUIStore, type ContactView } from '@/store/useUIStore';

const VIEWS: ContactView[] = ['Active', 'Archived'];

export default function ContactsScreen() {
  const router = useRouter();
  const contacts = useCRMStore((s) => s.contacts);
  const deleteContact = useCRMStore((s) => s.deleteContact);
  const { showToast } = useToast();

  const { contactView, setContactView } = useUIStore();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return contacts.filter((c) => {
      const matchesView = contactView === 'Archived' ? !!c.archived : !c.archived;
      const matchesQuery =
        !q || [c.name, c.company, c.title, c.email].some((v) => v?.toLowerCase().includes(q));
      return matchesView && matchesQuery;
    });
  }, [contacts, contactView, search]);

  const handleDelete = (id: string, name: string) => {
    deleteContact(id);
    showToast(`Removed contact "${name}"`, 'info');
  };

  const handleContactAction = (email: string, phone: string) => {
    if (phone) {
      Linking.openURL(`tel:${phone}`);
    } else if (email) {
      Linking.openURL(`mailto:${email}`);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas">
      <Stack.Screen
        options={{
          headerTitle: 'Contacts Directory',
          headerRight: () => (
            <Pressable
              onPress={() => router.push(routes.addContact)}
              className="p-1.5 rounded-full bg-primary mr-2"
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </Pressable>
          ),
        }}
      />

      <View className="px-4 pt-3 gap-2.5">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search contacts..." />
        <View className="flex-row gap-2">
          {VIEWS.map((v) => (
            <View key={v} className="flex-1">
              <Chip label={v} active={contactView === v} onPress={() => setContactView(v)} />
            </View>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerClassName="px-4 pt-2.5 pb-24 gap-2.5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4F46E5" />
        }
      >
        {filtered.map((c) => (
          <SwipeableRow
            key={c.id}
            onSwipeRight={() => handleContactAction(c.email, c.phone)}
            onSwipeLeft={() => handleDelete(c.id, c.name)}
          >
            <Card
              onPress={() => router.push(routes.contactDetail(c.id))}
              className="flex-row gap-3 items-center"
            >
              <Avatar initials={c.initials} />
              <View className="min-w-0 flex-1">
                <Text className="text-ink dark:text-ink font-bold text-base">{c.name}</Text>
                <Text className="text-muted dark:text-muted text-xs font-semibold">
                  {c.title} · {c.company}
                </Text>
                <Text className="text-faint dark:text-faint text-xs mt-0.5" numberOfLines={1}>
                  {c.email} {c.phone ? `· ${c.phone}` : ''}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </Card>
          </SwipeableRow>
        ))}
        {filtered.length === 0 ? <EmptyState message="No contacts found" /> : null}
      </ScrollView>
    </View>
  );
}
