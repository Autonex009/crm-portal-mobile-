import { Text, TextInput, View } from 'react-native';

interface FormFieldProps {
  label: string;
  placeholder?: string;
  value?: string;
  multiline?: boolean;
  /** Renders a select-style box with a chevron instead of an input. */
  select?: boolean;
  onChangeText?: (text: string) => void;
}

/**
 * Skeleton form field — label + input/select/textarea. No validation; this is
 * a scaffold for the add/edit flows.
 */
export function FormField({
  label,
  placeholder,
  value,
  multiline = false,
  select = false,
  onChangeText,
}: FormFieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-xs font-bold text-sub">{label}</Text>
      {select ? (
        <View className="h-12 border border-border rounded-xl bg-surface px-3.5 flex-row items-center justify-between">
          <Text className={value ? 'text-ink text-base' : 'text-faint text-base'}>
            {value || placeholder}
          </Text>
          <Text className="text-faint">⌄</Text>
        </View>
      ) : (
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          multiline={multiline}
          className={`border border-border rounded-xl bg-surface px-3.5 text-ink text-base ${
            multiline ? 'min-h-24 py-3' : 'h-12'
          }`}
        />
      )}
    </View>
  );
}
