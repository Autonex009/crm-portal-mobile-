import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Card, EmptyState, SearchBar } from '@/components/ui';
import { useCompanies } from '@/hooks/useCompanies';
import { routes } from '@/navigation/routes';

export default function CompaniesScreen() {
  const router = useRouter();
  const { data: companies = [] } = useCompanies();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return companies.filter((c) => !q || [c.name, c.industry, c.domain].some((v) => v?.toLowerCase().includes(q)));
  }, [companies, search]);

  return (
    <View className="flex-1 bg-canvas">
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => router.push(routes.addCompany)} className="mr-4">
              <Text className="text-2xl text-ink">+</Text>
            </Pressable>
          ),
        }}
      />
      <View className="px-4 pt-3">
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search companies" />
      </View>

      <ScrollView contentContainerClassName="px-4 pt-2.5 pb-24 gap-2.5">
        {filtered.map((co) => (
          <Card key={co.id} className="flex-row gap-3 items-center">
            <View className="w-11 h-11 rounded-2xl bg-chip items-center justify-center">
              <Text className="text-sub font-extrabold">{co.initials}</Text>
            </View>
            <View className="min-w-0 flex-1">
              <Text className="text-ink font-bold text-base">{co.name}</Text>
              <Text className="text-muted text-xs">{co.industry} · {co.domain}</Text>
            </View>
          </Card>
        ))}
        {filtered.length === 0 ? <EmptyState message="No companies found" /> : null}
      </ScrollView>
    </View>
  );
}
