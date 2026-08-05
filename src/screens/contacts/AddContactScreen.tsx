import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';

export default function AddContactScreen() {
  const router = useRouter();
  const addContact = useCRMStore((s) => s.addContact);
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    if (!name.trim()) {
      setErrors({ name: 'Contact name is required' });
      return;
    }
    if (!email.trim()) {
      setErrors({ email: 'Email address is required' });
      return;
    }

    const initials = name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const created = addContact({
      name,
      company: company || 'Independent Account',
      title: title || 'Contact',
      email,
      phone: phone || '+91 98765 43210',
      initials: initials || 'CN',
    });

    showToast(`Added contact "${created.name}"!`, 'success');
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
              Create a new contact record in your CRM directory.
            </Text>

            <Input
              label="Full Name *"
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChangeText={(txt) => {
                setName(txt);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              error={errors.name}
            />

            <Input
              label="Company Name"
              placeholder="e.g. Acme Corp"
              value={company}
              onChangeText={setCompany}
            />

            <Input
              label="Job Title"
              placeholder="e.g. Chief Technology Officer"
              value={title}
              onChangeText={setTitle}
            />

            <Input
              label="Email Address *"
              placeholder="e.g. rahul@acme.com"
              value={email}
              keyboardType="email-address"
              onChangeText={(txt) => {
                setEmail(txt);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              error={errors.email}
            />

            <Input
              label="Phone Number"
              placeholder="e.g. +91 98765 43210"
              value={phone}
              keyboardType="phone-pad"
              onChangeText={setPhone}
            />
          </ScrollView>

          {/* Action Buttons */}
          <View className="flex-row gap-3 p-4 bg-surface dark:bg-surface border-t border-border/50">
            <Button label="Cancel" variant="secondary" onPress={() => router.back()} className="flex-1" />
            <Button label="Save Contact" variant="primary" onPress={handleSave} className="flex-1" />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
