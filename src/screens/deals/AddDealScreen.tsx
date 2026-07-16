import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { FormField, ProgressSteps } from '@/components/ui';

interface WizardField {
  label: string;
  placeholder: string;
  select?: boolean;
  multiline?: boolean;
}

const STEPS: { title: string; fields: WizardField[] }[] = [
  {
    title: 'Basics',
    fields: [
      { label: 'Name *', placeholder: 'e.g. Acme Corp — Enterprise Plan' },
      { label: 'Job Title', placeholder: 'e.g. VP Engineering' },
      { label: 'Company *', placeholder: 'Select company', select: true },
    ],
  },
  {
    title: 'Pipeline',
    fields: [
      { label: 'Primary Contact', placeholder: 'Select contact (optional)', select: true },
      { label: 'Stage', placeholder: 'Prospect', select: true },
      { label: 'Expected Closing Date', placeholder: 'mm/dd/yyyy', select: true },
      { label: 'Probability (%)', placeholder: '0–100' },
    ],
  },
  {
    title: 'Value & Notes',
    fields: [
      { label: 'Deal Value (₹) *', placeholder: '0' },
      { label: 'Product / Use Case', placeholder: 'e.g. Workflow automation' },
      { label: 'Next Action', placeholder: 'e.g. Send revised proposal' },
      { label: 'Notes', placeholder: 'Additional context...', multiline: true },
    ],
  },
];

export default function AddDealScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const onBack = () => (step > 0 ? setStep(step - 1) : router.back());
  const onNext = () => (isLast ? router.back() : setStep(step + 1));

  return (
    <View className="flex-1 bg-canvas">
      <ScrollView contentContainerClassName="px-4 pt-4 pb-6 gap-4">
        <View className="gap-2.5">
          <View className="flex-row items-center justify-between">
            <Text className="text-ink font-bold text-sm">Step {step + 1} · {current.title}</Text>
            <Text className="text-faint text-xs">Step {step + 1} of {STEPS.length}</Text>
          </View>
          <ProgressSteps count={STEPS.length} filled={step + 1} />
        </View>

        <View className="gap-4">
          {current.fields.map((f) => (
            <FormField key={f.label} label={f.label} placeholder={f.placeholder} select={f.select} multiline={f.multiline} />
          ))}
        </View>
      </ScrollView>

      <View className="flex-row gap-2.5 p-4 bg-surface">
        <Pressable onPress={onBack} className="flex-1 h-12 rounded-2xl border border-border items-center justify-center">
          <Text className="text-ink font-bold">{step > 0 ? 'Back' : 'Cancel'}</Text>
        </Pressable>
        <Pressable onPress={onNext} className="flex-[2] h-12 rounded-2xl bg-accent items-center justify-center">
          <Text className="text-white font-bold">{isLast ? 'Create Deal' : 'Next'}</Text>
        </Pressable>
      </View>
    </View>
  );
}
