import React, { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Card, Screen, SectionHeader, StatCard } from '@/components/ui';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';
import { floatShadow } from '@/utils/shadows';

export default function DashboardScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const companies = useCRMStore((s) => s.companies);
  const contacts = useCRMStore((s) => s.contacts);
  const leads = useCRMStore((s) => s.leads);
  const deals = useCRMStore((s) => s.deals);
  const activities = useCRMStore((s) => s.activities);

  const activeDeals = deals.filter((d) => d.stage !== 'Won' && d.stage !== 'Lost');
  const pipelinePreview = deals.slice(0, 4);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Discovery':
        return '#0284C7';
      case 'Prospect':
        return '#4F46E5';
      case 'Proposal':
        return '#7C3AED';
      case 'Negotiation':
        return '#B45309';
      case 'Won':
        return '#059669';
      default:
        return '#64748B';
    }
  };

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4F46E5" />
        }
        className="gap-4 pb-12"
      >
        {/* Custom Header */}
        <View className="flex-row items-center justify-between pt-2 pb-1">
          <View>
            <Text className="text-ink dark:text-ink text-2xl font-extrabold tracking-tight">
              Dashboard
            </Text>
            <Text className="text-muted dark:text-muted text-xs font-semibold">
              Your CRM pipeline at a glance
            </Text>
          </View>
          <Pressable
            onPress={() => router.push(routes.settings)}
            className="active:opacity-80 rounded-full border border-divider shadow-sm"
          >
            <Avatar initials="KP" size={42} />
          </Pressable>
        </View>

        {/* Hero Feature Card */}
        <View style={floatShadow} className="bg-feature rounded-3xl p-5 gap-2 overflow-hidden">
          <View className="flex-row items-center justify-between">
            <Text className="text-white/70 text-xs font-bold uppercase tracking-wider">
              Total Active Pipeline
            </Text>
            <View className="px-2.5 py-1 rounded-full bg-white/10 flex-row items-center gap-1">
              <Ionicons name="trending-up" size={14} color="#818CF8" />
              <Text className="text-white/90 text-[11px] font-bold">Q3 · FY26</Text>
            </View>
          </View>
          <Text className="text-white text-3xl font-black tracking-tight">₹1,65,50,000</Text>
          <Text className="text-white/60 text-xs font-medium">
            across {activeDeals.length} active deals in your sales pipeline
          </Text>

          {/* Pipeline Stage Visualizer Bar */}
          <View className="flex-row h-2 rounded-full overflow-hidden bg-white/20 mt-2">
            <View className="flex-1 bg-sky-400" />
            <View className="flex-1 bg-indigo-500" />
            <View className="flex-1 bg-purple-500" />
            <View className="flex-1 bg-amber-500" />
          </View>
        </View>

        {/* Stat Cards Grid */}
        <View className="flex-row gap-2.5">
          <StatCard
            iconName="business-outline"
            value={companies.length.toString()}
            label="Companies"
            sub="across accounts"
            onPress={() => router.push(routes.companies)}
          />
          <StatCard
            iconName="briefcase-outline"
            value={deals.length.toString()}
            label="Deals"
            sub={`${activeDeals.length} active`}
            onPress={() => router.push(routes.deals)}
          />
        </View>
        <View className="flex-row gap-2.5">
          <StatCard
            iconName="filter-outline"
            value={leads.length.toString()}
            label="Open Leads"
            sub={`${leads.filter((l) => l.status === 'New').length} new leads`}
            onPress={() => router.push(routes.leads)}
          />
          <StatCard
            iconName="people-outline"
            value={contacts.length.toString()}
            label="Contacts"
            sub="in directory"
            onPress={() => router.push(routes.contacts)}
          />
        </View>

        {/* Active Pipeline Preview */}
        <View className="gap-2.5 mt-1">
          <SectionHeader
            title="Active Deals Pipeline"
            actionLabel="View all →"
            onAction={() => router.push(routes.deals)}
          />
          {pipelinePreview.map((deal) => (
            <Card key={deal.id} onPress={() => router.push(routes.dealDetail(deal.id))}>
              <View className="flex-row items-center justify-between gap-2.5">
                <View className="flex-row items-center gap-3 flex-1 min-w-0">
                  <View
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getStageColor(deal.stage) }}
                  />
                  <View className="flex-1 min-w-0">
                    <Text className="text-ink dark:text-ink font-bold text-sm" numberOfLines={1}>
                      {deal.name}
                    </Text>
                    <Text className="text-muted dark:text-muted text-xs">
                      {deal.company} · {deal.stage}
                    </Text>
                  </View>
                </View>
                <Text className="text-primary font-extrabold text-sm">{deal.value}</Text>
              </View>
            </Card>
          ))}
        </View>

        {/* Recent Activity Timeline */}
        <View className="gap-2.5 mt-1 mb-8">
          <SectionHeader title="Recent Activity" />
          <Card className="p-1">
            {activities.map((act) => (
              <View
                key={act.id}
                className="flex-row gap-3 p-3.5 border-b border-border/40 dark:border-border/40 last:border-b-0"
              >
                <View className="w-8 h-8 rounded-xl bg-primary/10 dark:bg-primary/20 items-center justify-center">
                  <Ionicons name="time-outline" size={16} color="#4F46E5" />
                </View>
                <View className="flex-1 min-w-0">
                  <Text className="text-muted dark:text-muted text-xs">
                    <Text className="text-ink dark:text-ink font-bold">{act.actor}</Text> {act.action}
                  </Text>
                  <Text className="text-ink dark:text-ink font-semibold text-xs mt-0.5">{act.text}</Text>
                  <Text className="text-[10px] text-faint mt-1">{act.date}</Text>
                </View>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </Screen>
  );
}
