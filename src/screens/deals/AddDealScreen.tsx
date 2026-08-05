import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressSteps } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';
import type { DealStage } from '@/types/models';

export default function AddDealScreen() {
  const router = useRouter();
  const addDeal = useCRMStore((s) => s.addDeal);
  const { showToast } = useToast();

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    value: '',
    stage: 'Discovery' as DealStage,
    prob: '30%',
    product: 'Enterprise Suite',
    close: 'Sep 30, 2026',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: keyof typeof formData, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateCurrentStep = () => {
    if (step === 0) {
      if (!formData.name.trim()) {
        setErrors({ name: 'Deal name is required' });
        return false;
      }
      if (!formData.company.trim()) {
        setErrors({ company: 'Company name is required' });
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (step < 2) {
      setStep(step + 1);
    } else {
      const formattedValue = formData.value.startsWith('₹')
        ? formData.value
        : `₹${formData.value || '10,00,000'}`;

      const created = addDeal({
        name: formData.name,
        company: formData.company,
        contact: formData.contact || 'Primary Contact',
        value: formattedValue,
        stage: formData.stage,
        prob: formData.prob,
        product: formData.product,
        close: formData.close,
      });

      showToast(`Created Deal "${created.name}"!`, 'success');
      router.back();
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-canvas dark:bg-canvas"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <ScrollView contentContainerClassName="px-4 pt-4 pb-6 gap-4" showsVerticalScrollIndicator={false}>
            {/* Step Header */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-ink dark:text-ink font-bold text-sm">
                  Step {step + 1}: {step === 0 ? 'Deal Basics' : step === 1 ? 'Pipeline Stage' : 'Value & Product'}
                </Text>
                <Text className="text-muted dark:text-muted text-xs font-semibold">
                  {step + 1} of 3
                </Text>
              </View>
              <ProgressSteps count={3} filled={step + 1} />
            </View>

            {/* Step 1 */}
            {step === 0 && (
              <View className="gap-2 mt-2">
                <Input
                  label="Deal Name *"
                  placeholder="e.g. Acme Corp — Enterprise Platform"
                  value={formData.name}
                  onChangeText={(val) => updateField('name', val)}
                  error={errors.name}
                />
                <Input
                  label="Company Name *"
                  placeholder="e.g. Acme Corp"
                  value={formData.company}
                  onChangeText={(val) => updateField('company', val)}
                  error={errors.company}
                />
              </View>
            )}

            {/* Step 2 */}
            {step === 1 && (
              <View className="gap-2 mt-2">
                <Input
                  label="Primary Contact Name"
                  placeholder="e.g. Rahul Sharma"
                  value={formData.contact}
                  onChangeText={(val) => updateField('contact', val)}
                />
                <Input
                  label="Win Probability"
                  placeholder="e.g. 50%"
                  value={formData.prob}
                  onChangeText={(val) => updateField('prob', val)}
                />
                <Input
                  label="Target Closing Date"
                  placeholder="e.g. Oct 15, 2026"
                  value={formData.close}
                  onChangeText={(val) => updateField('close', val)}
                />
              </View>
            )}

            {/* Step 3 */}
            {step === 2 && (
              <View className="gap-2 mt-2">
                <Input
                  label="Deal Value (₹)"
                  placeholder="e.g. 50,00,000"
                  value={formData.value}
                  keyboardType="numeric"
                  onChangeText={(val) => updateField('value', val)}
                />
                <Input
                  label="Product / Solution"
                  placeholder="e.g. CRM Automation & Analytics"
                  value={formData.product}
                  onChangeText={(val) => updateField('product', val)}
                />
              </View>
            )}
          </ScrollView>

          {/* Bottom Actions */}
          <View className="flex-row gap-3 p-4 bg-surface dark:bg-surface border-t border-border/50">
            <Button
              label={step > 0 ? 'Back' : 'Cancel'}
              variant="secondary"
              onPress={handleBack}
              className="flex-1"
            />
            <Button
              label={step === 2 ? 'Create Deal' : 'Next Step'}
              variant="primary"
              onPress={handleNext}
              className="flex-1"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
