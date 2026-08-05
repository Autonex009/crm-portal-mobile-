import React, { useMemo } from 'react';
import { Linking, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Card, Screen } from '@/components/ui';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';

export default function ContactDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { showToast } = useToast();

  const contacts = useCRMStore((s) => s.contacts);
  const updateContact = useCRMStore((s) => s.updateContact);
  const deleteContact = useCRMStore((s) => s.deleteContact);

  const contact = useMemo(() => contacts.find((c) => c.id === id), [contacts, id]);

  if (!contact) {
    return (
      <Screen>
        <View className="p-6 items-center justify-center min-h-[300px]">
          <Ionicons name="person-outline" size={48} color="#94A3B8" />
          <Text className="text-lg font-bold text-ink dark:text-ink mt-3">Contact not found</Text>
          <Button label="Back to Contacts" onPress={() => router.back()} className="mt-4" />
        </View>
      </Screen>
    );
  }

  const handleCall = () => {
    if (contact.phone) Linking.openURL(`tel:${contact.phone}`);
  };

  const handleEmail = () => {
    if (contact.email) Linking.openURL(`mailto:${contact.email}`);
  };

  const handleToggleArchive = () => {
    updateContact(contact.id, { archived: !contact.archived });
    showToast(contact.archived ? 'Contact restored' : 'Contact archived', 'info');
  };

  const handleDelete = () => {
    deleteContact(contact.id);
    showToast(`Deleted ${contact.name}`, 'info');
    router.back();
  };

  const fields = [
    { label: 'Company', value: contact.company },
    { label: 'Job Title', value: contact.title },
    { label: 'Email Address', value: contact.email },
    { label: 'Phone Number', value: contact.phone || 'Not provided' },
  ];

  return (
    <Screen>
      <ScrollView className="gap-4 pb-12" showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Card className="items-center gap-3 p-6 border border-border/70">
          <Avatar initials={contact.initials} size={72} />
          <View className="items-center">
            <Text className="text-ink dark:text-ink text-2xl font-black">{contact.name}</Text>
            <Text className="text-muted dark:text-muted text-sm font-semibold">
              {contact.title} · {contact.company}
            </Text>
          </View>

          {/* Quick Action Buttons */}
          <View className="flex-row gap-3 mt-2 w-full">
            <Button
              label="Call"
              variant="secondary"
              size="sm"
              icon={<Ionicons name="call-outline" size={16} color="#4F46E5" />}
              onPress={handleCall}
              disabled={!contact.phone}
              className="flex-1"
            />
            <Button
              label="Email"
              variant="secondary"
              size="sm"
              icon={<Ionicons name="mail-outline" size={16} color="#4F46E5" />}
              onPress={handleEmail}
              disabled={!contact.email}
              className="flex-1"
            />
          </View>
        </Card>

        {/* Contact Info Card */}
        <Card className="p-0 border border-border/70">
          {fields.map((f) => (
            <View
              key={f.label}
              className="px-4 py-3.5 border-b border-border/40 dark:border-border/40 last:border-b-0 gap-0.5"
            >
              <Text className="text-faint dark:text-faint text-xs font-bold uppercase">{f.label}</Text>
              <Text className="text-ink dark:text-ink font-semibold text-sm">{f.value}</Text>
            </View>
          ))}
        </Card>

        {/* Action Buttons */}
        <View className="gap-3 mt-2">
          <Button
            label="Edit Contact Details"
            variant="secondary"
            onPress={() => router.push(routes.editContact(contact.id))}
          />
          <View className="flex-row gap-3">
            <Button
              label={contact.archived ? 'Restore' : 'Archive'}
              variant="secondary"
              onPress={handleToggleArchive}
              className="flex-1"
            />
            <Button
              label="Delete"
              variant="danger"
              onPress={handleDelete}
              className="flex-1"
            />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
