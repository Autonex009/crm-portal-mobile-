import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Card, Chip, EmptyState, ProgressSteps, SearchBar } from '@/components/ui';
import { useDeals } from '@/hooks/useDeals';
import { routes } from '@/navigation/routes';
import { useUIStore, type DealStageFilter } from '@/store/useUIStore';
import type { DealStage } from '@/types/models';

const STAGE_TABS: DealStageFilter[] = ['All', 'Discovery', 'Prospect', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const PROGRESS: DealStage[] = ['Discovery', 'Prospect', 'Proposal', 'Negotiation', 'Won'];

export default function DealsScreen() {
  const router = useRouter();
  const { data: deals = [] } = useDeals();
  const { dealStageFilter, setDealStageFilter } = useUIStore();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return deals.filter((deal) => {
      const matchesStage = dealStageFilter === 'All' || deal.stage === dealStageFilter;
      const matchesQuery = !q || [deal.name, deal.company, deal.product].some((v) => v?.toLowerCase().includes(q));
      return matchesStage && matchesQuery;
    });
  }, [deals, dealStageFilter, search]);

  const count = (stage: DealStageFilter) =>
    stage === 'All' ? deals.length : deals.filter((d) => d.stage === stage).length;

  return (
    <View className="flex-1 bg-canvas">
      <Stack.Screen
        options={{
          headerRight: () => (
            <View className="flex-row gap-3 mr-4">
              <Pressable onPress={() => router.push(routes.import('Deals'))}>
                <Text className="text-lg text-ink">⤓</Text>
              </Pressable>
              <Pressable onPress={() => router.push(routes.addDeal)}>
                <Text className="text-2xl text-ink">+</Text>
              </Pressable>
            </View>
          ),
        }}
      />
      <View className="px-4 pt-3 gap-2">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search deals" />
        <Text className="text-muted text-xs">Pipeline · ₹1,53,50,000 across 2 active deals</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 pb-1">
          {STAGE_TABS.map((tab) => (
            <Chip key={tab} label={tab} active={dealStageFilter === tab} count={count(tab)} onPress={() => setDealStageFilter(tab)} />
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerClassName="px-4 pt-1 pb-24 gap-2.5">
        {filtered.map((deal) => {
          const currentIdx = PROGRESS.indexOf(deal.stage);
          const filledSegments = currentIdx >= 0 ? currentIdx + 1 : 0;
          const nextStage = currentIdx >= 0 && currentIdx < PROGRESS.length - 1 ? PROGRESS[currentIdx + 1] : null;
          return (
            <Card key={deal.id}>
              <Pressable onPress={() => router.push(routes.dealDetail(deal.id))} className="gap-2.5">
                <View className="flex-row justify-between items-start gap-2.5">
                  <View className="min-w-0 flex-1">
                    <Text className="text-ink font-bold text-base">{deal.name}</Text>
                    <Text className="text-muted text-xs">{deal.company}</Text>
                  </View>
                  <Text className="text-ink font-extrabold">{deal.value}</Text>
                </View>
                <View className="flex-row justify-between items-center border-t border-dashed border-divider pt-2.5">
                  <Text className="text-faint text-xs">Prob {deal.prob}</Text>
                  <Text className="text-ink-2 font-semibold text-xs">Close {deal.close}</Text>
                </View>
                <ProgressSteps count={PROGRESS.length} filled={filledSegments} />
              </Pressable>
              {nextStage ? (
                <Pressable className="h-10 rounded-xl border border-border bg-chip items-center justify-center mt-2.5">
                  <Text className="text-ink font-bold text-sm">Advance to {nextStage} →</Text>
                </Pressable>
              ) : null}
            </Card>
          );
        })}
        {filtered.length === 0 ? <EmptyState message="No deals in this stage" /> : null}
      </ScrollView>
    </View>
  );
}
