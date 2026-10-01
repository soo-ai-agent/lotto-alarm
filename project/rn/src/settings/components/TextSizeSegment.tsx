import React from 'react';
import { Pressable, Text, View } from 'react-native';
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
        accessibilityState={{ selected: option.isSelected }}
        style={styles.segmentItem(option.isSelected)}
      >
        <Text style={styles.segmentLabel(option.isSelected)}>{option.label}</Text>
      </Pressable>,
    );
  }

  return (
    <View style={styles.textSizeBlock}>
      <Text style={styles.rowTitle}>{SettingsMessages.TEXT_SIZE}</Text>
      <View style={styles.segment}>{items}</View>
    </View>
  );
}
