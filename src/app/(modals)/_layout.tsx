import { Stack } from 'expo-router';

/** Modal group — all add/import/log-activity flows present as modals. */
export default function ModalsLayout() {
  return (
    <Stack screenOptions={{ presentation: 'modal' }}>
      <Stack.Screen name="add-lead" options={{ title: 'New Lead' }} />
      <Stack.Screen name="add-deal" options={{ title: 'New Deal' }} />
      <Stack.Screen name="add-contact" options={{ title: 'Add Contact' }} />
      <Stack.Screen name="add-company" options={{ title: 'Add Company' }} />
      <Stack.Screen name="import" options={{ title: 'Import' }} />
      <Stack.Screen name="log-activity" options={{ title: 'Log Activity' }} />
    </Stack>
  );
}
