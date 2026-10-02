import React from 'react';
import { Pressable, Text, View } from 'react-native';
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

export default function HistoryFilterChips({
  filter,
  withTicketCount,
  onChange,
}: HistoryFilterChipsProps): React.ReactElement {
  const styles = useStyles(historyFilterChipsStyles);
  const chips = [
    { value: HistoryFilter.ALL, label: HistoryFilterMessages.ALL },
    {
      value: HistoryFilter.WITH_TICKET,
      label: fillMessage(HistoryFilterMessages.WITH_TICKET, { count: withTicketCount }),
    },
  ];

  return (
    <View style={styles.bar}>
      {chips.map((chip) => (
        <Pressable
          key={chip.value}
          onPress={() => onChange(chip.value)}
          style={styles.chip(chip.value === filter)}
          aria-selected={chip.value === filter}
        >
          <Text style={styles.label(chip.value === filter)}>{chip.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
