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

export default function AddCompanyScreen() {
  const router = useRouter();
  const addCompany = useCRMStore((s) => s.addCompany);
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [industry, setIndustry] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    if (!name.trim()) {
      setErrors({ name: 'Company name is required' });
      return;
    }

    const initials = name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const created = addCompany({
      name,
      domain: domain || '—',
      industry: industry || 'Software & Tech',
      initials: initials || 'CO',
    });

    showToast(`Added company "${created.name}"!`, 'success');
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
              Add a new company account to track associated deals and contacts.
            </Text>

            <Input
              label="Company Name *"
              placeholder="e.g. Acme Industries"
              value={name}
              onChangeText={(val) => {
                setName(val);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              error={errors.name}
            />

            <Input
              label="Domain / Website"
              placeholder="e.g. acme.com"
              value={domain}
              onChangeText={setDomain}
            />

            <Input
              label="Industry / Sector"
              placeholder="e.g. Fintech, Healthcare, SaaS"
              value={industry}
              onChangeText={setIndustry}
            />
          </ScrollView>

          {/* Action Buttons */}
          <View className="flex-row gap-3 p-4 bg-surface dark:bg-surface border-t border-border/50">
            <Button label="Cancel" variant="secondary" onPress={() => router.back()} className="flex-1" />
            <Button label="Create Company" variant="primary" onPress={handleSave} className="flex-1" />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
