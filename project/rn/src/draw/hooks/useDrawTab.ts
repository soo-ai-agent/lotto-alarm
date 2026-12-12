import { useState } from 'react';
import { DrawTab } from '../enums/drawPanel';
import { DrawTabMessages } from '../enums/messages';
import type { SelectOption } from '../../common/types/selectOption';

export interface DrawTabView {
  tab: DrawTab;
  tabs: SelectOption[];
}

/** 홈의 세부 메뉴 — 고른 탭에 따라 추첨 현황의 내용만 바뀐다 */
export function useDrawTab(): DrawTabView {
  const [tab, setTab] = useState(DrawTab.NUMBERS);

  const tabs: SelectOption[] = [];
  for (const candidate of Object.values(DrawTab)) {
    tabs.push({
      key: candidate, label: DrawTabMessages[candidate], isSelected: candidate === tab,
      onSelect: () => setTab(candidate),
    });
  }
  return { tab, tabs };
}
