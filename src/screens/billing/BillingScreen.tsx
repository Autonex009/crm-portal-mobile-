import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Card, Chip, EmptyState, SearchBar, StatusBadge } from '@/components/ui';
import { useBillingDocs } from '@/hooks/useBillingDocs';
import { useScrollTabBar } from '@/hooks/useScrollTabBar';
import { routes } from '@/navigation/routes';
import { useUIStore } from '@/store/useUIStore';
import type { BillingDocKind } from '@/types/models';
import { docStatusColors } from '@/utils/statusColors';

const TABS: { key: BillingDocKind; label: string }[] = [
  { key: 'quote', label: 'Quotes' },
  { key: 'invoice', label: 'Invoices' },
];

export default function BillingScreen() {
  const router = useRouter();
  const { data: docs = [] } = useBillingDocs();
  const { billingTab, setBillingTab } = useUIStore();
  const [search, setSearch] = useState('');
  const handleScroll = useScrollTabBar();

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return docs.filter((d) => {
      const matchesTab = d.kind === billingTab;
      const matchesQuery = !q || [d.id, d.deal, d.company, d.status].some((v) => v?.toLowerCase().includes(q));
      return matchesTab && matchesQuery;
    });
  }, [docs, billingTab, search]);

  return (
    <View className="flex-1 bg-canvas">
      <View className="px-4 pt-3 gap-2.5">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search documents" />
        <View className="flex-row gap-2">
          {TABS.map((t) => (
            <View key={t.key} className="flex-1">
              <Chip label={t.label} active={billingTab === t.key} onPress={() => setBillingTab(t.key)} />
            </View>
          ))}
        </View>
      </View>

      <ScrollView 
        contentContainerClassName="px-4 pt-2.5 pb-24 gap-2.5"
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {filtered.map((doc) => (
          <Card key={doc.id} onPress={() => router.push(routes.docDetail(doc.id))}>
            <View className="flex-row justify-between items-start gap-2.5">
              <View>
                <Text className="text-muted text-xs font-extrabold">{doc.id}</Text>
                <Text className="text-ink font-bold text-base">{doc.deal}</Text>
              </View>
              <StatusBadge label={doc.status} colors={docStatusColors(doc.status)} dot />
            </View>
            <View className="flex-row justify-between items-center border-t border-dashed border-divider pt-2.5 mt-2.5">
              <Text className="text-faint text-xs">{doc.company}</Text>
              <Text className="text-ink font-extrabold">{doc.amount}</Text>
            </View>
          </Card>
        ))}
        {filtered.length === 0 ? <EmptyState message="No documents found" /> : null}
      </ScrollView>
    </View>
  );
}
