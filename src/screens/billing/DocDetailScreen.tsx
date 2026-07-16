import { useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Card, Screen, StatusBadge } from '@/components/ui';
import { useBillingDoc } from '@/hooks/useBillingDocs';
import { docStatusColors } from '@/utils/statusColors';

export default function DocDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: doc } = useBillingDoc(id);

  if (!doc) {
    return (
      <Screen>
        <Text className="text-muted">Document not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Card className="gap-3.5">
        <View className="flex-row justify-between items-center">
          <Text className="text-muted text-xs font-extrabold">{doc.id}</Text>
          <StatusBadge label={doc.status} colors={docStatusColors(doc.status)} dot />
        </View>
        <Text className="text-ink text-2xl font-extrabold">{doc.amount}</Text>
        <View className="border-t border-divider pt-3">
          <View className="flex-row justify-between py-2">
            <Text className="text-muted text-sm">Linked Deal</Text>
            <Text className="text-ink font-semibold text-sm">{doc.deal}</Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-muted text-sm">Company</Text>
            <Text className="text-ink font-semibold text-sm">{doc.company}</Text>
          </View>
        </View>
      </Card>

      <View className="border border-dashed border-border rounded-2xl h-36 items-center justify-center bg-chip">
        <Text className="text-faint text-xs font-mono">generated PDF preview</Text>
      </View>

      <View className="flex-row gap-2.5">
        <Pressable className="flex-1 h-12 rounded-2xl border border-border bg-surface items-center justify-center">
          <Text className="text-ink font-bold">View PDF</Text>
        </Pressable>
        <Pressable className="flex-1 h-12 rounded-2xl bg-accent items-center justify-center">
          <Text className="text-white font-bold">Share</Text>
        </Pressable>
      </View>
    </Screen>
  );
}
