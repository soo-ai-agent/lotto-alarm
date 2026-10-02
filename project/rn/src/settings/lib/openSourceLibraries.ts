export interface OpenSourceLibrary {
  name: string;
  license: string;
  url: string;
}

export const OPEN_SOURCE_LIBRARIES: OpenSourceLibrary[] = [
  {
    name: '@react-navigation/native',
    license: 'MIT',
    url: 'https://github.com/react-navigation/react-navigation',
  },
  {
    name: '@react-navigation/native-stack',
    license: 'MIT',
    url: 'https://github.com/react-navigation/react-navigation',
  },
  { name: 'expo', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-camera', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-constants', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-haptics', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-linking', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-notifications', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-splash-screen', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-sqlite', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-status-bar', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'expo-system-ui', license: 'MIT', url: 'https://github.com/expo/expo' },
  { name: 'react', license: 'MIT', url: 'https://github.com/facebook/react' },
  { name: 'react-dom', license: 'MIT', url: 'https://github.com/facebook/react' },
  { name: 'react-native', license: 'MIT', url: 'https://github.com/facebook/react-native' },
  {
    name: 'react-native-gesture-handler',
    license: 'MIT',
    url: 'https://github.com/software-mansion/react-native-gesture-handler',
  },
  {
    name: 'react-native-google-mobile-ads',
    license: 'Apache-2.0',
    url: 'https://github.com/invertase/react-native-google-mobile-ads',
  },
  {
    name: 'react-native-safe-area-context',
    license: 'MIT',
    url: 'https://github.com/AppAndFlow/react-native-safe-area-context',
  },
  {
    name: 'react-native-screens',
    license: 'MIT',
    url: 'https://github.com/software-mansion/react-native-screens',
  },
];
