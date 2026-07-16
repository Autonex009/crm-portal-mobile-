import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Card, Chip, EmptyState, SearchBar, StatusBadge } from '@/components/ui';
import { useLeads } from '@/hooks/useLeads';
import { routes } from '@/navigation/routes';
import { useUIStore, type LeadFilter } from '@/store/useUIStore';
import type { Lead } from '@/types/models';
import { leadStatusColors } from '@/utils/statusColors';

const FILTERS: LeadFilter[] = ['All', 'New', 'Contacted', 'Qualified', 'Lost'];

export default function LeadsScreen() {
  const router = useRouter();
  const { data: leads = [] } = useLeads();
  const { leadFilter, setLeadFilter } = useUIStore();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return leads.filter((lead: Lead) => {
      const matchesFilter = leadFilter === 'All' || lead.status === leadFilter;
      const matchesQuery =
        !q || [lead.name, lead.company, lead.title, lead.interest].some((v) => v?.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [leads, leadFilter, search]);

  return (
    <View className="flex-1 bg-canvas">
      <Stack.Screen
        options={{
          headerRight: () => (
            <View className="flex-row gap-3 mr-4">
              <Pressable onPress={() => router.push(routes.import('Leads'))}>
                <Text className="text-lg text-ink">⤓</Text>
              </Pressable>
              <Pressable onPress={() => router.push(routes.addLead)}>
                <Text className="text-2xl text-ink">+</Text>
              </Pressable>
            </View>
          ),
        }}
      />
      <View className="px-4 pt-3 gap-3">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search leads" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 pb-1">
          {FILTERS.map((f) => (
            <Chip key={f} label={f} active={leadFilter === f} onPress={() => setLeadFilter(f)} />
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerClassName="px-4 pt-1 pb-24 gap-2.5">
        {filtered.map((lead) => (
          <Card key={lead.id} onPress={() => router.push(routes.leadDetail(lead.id))}>
            <View className="flex-row justify-between items-start gap-2.5">
              <View className="min-w-0 flex-1">
                <Text className="text-ink font-bold text-base">{lead.name}</Text>
                <Text className="text-muted text-xs">{lead.company} · {lead.title}</Text>
              </View>
              <StatusBadge label={lead.status} colors={leadStatusColors(lead.status)} dot />
            </View>
            <View className="flex-row justify-between items-center border-t border-dashed border-divider pt-2.5 mt-2.5">
              <Text className="text-faint text-xs">Next follow-up</Text>
              <Text className="text-ink-2 font-bold text-sm">{lead.followup}</Text>
            </View>
          </Card>
        ))}
        {filtered.length === 0 ? <EmptyState message="No leads match your filters" /> : null}
      </ScrollView>
    </View>
  );
}
