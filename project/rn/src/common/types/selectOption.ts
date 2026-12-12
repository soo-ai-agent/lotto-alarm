/** 여럿 중 하나를 고르는 조작의 한 칸 — 훅이 만들고 밑줄 탭(UnderlineTabs)·선택 묶음(SegmentedControl)이 그린다 */
export interface SelectOption {
  key: string;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}
