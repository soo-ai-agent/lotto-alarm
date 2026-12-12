import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { OPEN_SOURCE_LICENSES } from '../lib/openSourceLicenses';
import { fillMessage } from '../../common/lib/fillMessage';
import { LicensesMessages } from '../enums/messages';
import type { StackNavigation } from '../../common/types/navigation';

export interface LicenseRow {
  name: string;
  license: string;
  versionLabel: string;
  text: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export interface LicensesView {
  rows: LicenseRow[];
  onBack: () => void;
}

export function useLicenses(): LicensesView {
  const navigation: StackNavigation = useNavigation();
  /** 펼친 항목이 없으면 빈 문자열 */
  const [expandedName, setExpandedName] = useState('');

  const rows: LicenseRow[] = [];
  for (const library of OPEN_SOURCE_LICENSES) {
    const isExpanded: boolean = library.name === expandedName;
    rows.push({
      name: library.name,
      license: library.license,
      versionLabel: fillMessage(LicensesMessages.VERSION, { version: library.version }),
      text: library.text,
      isExpanded,
      onToggle: () => {
        let nextExpandedName: string = library.name;
        if (isExpanded) {
          nextExpandedName = '';
        }
        setExpandedName(nextExpandedName);
      },
    });
  }

  return { rows, onBack: () => navigation.goBack() };
}
