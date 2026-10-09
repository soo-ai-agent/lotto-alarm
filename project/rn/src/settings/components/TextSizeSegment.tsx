import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { textSizeSegmentStyles } from './TextSizeSegment.styles';
import { SettingsMessages } from '../enums/messages';
import type { TextSizeOption } from '../hooks/useSettings';

export function TextSizeSegment({ options }: { options: TextSizeOption[] }): React.ReactElement {
  const styles = useStyles(textSizeSegmentStyles);

  const items: React.ReactElement[] = [];
  for (const option of options) {
    items.push(
      <Pressable
        key={option.size}
        onPress={option.onSelect}
        accessibilityRole="button"
        aria-selected={option.isSelected}
        style={styles.segmentItem(option.isSelected)}
      >
        <AppText style={styles.segmentLabel(option.isSelected)}>{option.label}</AppText>
      </Pressable>,
    );
  }

  return (
    <View style={styles.textSizeBlock}>
      <AppText style={styles.rowTitle}>{SettingsMessages.TEXT_SIZE}</AppText>
      <View style={styles.segment}>{items}</View>
    </View>
  );
}
