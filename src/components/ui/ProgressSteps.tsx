import { View } from 'react-native';

interface ProgressStepsProps {
  /** Total number of steps/segments. */
  count: number;
  /** How many are filled (1-based count of completed/current segments). */
  filled: number;
}

/** Segmented progress bar — used for wizard dots and deal stage progress. */
export function ProgressSteps({ count, filled }: ProgressStepsProps) {
  return (
    <View className="flex-row gap-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          className={`flex-1 h-1.5 rounded-full ${i < filled ? 'bg-primary' : 'bg-track'}`}
        />
      ))}
    </View>
  );
}
