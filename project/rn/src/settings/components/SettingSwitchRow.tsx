import React from 'react';
import { Switch, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { settingSwitchRowStyles } from './SettingSwitchRow.styles';

interface SettingSwitchRowProps {
  title: string;
  /** 제목만으로 뜻이 통하면 설명을 두지 않아 빈 문자열 */
  body: string;
  isOn: boolean;
  onChange: (isOn: boolean) => void;
}

export function SettingSwitchRow({ title, body, isOn, onChange }: SettingSwitchRowProps): React.ReactElement {
  const styles = useStyles(settingSwitchRowStyles);

  let textArea: React.ReactElement = <AppText style={styles.rowTitle}>{title}</AppText>;
  if (body !== '') {
    textArea = (
      <View style={styles.rowText}>
        <AppText style={styles.rowTitle}>{title}</AppText>
        <AppText style={styles.rowBody}>{body}</AppText>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      {textArea}
      <Switch
        value={isOn}
        onValueChange={onChange}
        trackColor={styles.switchTrack}
        accessibilityLabel={title}
      />
    </View>
  );
}
