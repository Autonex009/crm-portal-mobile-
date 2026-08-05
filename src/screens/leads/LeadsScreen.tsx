import React, { useMemo, useState } from 'react';
import { Linking, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Chip, EmptyState, SearchBar, StatusBadge } from '@/components/ui';
import { SwipeableRow } from '@/components/ui/SwipeableRow';
import { useToast } from '@/components/ui/Toast';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';
import { useUIStore, type LeadFilter } from '@/store/useUIStore';
import type { Lead } from '@/types/models';
import { leadStatusColors } from '@/utils/statusColors';

const FILTERS: LeadFilter[] = ['All', 'New', 'Contacted', 'Qualified', 'Lost'];

export default function LeadsScreen() {
  const router = useRouter();
  const leads = useCRMStore((s) => s.leads);
  const deleteLead = useCRMStore((s) => s.deleteLead);
  const { showToast } = useToast();

  const { leadFilter, setLeadFilter } = useUIStore();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return leads.filter((lead: Lead) => {
      const matchesFilter = leadFilter === 'All' || lead.status === leadFilter;
      const matchesQuery =
        !q ||
        [lead.name, lead.company, lead.title, lead.interest].some((v) =>
          v?.toLowerCase().includes(q)
        );
      return matchesFilter && matchesQuery;
    });
  }, [leads, leadFilter, search]);

  const handleDeleteLead = (id: string, name: string) => {
    deleteLead(id);
    showToast(`Deleted lead "${name}"`, 'info');
  };

  const handleCallLead = (contact: string) => {
    if (contact && contact.includes('@')) {
      Linking.openURL(`mailto:${contact}`);
    } else {
      Linking.openURL(`tel:+919876543210`);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas">
      <Stack.Screen
        options={{
          headerTitle: 'Leads',
          headerRight: () => (
            <View className="flex-row items-center gap-4 mr-2">
              <Pressable
                onPress={() => router.push(routes.import('Leads'))}
                className="p-1 rounded-full bg-surface2 dark:bg-surface2"
              >
                <Ionicons name="document-text-outline" size={20} color="#4F46E5" />
              </Pressable>
              <Pressable
                onPress={() => router.push(routes.addLead)}
                className="p-1 rounded-full bg-primary"
              >
                <Ionicons name="add" size={22} color="#FFFFFF" />
              </Pressable>
            </View>
          ),
        }}
      />

      <View className="px-4 pt-3 gap-3">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search leads by name, company..." />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pb-2"
        >
          {FILTERS.map((f) => (
            <Chip key={f} label={f} active={leadFilter === f} onPress={() => setLeadFilter(f)} />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerClassName="px-4 pt-1 pb-24 gap-2.5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4F46E5" />
        }
      >
        {filtered.map((lead) => (
          <SwipeableRow
            key={lead.id}
            onSwipeRight={() => handleCallLead(lead.contact)}
            onSwipeLeft={() => handleDeleteLead(lead.id, lead.name)}
          >
            <Card onPress={() => router.push(routes.leadDetail(lead.id))}>
              <View className="flex-row justify-between items-start gap-2.5">
                <View className="min-w-0 flex-1">
                  <Text className="text-ink dark:text-ink font-bold text-base">{lead.name}</Text>
                  <Text className="text-muted dark:text-muted text-xs font-medium">
                    {lead.company} · {lead.title}
                  </Text>
                </View>
                <StatusBadge label={lead.status} colors={leadStatusColors(lead.status)} dot />
              </View>
              <View className="flex-row justify-between items-center border-t border-dashed border-border/60 dark:border-border/60 pt-2.5 mt-2.5">
                <Text className="text-faint dark:text-faint text-xs">Next follow-up</Text>
                <Text className="text-ink dark:text-ink font-bold text-xs">{lead.followup}</Text>
              </View>
            </Card>
          </SwipeableRow>
        ))}
        {filtered.length === 0 ? <EmptyState message="No leads match your filters" /> : null}
      </ScrollView>
    </View>
  );
}
