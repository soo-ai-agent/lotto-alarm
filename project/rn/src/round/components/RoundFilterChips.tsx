import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { RoundFilter } from '../enums/roundFilter';
import { RoundFilterMessages } from '../enums/messages';
import { roundFilterChipsStyles } from './RoundFilterChips.styles';
import { fillMessage } from '../../common/lib/fillMessage';

interface RoundFilterChipsProps {
  filter: RoundFilter;
  withTicketCount: number;
  onChange: (filter: RoundFilter) => void;
}

interface FilterChip {
  value: RoundFilter;
  label: string;
}

export function RoundFilterChips({
  filter,
  withTicketCount,
  onChange,
}: RoundFilterChipsProps): React.ReactElement {
  const styles = useStyles(roundFilterChipsStyles);
  const chips: FilterChip[] = [
    { value: RoundFilter.ALL, label: RoundFilterMessages.ALL },
    {
      value: RoundFilter.WITH_TICKET,
      label: fillMessage(RoundFilterMessages.WITH_TICKET, { count: withTicketCount }),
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
