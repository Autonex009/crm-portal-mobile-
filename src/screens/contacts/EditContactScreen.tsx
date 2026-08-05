import React, { useEffect, useMemo, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';

export default function EditContactScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { showToast } = useToast();

  const contacts = useCRMStore((s) => s.contacts);
  const updateContact = useCRMStore((s) => s.updateContact);

  const contact = useMemo(() => contacts.find((c) => c.id === id), [contacts, id]);

  const [name, setName] = useState(contact?.name || '');
  const [company, setCompany] = useState(contact?.company || '');
  const [title, setTitle] = useState(contact?.title || '');
  const [email, setEmail] = useState(contact?.email || '');
  const [phone, setPhone] = useState(contact?.phone || '');

  useEffect(() => {
    if (contact) {
      setName(contact.name);
      setCompany(contact.company);
      setTitle(contact.title);
      setEmail(contact.email);
      setPhone(contact.phone || '');
    }
  }, [contact]);

  if (!contact) {
    return (
      <View className="flex-1 bg-canvas items-center justify-center p-6">
        <Text className="text-ink text-base font-bold">Contact not found</Text>
        <Button label="Back" onPress={() => router.back()} className="mt-4" />
      </View>
    );
  }

  const handleSave = () => {
    const initials = name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    updateContact(contact.id, {
      name,
      company,
      title,
      email,
      phone,
      initials: initials || contact.initials,
    });

    showToast(`Updated contact "${name}"`, 'success');
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-canvas dark:bg-canvas"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <ScrollView contentContainerClassName="px-4 pt-4 pb-6 gap-3" showsVerticalScrollIndicator={false}>
            <Text className="text-muted dark:text-muted text-xs font-semibold mb-1">
              Update contact information below.
            </Text>

            <Input label="Full Name" value={name} onChangeText={setName} />
            <Input label="Company Name" value={company} onChangeText={setCompany} />
            <Input label="Job Title" value={title} onChangeText={setTitle} />
            <Input label="Email Address" value={email} keyboardType="email-address" onChangeText={setEmail} />
            <Input label="Phone Number" value={phone} keyboardType="phone-pad" onChangeText={setPhone} />
          </ScrollView>

          {/* Action Buttons */}
          <View className="flex-row gap-3 p-4 bg-surface dark:bg-surface border-t border-border/50">
            <Button label="Cancel" variant="secondary" onPress={() => router.back()} className="flex-1" />
            <Button label="Save Changes" variant="primary" onPress={handleSave} className="flex-1" />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
