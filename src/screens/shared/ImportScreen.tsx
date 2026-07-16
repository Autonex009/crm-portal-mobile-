import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import type { ImportType } from '@/types/navigation';

const COLUMNS: Record<ImportType, string> = {
  Leads:
    'Name (required), Job Title, Company, Email, Phone Number, LinkedIn Profile, Sector/Industry, Location, Interest, Status, Next Follow-up Date, Notes.',
  Deals:
    'Name (required), Job Title, Company, Primary Contact, Stage, Expected Closing Date, Probability, Deal Value, Product / Use Case, Next Action, Notes.',
};

export default function ImportScreen() {
  const router = useRouter();
  const { type = 'Leads' } = useLocalSearchParams<{ type: ImportType }>();
  const importType: ImportType = type === 'Deals' ? 'Deals' : 'Leads';

  return (
    <View className="flex-1 bg-canvas px-4 pt-4 gap-4">
      <View>
        <Text className="text-ink text-lg font-extrabold">Import {importType} from Excel</Text>
        <Text className="text-muted text-xs mt-1">Upload an .xlsx, .xls or .csv file. The first row must contain column headers.</Text>
      </View>

      <View className="bg-surface rounded-2xl p-3.5 flex-row items-center justify-between gap-3">
        <View className="flex-1">
          <Text className="text-ink font-bold text-sm">Need the right format?</Text>
          <Text className="text-muted text-xs mt-1">Columns: {COLUMNS[importType]}</Text>
        </View>
        <Pressable className="h-9 px-3 border border-border rounded-xl items-center justify-center">
          <Text className="text-ink font-bold text-xs">Template</Text>
        </Pressable>
      </View>

      <View className="border border-dashed border-border rounded-2xl py-9 items-center gap-2.5 bg-surface">
        <Text className="text-2xl text-muted">⇪</Text>
        <Text className="text-sub font-semibold">Click to choose a spreadsheet</Text>
      </View>

      <View className="flex-row gap-2.5 justify-end mt-2">
        <Pressable onPress={() => router.back()} className="h-11 px-5 border border-border rounded-xl items-center justify-center">
          <Text className="text-ink font-bold">Cancel</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} className="h-11 px-5 bg-accent rounded-xl items-center justify-center">
          <Text className="text-white font-bold">Import {importType}</Text>
        </Pressable>
      </View>
    </View>
  );
}
