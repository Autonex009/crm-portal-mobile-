import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';
import type { ActivityType } from '@/types/models';

const TYPES: { key: ActivityType; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'note', label: 'Note', icon: 'create-outline' },
  { key: 'call', label: 'Call', icon: 'call-outline' },
  { key: 'email', label: 'Email', icon: 'mail-outline' },
  { key: 'meeting', label: 'Meeting', icon: 'people-outline' },
];

export default function LogActivityScreen() {
  const router = useRouter();
  const addActivity = useCRMStore((s) => s.addActivity);
  const { showToast } = useToast();

  const [type, setType] = useState<ActivityType>('note');
  const [note, setNote] = useState('');

  const handleSaveActivity = () => {
    if (!note.trim()) {
      showToast('Please enter an activity note', 'error');
      return;
    }

    addActivity({
      type,
      actor: 'Karan Paigude',
      action: `logged a ${type}`,
      text: note,
    });

    showToast(`Logged ${type} interaction!`, 'success');
    router.back();
  };

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas px-4 pt-4 gap-4">
      <View>
        <Text className="text-ink dark:text-ink text-xl font-black">Log Interaction</Text>
        <Text className="text-muted dark:text-muted text-xs mt-1 font-medium">
          Record notes, phone calls, emails, or meetings against this record.
        </Text>
      </View>

      {/* Type Pickers */}
      <View className="flex-row flex-wrap gap-2.5">
        {TYPES.map((t) => {
          const active = type === t.key;
          return (
            <Pressable
              key={t.key}
              onPress={() => setType(t.key)}
              className={`w-[48%] h-16 rounded-2xl border flex-row items-center px-4 gap-3 ${
                active
                  ? 'border-primary bg-primary/10 dark:bg-primary/20'
                  : 'border-border/80 bg-surface dark:bg-surface'
              }`}
            >
              <Ionicons name={t.icon} size={20} color={active ? '#4F46E5' : '#94A3B8'} />
              <Text className={`text-sm font-bold ${active ? 'text-primary' : 'text-sub'}`}>
                {t.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Note Textarea */}
      <View className="gap-1.5">
        <Text className="text-xs font-bold uppercase tracking-wider text-muted">
          Activity Notes & Details
        </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Type notes regarding the discussion, action items, or next steps..."
          placeholderTextColor="#94A3B8"
          multiline
          textAlignVertical="top"
          className="min-h-[120px] border border-border/80 dark:border-border/80 rounded-2xl bg-surface dark:bg-surface p-3.5 text-ink dark:text-ink text-sm font-medium"
        />
      </View>

      <Button
        label={`Save ${TYPES.find((t) => t.key === type)?.label}`}
        variant="primary"
        onPress={handleSaveActivity}
        className="mt-2"
      />
    </View>
  );
}
