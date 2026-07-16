// Deep-link configuration. Expo Router auto-generates linking from the file
// tree; this documents the scheme and any custom prefixes for reference and
// for use with libraries that need an explicit linking object.

import * as Linking from 'expo-linking';

export const scheme = 'myapp';

export const linkingPrefix = Linking.createURL('/');
