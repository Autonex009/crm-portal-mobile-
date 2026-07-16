import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Card, Screen, SectionHeader, StatusBadge } from '@/components/ui';
import { useDeal } from '@/hooks/useDeals';
import type { DealStage } from '@/types/models';
import { dealStageColors } from '@/utils/statusColors';

const STAGES: DealStage[] = ['Discovery', 'Prospect', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export default function DealDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: deal } = useDeal(id);
  const [stage, setStage] = useState<DealStage | undefined>(deal?.stage);

  if (!deal) {
    return (
      <Screen>
        <Text className="text-muted">Deal not found.</Text>
      </Screen>
    );
  }

  const activeStage = stage ?? deal.stage;
  const fields = [
    { label: 'Company', value: deal.company },
    { label: 'Primary Contact', value: deal.contact },
    { label: 'Deal Value', value: deal.value },
    { label: 'Probability', value: deal.prob },
    { label: 'Product / Use Case', value: deal.product },
    { label: 'Expected Close', value: deal.close },
  ];

  return (
    <Screen>
      <Card className="gap-3.5">
        <View className="flex-row justify-between items-start gap-2.5">
          <View className="min-w-0 flex-1">
            <Text className="text-faint text-xs font-extrabold uppercase">Deal</Text>
            <Text className="text-ink text-2xl font-extrabold">{deal.name}</Text>
            <Text className="text-muted text-sm">{deal.company}</Text>
          </View>
          <StatusBadge label={activeStage} colors={dealStageColors(activeStage)} dot />
        </View>
        <View className="border-t border-divider">
          {fields.map((f) => (
            <View key={f.label} className="flex-row justify-between py-2.5 border-b border-divider">
              <Text className="text-muted text-sm">{f.label}</Text>
              <Text className="text-ink font-semibold text-sm">{f.value}</Text>
            </View>
          ))}
        </View>
      </Card>

      <View className="gap-2">
        <SectionHeader title="Move Stage" />
        {STAGES.map((s) => {
          const isCurrent = s === activeStage;
          const colors = dealStageColors(s);
          return (
            <Pressable
              key={s}
              onPress={() => setStage(s)}
              className={`h-12 px-4 rounded-2xl border flex-row items-center justify-between ${
                isCurrent ? '' : 'bg-surface border-border'
              }`}
              style={isCurrent ? { backgroundColor: colors.bg, borderColor: colors.fg } : undefined}>
              <View className="flex-row items-center gap-2.5">
                <View className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.fg }} />
                {isCurrent ? (
                  <Text className="font-bold" style={{ color: colors.fg }}>{s}</Text>
                ) : (
                  <Text className="font-bold text-ink-2">{s}</Text>
                )}
              </View>
              {isCurrent ? <Text className="text-xs font-extrabold uppercase" style={{ color: colors.fg }}>Current</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
