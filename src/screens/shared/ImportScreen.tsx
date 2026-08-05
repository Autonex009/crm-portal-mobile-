import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import type { ImportType } from '@/types/navigation';

const COLUMNS: Record<ImportType, string> = {
  Leads:
    'Name (required), Job Title, Company, Email, Phone Number, LinkedIn Profile, Sector/Industry, Location, Interest, Status, Next Follow-up Date.',
  Deals:
    'Name (required), Job Title, Company, Primary Contact, Stage, Expected Closing Date, Probability, Deal Value, Product / Use Case, Next Action.',
};

export default function ImportScreen() {
  const router = useRouter();
  const { type = 'Leads' } = useLocalSearchParams<{ type: ImportType }>();
  const importType: ImportType = type === 'Deals' ? 'Deals' : 'Leads';
  const { showToast } = useToast();

  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'application/vnd.ms-excel',
          'text/csv',
        ],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedFile(result.assets[0]);
        showToast(`Selected file: ${result.assets[0].name}`, 'info');
      }
    } catch {
      showToast('Could not open file picker', 'error');
    }
  };

  const handleExecuteImport = () => {
    if (!selectedFile) {
      showToast('Please select a file first', 'error');
      return;
    }
    showToast(`Successfully imported ${importType} from ${selectedFile.name}!`, 'success');
    router.back();
  };

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas px-4 pt-4 gap-4">
      <View>
        <Text className="text-ink dark:text-ink text-xl font-black">
          Import {importType} Data
        </Text>
        <Text className="text-muted dark:text-muted text-xs mt-1 font-medium">
          Upload an .xlsx, .xls or .csv file. The first row must contain column headers matching system fields.
        </Text>
      </View>

      {/* Format Help Box */}
      <View className="bg-surface dark:bg-surface border border-border/80 rounded-2xl p-4 flex-row items-center justify-between gap-3">
        <View className="flex-1">
          <Text className="text-ink dark:text-ink font-bold text-xs">Required Column Headers</Text>
          <Text className="text-sub text-[11px] mt-1 leading-4">{COLUMNS[importType]}</Text>
        </View>
      </View>

      {/* File Dropzone / Picker */}
      <Pressable
        onPress={handlePickDocument}
        className="border border-dashed border-primary/50 rounded-3xl py-10 items-center justify-center gap-2 bg-surface2/50 dark:bg-surface2/30"
      >
        <Ionicons
          name={selectedFile ? 'document-text' : 'cloud-upload-outline'}
          size={36}
          color="#4F46E5"
        />
        <Text className="text-ink dark:text-ink font-bold text-sm">
          {selectedFile ? selectedFile.name : 'Tap to select Excel / CSV spreadsheet'}
        </Text>
        <Text className="text-faint text-xs">
          {selectedFile
            ? `${(selectedFile.size ? selectedFile.size / 1024 : 0).toFixed(1)} KB`
            : 'Supports .xlsx, .csv up to 10MB'}
        </Text>
      </Pressable>

      {/* Actions */}
      <View className="flex-row gap-3 justify-end mt-4">
        <Button label="Cancel" variant="secondary" onPress={() => router.back()} className="flex-1" />
        <Button
          label={`Import ${importType}`}
          variant="primary"
          onPress={handleExecuteImport}
          disabled={!selectedFile}
          className="flex-1"
        />
      </View>
    </View>
  );
}
