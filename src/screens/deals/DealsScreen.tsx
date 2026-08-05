import React, { useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Chip, EmptyState, ProgressSteps, SearchBar } from '@/components/ui';
import { Button } from '@/components/ui/Button';
import { SwipeableRow } from '@/components/ui/SwipeableRow';
import { useToast } from '@/components/ui/Toast';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';
import { useUIStore, type DealStageFilter } from '@/store/useUIStore';
import type { DealStage } from '@/types/models';
import { dealStageColors } from '@/utils/statusColors';

const STAGE_TABS: DealStageFilter[] = [
  'All',
  'Discovery',
  'Prospect',
  'Proposal',
  'Negotiation',
  'Won',
  'Lost',
];
const PROGRESS: DealStage[] = ['Discovery', 'Prospect', 'Proposal', 'Negotiation', 'Won'];

export default function DealsScreen() {
  const router = useRouter();
  const deals = useCRMStore((s) => s.deals);
  const updateDealStage = useCRMStore((s) => s.updateDealStage);
  const deleteDeal = useCRMStore((s) => s.deleteDeal);
  const { showToast } = useToast();

  const { dealStageFilter, setDealStageFilter } = useUIStore();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return deals.filter((deal) => {
      const matchesStage = dealStageFilter === 'All' || deal.stage === dealStageFilter;
      const matchesQuery =
        !q || [deal.name, deal.company, deal.product].some((v) => v?.toLowerCase().includes(q));
      return matchesStage && matchesQuery;
    });
  }, [deals, dealStageFilter, search]);

  const count = (stage: DealStageFilter) =>
    stage === 'All' ? deals.length : deals.filter((d) => d.stage === stage).length;

  const handleAdvanceStage = (id: string, currentStage: DealStage, name: string) => {
    const currentIdx = PROGRESS.indexOf(currentStage);
    if (currentIdx >= 0 && currentIdx < PROGRESS.length - 1) {
      const nextStage = PROGRESS[currentIdx + 1];
      updateDealStage(id, nextStage);
      showToast(`Advanced "${name}" to ${nextStage}`, 'success');
    }
  };

  const handleDeleteDeal = (id: string, name: string) => {
    deleteDeal(id);
    showToast(`Deleted deal "${name}"`, 'info');
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas">
      <Stack.Screen
        options={{
          headerTitle: 'Deals Pipeline',
          headerRight: () => (
            <View className="flex-row items-center gap-3 mr-2">
              <Pressable
                onPress={() => setViewMode(viewMode === 'list' ? 'kanban' : 'list')}
                className="p-1.5 rounded-xl bg-surface2 dark:bg-surface2 flex-row items-center gap-1"
              >
                <Ionicons
                  name={viewMode === 'list' ? 'grid-outline' : 'list-outline'}
                  size={18}
                  color="#4F46E5"
                />
                <Text className="text-xs font-bold text-primary">
                  {viewMode === 'list' ? 'Board' : 'List'}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => router.push(routes.addDeal)}
                className="p-1.5 rounded-full bg-primary"
              >
                <Ionicons name="add" size={20} color="#FFFFFF" />
              </Pressable>
            </View>
          ),
        }}
      />

      <View className="px-4 pt-3 gap-2">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search deals by name, company..." />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pb-2"
        >
          {STAGE_TABS.map((tab) => (
            <Chip
              key={tab}
              label={tab}
              active={dealStageFilter === tab}
              count={count(tab)}
              onPress={() => setDealStageFilter(tab)}
            />
          ))}
        </ScrollView>
      </View>

      {viewMode === 'list' ? (
        <ScrollView
          contentContainerClassName="px-4 pt-1 pb-24 gap-3"
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4F46E5" />
          }
        >
          {filtered.map((deal) => {
            const currentIdx = PROGRESS.indexOf(deal.stage);
            const filledSegments = currentIdx >= 0 ? currentIdx + 1 : 0;
            const nextStage =
              currentIdx >= 0 && currentIdx < PROGRESS.length - 1 ? PROGRESS[currentIdx + 1] : null;

            return (
              <SwipeableRow
                key={deal.id}
                onSwipeLeft={() => handleDeleteDeal(deal.id, deal.name)}
                onSwipeRight={() =>
                  nextStage ? handleAdvanceStage(deal.id, deal.stage, deal.name) : undefined
                }
              >
                <Card>
                  <Pressable
                    onPress={() => router.push(routes.dealDetail(deal.id))}
                    className="gap-2.5"
                  >
                    <View className="flex-row justify-between items-start gap-2.5">
                      <View className="min-w-0 flex-1">
                        <Text className="text-ink dark:text-ink font-bold text-base">{deal.name}</Text>
                        <Text className="text-muted dark:text-muted text-xs font-semibold">
                          {deal.company}
                        </Text>
                      </View>
                      <Text className="text-primary font-black text-sm">{deal.value}</Text>
                    </View>
                    <View className="flex-row justify-between items-center border-t border-dashed border-border/60 dark:border-border/60 pt-2 mt-1">
                      <Text className="text-faint dark:text-faint text-xs font-medium">
                        Win Prob: {deal.prob}
                      </Text>
                      <Text className="text-ink dark:text-ink font-bold text-xs">
                        Target: {deal.close}
                      </Text>
                    </View>
                    <ProgressSteps count={PROGRESS.length} filled={filledSegments} />
                  </Pressable>

                  {nextStage ? (
                    <Button
                      label={`Advance to ${nextStage} →`}
                      variant="secondary"
                      size="sm"
                      onPress={() => handleAdvanceStage(deal.id, deal.stage, deal.name)}
                      className="mt-3"
                    />
                  ) : null}
                </Card>
              </SwipeableRow>
            );
          })}
          {filtered.length === 0 ? <EmptyState message="No deals match your search" /> : null}
        </ScrollView>
      ) : (
        /* Kanban Board Horizontal View */
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="px-4 gap-4 pb-24 pt-2"
        >
          {PROGRESS.map((stage) => {
            const stageDeals = deals.filter((d) => d.stage === stage);
            const stageColors = dealStageColors(stage);

            return (
              <View
                key={stage}
                className="w-72 bg-surface2/60 dark:bg-surface2/40 rounded-3xl p-3.5 gap-3 border border-border/50"
              >
                {/* Column Header */}
                <View className="flex-row items-center justify-between px-1 pb-1 border-b border-border/40">
                  <View className="flex-row items-center gap-2">
                    <View
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: stageColors.fg }}
                    />
                    <Text className="text-sm font-bold text-ink dark:text-ink">{stage}</Text>
                  </View>
                  <View className="px-2 py-0.5 rounded-full bg-surface dark:bg-surface border border-border/60">
                    <Text className="text-xs font-bold text-sub">{stageDeals.length}</Text>
                  </View>
                </View>

                {/* Column Card List */}
                <ScrollView className="gap-2 max-h-[500px]" showsVerticalScrollIndicator={false}>
                  {stageDeals.map((deal) => (
                    <Pressable
                      key={deal.id}
                      onPress={() => router.push(routes.dealDetail(deal.id))}
                    >
                      <Card className="p-3 mb-2 gap-2 border border-border/80">
                        <Text className="text-sm font-bold text-ink dark:text-ink">{deal.name}</Text>
                        <Text className="text-xs text-sub">{deal.company}</Text>
                        <View className="flex-row justify-between items-center pt-2 border-t border-dashed border-border/40">
                          <Text className="text-xs font-black text-primary">{deal.value}</Text>
                          <Text className="text-[10px] text-faint">{deal.close}</Text>
                        </View>
                      </Card>
                    </Pressable>
                  ))}
                  {stageDeals.length === 0 && (
                    <View className="p-4 items-center justify-center">
                      <Text className="text-xs font-medium text-faint">No deals in {stage}</Text>
                    </View>
                  )}
                </ScrollView>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}
