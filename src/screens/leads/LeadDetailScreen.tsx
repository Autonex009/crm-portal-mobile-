import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Card, Fab, Screen, SectionHeader, StatusBadge } from '@/components/ui';
import { useActivities } from '@/hooks/useActivities';
import { useLead } from '@/hooks/useLeads';
import { routes } from '@/navigation/routes';
import { leadStatusColors } from '@/utils/statusColors';

export default function LeadDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: lead } = useLead(id);
  const { data: activities = [] } = useActivities();

  if (!lead) {
    return (
      <Screen>
        <Text className="text-muted">Lead not found.</Text>
      </Screen>
    );
  }

  const fields = [
    { label: 'Company', value: lead.company },
    { label: 'Contact', value: lead.contact },
    { label: 'Location', value: lead.location },
    { label: 'Interest', value: lead.interest },
    { label: 'Next Follow-up', value: lead.followup },
  ];

  return (
    <View className="flex-1 bg-canvas">
      <Screen>
        <Card className="gap-3.5">
          <View className="flex-row justify-between items-start gap-2.5">
            <View className="min-w-0 flex-1">
              <Text className="text-faint text-xs font-extrabold uppercase">Lead</Text>
              <Text className="text-ink text-2xl font-extrabold">{lead.name}</Text>
              <Text className="text-muted text-sm">{lead.company} · {lead.title}</Text>
            </View>
            <StatusBadge label={lead.status} colors={leadStatusColors(lead.status)} dot />
          </View>
          <View className="border-t border-divider">
            {fields.map((f) => (
              <View key={f.label} className="flex-row justify-between py-2.5 border-b border-divider">
                <Text className="text-muted text-sm">{f.label}</Text>
                <Text className="text-ink font-semibold text-sm">{f.value}</Text>
              </View>
            ))}
          </View>
        </Card>

        <View className="gap-2.5">
          <SectionHeader title="Activity Timeline" />
          {activities.map((act) => (
            <Card key={act.id}>
              <Text className="text-muted text-xs">
                <Text className="text-ink-2 font-bold">{act.actor}</Text> {act.action}
              </Text>
              <Text className="text-ink font-semibold">{act.text}</Text>
              <Text className="text-faint text-xs mt-0.5">{act.date}</Text>
            </Card>
          ))}
        </View>
      </Screen>
      <Fab onPress={() => router.push(routes.logActivity(lead.id))} />
    </View>
  );
}
