import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import { Card, Screen, StatusBadge } from '@/components/ui';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';
import { docStatusColors } from '@/utils/statusColors';

export default function DocDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { showToast } = useToast();

  const billingDocs = useCRMStore((s) => s.billingDocs);
  const doc = useMemo(() => billingDocs.find((d) => d.id === id), [billingDocs, id]);

  if (!doc) {
    return (
      <Screen>
        <View className="p-6 items-center justify-center min-h-[300px]">
          <Ionicons name="document-text-outline" size={48} color="#94A3B8" />
          <Text className="text-lg font-bold text-ink dark:text-ink mt-3">Document not found</Text>
          <Button label="Back to Billing" onPress={() => router.back()} className="mt-4" />
        </View>
      </Screen>
    );
  }

  const handleShare = async () => {
    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      showToast(`Preparing ${doc.id} for export...`, 'info');
    } else {
      showToast(`Sharing document ${doc.id}...`, 'success');
    }
  };

  const handleViewPDF = () => {
    showToast(`Opening digital invoice ${doc.id}...`, 'info');
  };

  return (
    <Screen>
      <ScrollView className="gap-4 pb-12" showsVerticalScrollIndicator={false}>
        {/* Document Header */}
        <Card className="gap-3.5 border border-border/70 p-5">
          <View className="flex-row justify-between items-center">
            <Text className="text-muted dark:text-muted text-xs font-black">{doc.id}</Text>
            <StatusBadge label={doc.status} colors={docStatusColors(doc.status)} dot />
          </View>
          <Text className="text-ink dark:text-ink text-3xl font-black">{doc.amount}</Text>

          <View className="border-t border-border/60 dark:border-border/60 pt-3 gap-2">
            <View className="flex-row justify-between py-1 border-b border-border/40">
              <Text className="text-muted dark:text-muted text-xs font-medium">Linked Deal</Text>
              <Text className="text-ink dark:text-ink font-bold text-xs">{doc.deal}</Text>
            </View>
            <View className="flex-row justify-between py-1">
              <Text className="text-muted dark:text-muted text-xs font-medium">Customer Company</Text>
              <Text className="text-ink dark:text-ink font-bold text-xs">{doc.company}</Text>
            </View>
          </View>
        </Card>

        {/* PDF Wireframe Render Mock */}
        <View className="border border-dashed border-border/80 dark:border-border/80 rounded-3xl h-44 items-center justify-center bg-surface2/60 dark:bg-surface2/40 gap-2">
          <Ionicons name="document-attach-outline" size={32} color="#4F46E5" />
          <Text className="text-sub font-mono text-xs font-bold">{doc.id}.pdf</Text>
          <Text className="text-faint text-[10px]">Tax Invoice · Verified Digital Signature</Text>
        </View>

        {/* PDF Actions */}
        <View className="flex-row gap-3 mt-2">
          <Button
            label="View Document"
            variant="secondary"
            icon={<Ionicons name="eye-outline" size={18} color="#4F46E5" />}
            onPress={handleViewPDF}
            className="flex-1"
          />
          <Button
            label="Share / Export"
            variant="primary"
            icon={<Ionicons name="share-outline" size={18} color="#FFFFFF" />}
            onPress={handleShare}
            className="flex-1"
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
