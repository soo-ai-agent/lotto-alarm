import React from 'react';
import { Switch, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { settingSwitchRowStyles } from './SettingSwitchRow.styles';

interface SettingSwitchRowProps {
  title: string;
  /** 제목만으로 뜻이 통하면 설명을 두지 않는다 */
  body: string | null;
  isOn: boolean;
  onChange: (isOn: boolean) => void;
}

export function SettingSwitchRow({ title, body, isOn, onChange }: SettingSwitchRowProps): React.ReactElement {
  const styles = useStyles(settingSwitchRowStyles);

  return (
    <View style={styles.row}>
      {body === null ? (
        <Text style={styles.rowTitle}>{title}</Text>
      ) : (
        <View style={styles.rowText}>
          <Text style={styles.rowTitle}>{title}</Text>
          <Text style={styles.rowBody}>{body}</Text>
        </View>
      )}
      <Switch
        value={isOn}
        onValueChange={onChange}
        trackColor={styles.switchTrack}
        accessibilityLabel={title}
      />
    </View>
  );
}
