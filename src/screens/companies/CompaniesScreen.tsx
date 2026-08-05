import React, { useMemo, useState } from 'react';
import { Linking, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, EmptyState, SearchBar } from '@/components/ui';
import { SwipeableRow } from '@/components/ui/SwipeableRow';
import { useToast } from '@/components/ui/Toast';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';

export default function CompaniesScreen() {
  const router = useRouter();
  const companies = useCRMStore((s) => s.companies);
  const deleteCompany = useCRMStore((s) => s.deleteCompany);
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return companies.filter(
      (c) => !q || [c.name, c.industry, c.domain].some((v) => v?.toLowerCase().includes(q))
    );
  }, [companies, search]);

  const handleDelete = (id: string, name: string) => {
    deleteCompany(id);
    showToast(`Removed company "${name}"`, 'info');
  };

  const handleOpenDomain = (domain: string) => {
    if (domain && domain !== '—') {
      const url = domain.startsWith('http') ? domain : `https://${domain}`;
      Linking.openURL(url).catch(() => showToast('Invalid URL', 'error'));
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
          headerTitle: 'Companies',
          headerRight: () => (
            <Pressable
              onPress={() => router.push(routes.addCompany)}
              className="p-1.5 rounded-full bg-primary mr-2"
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </Pressable>
          ),
        }}
      />

      <View className="px-4 pt-3">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search companies by name, domain..." />
      </View>

      <ScrollView
        contentContainerClassName="px-4 pt-2.5 pb-24 gap-2.5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4F46E5" />
        }
      >
        {filtered.map((co) => (
          <SwipeableRow
            key={co.id}
            onSwipeRight={() => handleOpenDomain(co.domain)}
            onSwipeLeft={() => handleDelete(co.id, co.name)}
          >
            <Card
              onPress={() => router.push(routes.companyDetail(co.id))}
              className="flex-row gap-3 items-center"
            >
              <View className="w-11 h-11 rounded-2xl bg-primary/10 dark:bg-primary/20 border border-primary/20 items-center justify-center">
                <Text className="text-primary font-black text-sm">{co.initials}</Text>
              </View>
              <View className="min-w-0 flex-1">
                <Text className="text-ink dark:text-ink font-bold text-base">{co.name}</Text>
                <Text className="text-muted dark:text-muted text-xs font-semibold">
                  {co.industry} · {co.domain}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </Card>
          </SwipeableRow>
        ))}
        {filtered.length === 0 ? <EmptyState message="No companies found" /> : null}
      </ScrollView>
    </View>
  );
}
