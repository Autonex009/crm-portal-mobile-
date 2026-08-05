import React, { useMemo } from 'react';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useCRMStore } from '@/store/useCRMStore';
import { useToast } from '@/components/ui/Toast';
import { dealStageColors } from '@/utils/statusColors';

export default function CompanyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { showToast } = useToast();

  const companies = useCRMStore((s) => s.companies);
  const allContacts = useCRMStore((s) => s.contacts);
  const allDeals = useCRMStore((s) => s.deals);
  const activities = useCRMStore((s) => s.activities);

  const company = useMemo(() => companies.find((c) => c.id === id), [companies, id]);
  const contacts = useMemo(
    () =>
      allContacts.filter(
        (c) => c.company.toLowerCase() === company?.name.toLowerCase()
      ),
    [allContacts, company?.name]
  );
  const deals = useMemo(
    () =>
      allDeals.filter(
        (d) => d.company.toLowerCase() === company?.name.toLowerCase()
      ),
    [allDeals, company?.name]
  );

  if (!company) {
    return (
      <Screen>
        <View className="p-6 items-center justify-center min-h-[300px]">
          <Ionicons name="business" size={48} color="#94A3B8" />
          <Text className="text-lg font-bold text-ink dark:text-ink mt-3">Company Not Found</Text>
          <Button label="Back to Companies" onPress={() => router.back()} className="mt-4" />
        </View>
      </Screen>
    );
  }

  const handleOpenDomain = () => {
    if (company.domain && company.domain !== '—') {
      const url = company.domain.startsWith('http')
        ? company.domain
        : `https://${company.domain}`;
      Linking.openURL(url).catch(() => {
        showToast('Invalid website URL', 'error');
      });
    }
  };

  return (
    <Screen>
      <ScrollView className="flex-1 p-4 gap-4" showsVerticalScrollIndicator={false}>
        {/* Header Hero Card */}
        <Card className="items-center p-6 gap-3 border border-border/80">
          <View className="w-16 h-16 rounded-3xl bg-primary/10 dark:bg-primary/20 items-center justify-center border border-primary/20">
            <Text className="text-primary font-black text-2xl">{company.initials}</Text>
          </View>
          <Text className="text-2xl font-black text-ink dark:text-ink">{company.name}</Text>
          <View className="flex-row items-center gap-2">
            <View className="px-3 py-1 rounded-full bg-surface2 dark:bg-surface2">
              <Text className="text-xs font-semibold text-sub dark:text-sub">
                {company.industry || 'General Industry'}
              </Text>
            </View>
          </View>

          {/* Quick Action Buttons */}
          <View className="flex-row gap-3 mt-2 w-full">
            <Button
              label="Visit Website"
              variant="secondary"
              size="sm"
              icon={<Ionicons name="globe-outline" size={16} color="#4F46E5" />}
              onPress={handleOpenDomain}
              disabled={!company.domain || company.domain === '—'}
              className="flex-1"
            />
            <Button
              label="+ Add Contact"
              variant="primary"
              size="sm"
              onPress={() => router.push('/(modals)/add-contact' as any)}
              className="flex-1"
            />
          </View>
        </Card>

        {/* Company Overview Section */}
        <View className="gap-2">
          <Text className="text-xs font-bold uppercase tracking-wider text-muted dark:text-muted ml-1">
            Overview
          </Text>
          <Card className="gap-3 p-4">
            <View className="flex-row justify-between items-center py-1 border-b border-border/40">
              <Text className="text-xs font-medium text-sub">Domain</Text>
              <Text className="text-xs font-bold text-ink dark:text-ink">{company.domain}</Text>
            </View>
            <View className="flex-row justify-between items-center py-1 border-b border-border/40">
              <Text className="text-xs font-medium text-sub">Industry</Text>
              <Text className="text-xs font-bold text-ink dark:text-ink">{company.industry}</Text>
            </View>
            <View className="flex-row justify-between items-center py-1">
              <Text className="text-xs font-medium text-sub">Linked Contacts</Text>
              <Text className="text-xs font-bold text-primary">{contacts.length}</Text>
            </View>
          </Card>
        </View>

        {/* Associated Contacts */}
        <View className="gap-2">
          <View className="flex-row items-center justify-between ml-1">
            <Text className="text-xs font-bold uppercase tracking-wider text-muted dark:text-muted">
              Associated Contacts ({contacts.length})
            </Text>
          </View>
          {contacts.length === 0 ? (
            <Card className="p-4 items-center">
              <Text className="text-xs text-sub">No contacts linked to this company yet.</Text>
            </Card>
          ) : (
            contacts.map((contact) => (
              <Pressable
                key={contact.id}
                onPress={() => router.push(`/contacts/${contact.id}` as any)}
              >
                <Card className="flex-row items-center justify-between p-3.5 mb-2">
                  <View className="flex-row items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                      <Text className="text-primary font-bold text-xs">{contact.initials}</Text>
                    </View>
                    <View>
                      <Text className="text-sm font-bold text-ink dark:text-ink">{contact.name}</Text>
                      <Text className="text-xs text-sub">{contact.title}</Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
                </Card>
              </Pressable>
            ))
          )}
        </View>

        {/* Active Deals */}
        <View className="gap-2">
          <Text className="text-xs font-bold uppercase tracking-wider text-muted dark:text-muted ml-1">
            Deals Pipeline ({deals.length})
          </Text>
          {deals.length === 0 ? (
            <Card className="p-4 items-center">
              <Text className="text-xs text-sub">No active deals for this company.</Text>
            </Card>
          ) : (
            deals.map((deal) => (
              <Pressable key={deal.id} onPress={() => router.push(`/deals/${deal.id}` as any)}>
                <Card className="p-3.5 mb-2 gap-2">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-sm font-bold text-ink dark:text-ink">{deal.name}</Text>
                    <StatusBadge label={deal.stage} colors={dealStageColors(deal.stage)} dot />
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-xs font-semibold text-primary">{deal.value}</Text>
                    <Text className="text-[11px] text-muted">Closing: {deal.close}</Text>
                  </View>
                </Card>
              </Pressable>
            ))
          )}
        </View>

        {/* Activity Feed */}
        <View className="gap-2 mb-12">
          <Text className="text-xs font-bold uppercase tracking-wider text-muted dark:text-muted ml-1">
            Interaction Log
          </Text>
          {activities.map((act) => (
            <Card key={act.id} className="p-3.5 mb-2 flex-row gap-3 items-center">
              <View className="w-8 h-8 rounded-full bg-surface2 items-center justify-center">
                <Ionicons name="time-outline" size={16} color="#4F46E5" />
              </View>
              <View className="flex-1">
                <Text className="text-xs font-bold text-ink dark:text-ink">
                  {act.actor} <Text className="font-normal text-sub">{act.action}</Text>
                </Text>
                <Text className="text-xs text-ink/80 mt-0.5">{act.text}</Text>
                <Text className="text-[10px] text-faint mt-1">{act.date}</Text>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
