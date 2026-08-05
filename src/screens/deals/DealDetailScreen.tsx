import React, { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Screen, SectionHeader, StatusBadge } from '@/components/ui';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';
import type { DealStage } from '@/types/models';
import { dealStageColors } from '@/utils/statusColors';

const STAGES: DealStage[] = ['Discovery', 'Prospect', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export default function DealDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { showToast } = useToast();

  const deals = useCRMStore((s) => s.deals);
  const updateDealStage = useCRMStore((s) => s.updateDealStage);

  const deal = useMemo(() => deals.find((d) => d.id === id), [deals, id]);

  if (!deal) {
    return (
      <Screen>
        <View className="p-6 items-center justify-center min-h-[300px]">
          <Ionicons name="briefcase-outline" size={48} color="#94A3B8" />
          <Text className="text-lg font-bold text-ink dark:text-ink mt-3">Deal not found</Text>
          <Button label="Back to Deals" onPress={() => router.back()} className="mt-4" />
        </View>
      </Screen>
    );
  }

  const handleSelectStage = (s: DealStage) => {
    updateDealStage(deal.id, s);
    showToast(`Updated stage to ${s}`, 'success');
  };

  const fields = [
    { label: 'Company Name', value: deal.company },
    { label: 'Primary Contact', value: deal.contact },
    { label: 'Deal Value', value: deal.value },
    { label: 'Win Probability', value: deal.prob },
    { label: 'Product / Use Case', value: deal.product },
    { label: 'Expected Close', value: deal.close },
  ];

  return (
    <Screen>
      <ScrollView className="gap-4 pb-12" showsVerticalScrollIndicator={false}>
        {/* Deal Header Summary */}
        <Card className="gap-3.5 border border-border/70 p-5">
          <View className="flex-row justify-between items-start gap-2.5">
            <View className="min-w-0 flex-1">
              <Text className="text-faint dark:text-faint text-xs font-extrabold uppercase tracking-wider">
                Deal Details
              </Text>
              <Text className="text-ink dark:text-ink text-2xl font-black mt-0.5">{deal.name}</Text>
              <Text className="text-muted dark:text-muted text-sm font-semibold">{deal.company}</Text>
            </View>
            <StatusBadge label={deal.stage} colors={dealStageColors(deal.stage)} dot />
          </View>

          <View className="border-t border-border/60 dark:border-border/60 mt-3 pt-1">
            {fields.map((f) => (
              <View
                key={f.label}
                className="flex-row justify-between py-2.5 border-b border-border/40 dark:border-border/40 last:border-b-0"
              >
                <Text className="text-muted dark:text-muted text-xs font-medium">{f.label}</Text>
                <Text className="text-ink dark:text-ink font-bold text-xs">{f.value}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Interactive Move Stage Selector */}
        <View className="gap-2 mt-2">
          <SectionHeader title="Move Pipeline Stage" />
          {STAGES.map((s) => {
            const isCurrent = s === deal.stage;
            const colors = dealStageColors(s);
            return (
              <Pressable
                key={s}
                onPress={() => handleSelectStage(s)}
                className={`h-12 px-4 rounded-2xl border flex-row items-center justify-between ${
                  isCurrent ? '' : 'bg-surface dark:bg-surface border-border/70 dark:border-border/70'
                }`}
                style={isCurrent ? { backgroundColor: colors.bg, borderColor: colors.fg } : undefined}
              >
                <View className="flex-row items-center gap-2.5">
                  <View className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.fg }} />
                  <Text
                    className={`font-bold text-sm ${isCurrent ? '' : 'text-ink dark:text-ink'}`}
                    style={isCurrent ? { color: colors.fg } : undefined}
                  >
                    {s}
                  </Text>
                </View>
                {isCurrent && (
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="checkmark-circle" size={16} color={colors.fg} />
                    <Text className="text-xs font-extrabold uppercase" style={{ color: colors.fg }}>
                      Current
                    </Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </Screen>
  );
}
