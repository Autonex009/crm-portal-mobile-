import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressSteps } from '@/components/ui';
import { SelectSheet } from '@/components/ui/SelectSheet';
import { useToast } from '@/components/ui/Toast';
import { useCRMStore } from '@/store/useCRMStore';
import type { LeadStatus } from '@/types/models';

export default function AddLeadScreen() {
  const router = useRouter();
  const addLead = useCRMStore((s) => s.addLead);
  const { showToast } = useToast();

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    status: 'New' as LeadStatus,
    company: '',
    contact: '',
    interest: '',
    location: '',
    followup: 'Aug 10, 2026',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectVisible, setSelectVisible] = useState(false);

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateCurrentStep = () => {
    if (step === 0) {
      if (!formData.name.trim()) {
        setErrors({ name: 'Lead name is required' });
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
      // Create Lead
      const created = addLead({
        name: formData.name,
        title: formData.title || 'Decision Maker',
        company: formData.company || 'New Prospect',
        location: formData.location || 'Bengaluru',
        contact: formData.contact || 'contact@prospect.com',
        interest: formData.interest || 'CRM Platform',
        status: formData.status,
        followup: formData.followup,
      });

      showToast(`Lead "${created.name}" created successfully!`, 'success');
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
            {/* Step Header & Progress Bar */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-ink dark:text-ink font-bold text-sm">
                  Step {step + 1}: {step === 0 ? 'Basic Details' : step === 1 ? 'Contact Info' : 'Product & Follow-up'}
                </Text>
                <Text className="text-muted dark:text-muted text-xs font-semibold">
                  {step + 1} of 3
                </Text>
              </View>
              <ProgressSteps count={3} filled={step + 1} />
            </View>

            {/* Step 1 Fields */}
            {step === 0 && (
              <View className="gap-2 mt-2">
                <Input
                  label="Full Name *"
                  placeholder="e.g. Priya Sharma"
                  value={formData.name}
                  onChangeText={(txt) => updateField('name', txt)}
                  error={errors.name}
                />
                <Input
                  label="Job Title"
                  placeholder="e.g. VP Engineering"
                  value={formData.title}
                  onChangeText={(txt) => updateField('title', txt)}
                />
                <Input
                  label="Company Name"
                  placeholder="e.g. Globex Systems"
                  value={formData.company}
                  onChangeText={(txt) => updateField('company', txt)}
                />
              </View>
            )}

            {/* Step 2 Fields */}
            {step === 1 && (
              <View className="gap-2 mt-2">
                <Input
                  label="Contact Email or Phone"
                  placeholder="e.g. priya@globex.com"
                  value={formData.contact}
                  onChangeText={(txt) => updateField('contact', txt)}
                />
                <Input
                  label="Location / City"
                  placeholder="e.g. Pune, India"
                  value={formData.location}
                  onChangeText={(txt) => updateField('location', txt)}
                />
              </View>
            )}

            {/* Step 3 Fields */}
            {step === 2 && (
              <View className="gap-2 mt-2">
                <Input
                  label="Product Interest"
                  placeholder="e.g. Analytics dashboard & CRM"
                  value={formData.interest}
                  onChangeText={(txt) => updateField('interest', txt)}
                />
                <Input
                  label="Follow-up Date"
                  placeholder="e.g. Aug 15, 2026"
                  value={formData.followup}
                  onChangeText={(txt) => updateField('followup', txt)}
                />
              </View>
            )}
          </ScrollView>

          {/* Bottom Navigation Buttons */}
          <View className="flex-row gap-3 p-4 bg-surface dark:bg-surface border-t border-border/50">
            <Button
              label={step > 0 ? 'Back' : 'Cancel'}
              variant="secondary"
              onPress={handleBack}
              className="flex-1"
            />
            <Button
              label={step === 2 ? 'Create Lead' : 'Next Step'}
              variant="primary"
              onPress={handleNext}
              className="flex-1"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>

      <SelectSheet
        visible={selectVisible}
        title="Select Status"
        options={[
          { label: 'New', value: 'New' },
          { label: 'Contacted', value: 'Contacted' },
          { label: 'Qualified', value: 'Qualified' },
          { label: 'Lost', value: 'Lost' },
        ]}
        selectedValue={formData.status}
        onSelect={(val) => updateField('status', val)}
        onClose={() => setSelectVisible(false)}
      />
    </KeyboardAvoidingView>
  );
}
