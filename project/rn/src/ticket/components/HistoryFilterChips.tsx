import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { HistoryFilter } from '../enums/history';
import { HistoryFilterMessages } from '../enums/messages';
import { historyFilterChipsStyles } from './HistoryFilterChips.styles';
import { fillMessage } from '../../common/lib/fillMessage';

interface HistoryFilterChipsProps {
  filter: HistoryFilter;
  withTicketCount: number;
  onChange: (filter: HistoryFilter) => void;
}

interface FilterChip {
  value: HistoryFilter;
  label: string;
}

export function HistoryFilterChips({
  filter,
  withTicketCount,
  onChange,
}: HistoryFilterChipsProps): React.ReactElement {
  const styles = useStyles(historyFilterChipsStyles);
  const chips: FilterChip[] = [
    { value: HistoryFilter.ALL, label: HistoryFilterMessages.ALL },
    {
      value: HistoryFilter.WITH_TICKET,
      label: fillMessage(HistoryFilterMessages.WITH_TICKET, { count: withTicketCount }),
    },
  ];

  const chipButtons: React.ReactElement[] = [];
  for (const chip of chips) {
    const isSelected: boolean = chip.value === filter;
    chipButtons.push(
      <Pressable
        key={chip.value}
        onPress={() => onChange(chip.value)}
        style={styles.chip(isSelected)}
        aria-selected={isSelected}
      >
        <AppText style={styles.label(isSelected)}>{chip.label}</AppText>
      </Pressable>,
    );
  }

  return <View style={styles.bar}>{chipButtons}</View>;
}
