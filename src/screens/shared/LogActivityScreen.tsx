import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import type { ActivityType } from '@/types/models';

const TYPES: { key: ActivityType; label: string }[] = [
  { key: 'note', label: 'Note' },
  { key: 'call', label: 'Call' },
  { key: 'email', label: 'Email' },
  { key: 'meeting', label: 'Meeting' },
];

export default function LogActivityScreen() {
  const router = useRouter();
  const [type, setType] = useState<ActivityType>('note');
  const [note, setNote] = useState('');

  return (
    <View className="flex-1 bg-canvas px-4 pt-4 gap-4">
      <View>
        <Text className="text-ink text-lg font-extrabold">Log Activity</Text>
        <Text className="text-muted text-xs mt-1">Record an interaction on this record.</Text>
      </View>

      <View className="flex-row flex-wrap gap-2.5">
        {TYPES.map((t) => {
          const active = type === t.key;
          return (
            <Pressable
              key={t.key}
              onPress={() => setType(t.key)}
              className={`w-[48%] h-16 rounded-2xl border items-center justify-center gap-1 ${
                active ? 'border-primary bg-primary/5' : 'border-border bg-surface'
              }`}>
              <Text className={`font-extrabold ${active ? 'text-primary' : 'text-sub'}`}>{t.label[0]}</Text>
              <Text className={`text-sm font-bold ${active ? 'text-primary' : 'text-sub'}`}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Add a note…"
        placeholderTextColor="#94A3B8"
        multiline
        className="min-h-20 border border-border rounded-2xl bg-surface px-3.5 py-3 text-ink"
      />

      <Pressable onPress={() => router.back()} className="h-13 rounded-2xl bg-accent items-center justify-center" style={{ height: 52 }}>
        <Text className="text-white font-bold">Save {TYPES.find((t) => t.key === type)?.label}</Text>
      </Pressable>
    </View>
  );
}
