import React, { useMemo } from 'react';
import { Linking, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Fab, Screen, SectionHeader, StatusBadge } from '@/components/ui';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { routes } from '@/navigation/routes';
import { useCRMStore } from '@/store/useCRMStore';
import { leadStatusColors } from '@/utils/statusColors';

export default function LeadDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { showToast } = useToast();

  const leads = useCRMStore((s) => s.leads);
  const activities = useCRMStore((s) => s.activities);
  const convertLeadToDeal = useCRMStore((s) => s.convertLeadToDeal);

  const lead = useMemo(() => leads.find((l) => l.id === id), [leads, id]);

  if (!lead) {
    return (
      <Screen>
        <View className="p-6 items-center justify-center min-h-[300px]">
          <Ionicons name="filter-outline" size={48} color="#94A3B8" />
          <Text className="text-lg font-bold text-ink dark:text-ink mt-3">Lead not found</Text>
          <Button label="Back to Leads" onPress={() => router.back()} className="mt-4" />
        </View>
      </Screen>
    );
  }

  const handleConvertLead = () => {
    const deal = convertLeadToDeal(lead.id, `${lead.company} Deal`, '₹10,00,000');
    showToast(`Converted lead into Deal "${deal.name}"!`, 'success');
    router.push(routes.dealDetail(deal.id));
  };

  const handleCall = () => {
    if (lead.contact && lead.contact.includes('@')) {
      Linking.openURL(`mailto:${lead.contact}`);
    } else {
      Linking.openURL(`tel:+919876543210`);
    }
  };

  const fields = [
    { label: 'Company', value: lead.company },
    { label: 'Contact Email/Phone', value: lead.contact },
    { label: 'Location', value: lead.location },
    { label: 'Product Interest', value: lead.interest },
    { label: 'Next Follow-up', value: lead.followup },
  ];

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas">
      <Screen>
        <ScrollView className="gap-4 pb-24" showsVerticalScrollIndicator={false}>
          {/* Header Card */}
          <Card className="gap-3.5 border border-border/70 p-5">
            <View className="flex-row justify-between items-start gap-2.5">
              <View className="min-w-0 flex-1">
                <Text className="text-faint dark:text-faint text-xs font-extrabold uppercase tracking-wider">
                  Lead Profile
                </Text>
                <Text className="text-ink dark:text-ink text-2xl font-black mt-0.5">{lead.name}</Text>
                <Text className="text-muted dark:text-muted text-sm font-semibold">
                  {lead.company} · {lead.title}
                </Text>
              </View>
              <StatusBadge label={lead.status} colors={leadStatusColors(lead.status)} dot />
            </View>

            {/* Quick Action Buttons */}
            <View className="flex-row gap-2.5 mt-2">
              <Button
                label="Contact Lead"
                variant="secondary"
                size="sm"
                icon={<Ionicons name="call-outline" size={16} color="#4F46E5" />}
                onPress={handleCall}
                className="flex-1"
              />
              <Button
                label="Convert to Deal"
                variant="primary"
                size="sm"
                icon={<Ionicons name="briefcase-outline" size={16} color="#FFFFFF" />}
                onPress={handleConvertLead}
                disabled={lead.status === 'Converted'}
                className="flex-1"
              />
            </View>

            <View className="border-t border-border/60 dark:border-border/60 mt-3 pt-1">
              {fields.map((f) => (
                <View
                  key={f.label}
                  className="flex-row justify-between py-2.5 border-b border-border/40 dark:border-border/40 last:border-b-0"
                >
                  <Text className="text-muted dark:text-muted text-xs font-medium">{f.label}</Text>
                  <Text className="text-ink dark:text-ink font-bold text-xs">{f.value}</Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Activity Timeline */}
          <View className="gap-2.5 mt-2">
            <SectionHeader title="Activity Timeline" />
            {activities.map((act) => (
              <Card key={act.id} className="gap-1 p-3.5">
                <Text className="text-muted dark:text-muted text-xs">
                  <Text className="text-ink dark:text-ink font-bold">{act.actor}</Text> {act.action}
                </Text>
                <Text className="text-ink dark:text-ink font-semibold text-xs mt-0.5">{act.text}</Text>
                <Text className="text-[10px] text-faint mt-1">{act.date}</Text>
              </Card>
            ))}
          </View>
        </ScrollView>
      </Screen>
      <Fab iconName="create-outline" onPress={() => router.push(routes.logActivity(lead.id))} />
    </View>
  );
}
