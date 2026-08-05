import React, { useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Chip, EmptyState, SearchBar, StatusBadge } from '@/components/ui';
import { SwipeableRow } from '@/components/ui/SwipeableRow';
import { useScrollTabBar } from '@/hooks/useScrollTabBar';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';
import { useUIStore } from '@/store/useUIStore';
import type { BillingDocKind } from '@/types/models';
import { docStatusColors } from '@/utils/statusColors';

const TABS: { key: BillingDocKind; label: string }[] = [
  { key: 'quote', label: 'Quotes & Proposals' },
  { key: 'invoice', label: 'Invoices & Billing' },
];

export default function BillingScreen() {
  const router = useRouter();
  const billingDocs = useCRMStore((s) => s.billingDocs);
  const { billingTab, setBillingTab } = useUIStore();

  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const handleScroll = useScrollTabBar();

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return billingDocs.filter((d) => {
      const matchesTab = d.kind === billingTab;
      const matchesQuery =
        !q || [d.id, d.deal, d.company, d.status].some((v) => v?.toLowerCase().includes(q));
      return matchesTab && matchesQuery;
    });
  }, [billingDocs, billingTab, search]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas">
      <View className="px-4 pt-3 gap-2.5">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search quotes & invoices..." />
        <View className="flex-row gap-2">
          {TABS.map((t) => (
            <View key={t.key} className="flex-1">
              <Chip
                label={t.label}
                active={billingTab === t.key}
                onPress={() => setBillingTab(t.key)}
              />
            </View>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerClassName="px-4 pt-2.5 pb-24 gap-2.5"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4F46E5" />
        }
      >
        {filtered.map((doc) => (
          <SwipeableRow key={doc.id}>
            <Card onPress={() => router.push(routes.docDetail(doc.id))}>
              <View className="flex-row justify-between items-start gap-2.5">
                <View className="flex-1">
                  <Text className="text-faint dark:text-faint text-xs font-bold">{doc.id}</Text>
                  <Text className="text-ink dark:text-ink font-bold text-base mt-0.5">{doc.deal}</Text>
                </View>
                <StatusBadge label={doc.status} colors={docStatusColors(doc.status)} dot />
              </View>

              <View className="flex-row justify-between items-center border-t border-dashed border-border/60 dark:border-border/60 pt-2.5 mt-2.5">
                <Text className="text-muted dark:text-muted text-xs font-semibold">{doc.company}</Text>
                <Text className="text-primary font-black text-sm">{doc.amount}</Text>
              </View>
            </Card>
          </SwipeableRow>
        ))}
        {filtered.length === 0 ? <EmptyState message="No billing documents found" /> : null}
      </ScrollView>
    </View>
  );
}
