import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Avatar, Card, Screen, SectionHeader, StatCard } from '@/components/ui';
import { useActivities } from '@/hooks/useActivities';
import { useDeals } from '@/hooks/useDeals';
import { routes } from '@/navigation/routes';
import { floatShadow } from '@/utils/shadows';

export default function DashboardScreen() {
  const router = useRouter();
  const { data: deals = [] } = useDeals();
  const { data: activities = [] } = useActivities();

  const pipelinePreview = deals.slice(0, 3);

  return (
    <Screen>
      {/* Modern Custom Header */}
      <View className="flex-row items-center justify-between pt-2 pb-1">
        <View>
          <Text className="text-ink text-2xl font-extrabold tracking-tight">Dashboard</Text>
          <Text className="text-muted text-xs font-semibold">Your pipeline at a glance</Text>
        </View>
        <Pressable 
          onPress={() => router.push(routes.settings)}
          className="active:opacity-80 rounded-full border border-divider shadow-sm"
        >
          <Avatar initials="KP" size={40} />
        </Pressable>
      </View>

      <View className="flex-row gap-2.5">
        <StatCard glyph="⊞" value="4" label="Companies" sub="across pipeline" onPress={() => router.push(routes.companies)} />
        <StatCard glyph="✓" value="1" label="Active Deals" sub="₹1,00,00,000" onPress={() => router.push(routes.deals)} />
      </View>
      <View className="flex-row gap-2.5">
        <StatCard glyph="↗" value="5" label="Open Leads" sub="2 new this week" onPress={() => router.push(routes.leads)} />
        <StatCard glyph="☺" value="2" label="Contacts" sub="across companies" onPress={() => router.push(routes.contacts)} />
      </View>

      <View style={floatShadow} className="bg-feature rounded-3xl p-5 gap-1 overflow-hidden">
        <View className="flex-row items-center justify-between">
          <Text className="text-white/60 text-xs font-semibold uppercase tracking-wide">
            Total pipeline value
          </Text>
          <View className="px-2 py-0.5 rounded-full bg-white/10">
            <Text className="text-white/80 text-[11px] font-bold">Q3 · FY26</Text>
          </View>
        </View>
        <Text className="text-white text-4xl font-extrabold tracking-tight">₹1,53,50,000</Text>
        <Text className="text-white/50 text-xs">across 4 active deals this quarter</Text>
      </View>

      <View className="gap-2.5">
        <SectionHeader title="Active Pipeline" actionLabel="View all →" onAction={() => router.push(routes.deals)} />
        {pipelinePreview.map((deal) => (
          <Card key={deal.id} onPress={() => router.push(routes.dealDetail(deal.id))}>
            <View className="flex-row items-center justify-between gap-2.5">
              <View className="min-w-0 flex-1">
                <Text className="text-ink font-semibold" numberOfLines={1}>{deal.name}</Text>
                <Text className="text-muted text-xs">{deal.company} · {deal.stage}</Text>
              </View>
              <Text className="text-ink font-bold">{deal.value}</Text>
            </View>
          </Card>
        ))}
      </View>

      <View className="gap-2.5">
        <SectionHeader title="Recent Activity" />
        <Card className="p-0">
          {activities.map((act) => (
            <View key={act.id} className="flex-row gap-3 p-3.5 border-b border-divider">
              <View className="w-8 h-8 rounded-xl bg-primary/10 items-center justify-center">
                <Text className="text-primary font-extrabold text-xs">{act.type[0].toUpperCase()}</Text>
              </View>
              <View className="flex-1 min-w-0">
                <Text className="text-muted text-xs">
                  <Text className="text-ink-2 font-bold">{act.actor}</Text> {act.action}
                </Text>
                <Text className="text-ink font-semibold text-sm">{act.text}</Text>
              </View>
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
