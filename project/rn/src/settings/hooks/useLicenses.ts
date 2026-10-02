import { Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { OPEN_SOURCE_LIBRARIES } from '../lib/openSourceLibraries';
import type { StackNavigation } from '../../common/types/navigation';

export interface LicenseRow {
  name: string;
  license: string;
  onOpen: () => void;
}

export interface LicensesView {
  rows: LicenseRow[];
  onBack: () => void;
}

export function useLicenses(): LicensesView {
  const navigation = useNavigation<StackNavigation>();

  return {
    rows: OPEN_SOURCE_LIBRARIES.map((library) => ({
      name: library.name,
      license: library.license,
      onOpen: () => void Linking.openURL(library.url),
    })),
    onBack: () => navigation.goBack(),
  };
}
