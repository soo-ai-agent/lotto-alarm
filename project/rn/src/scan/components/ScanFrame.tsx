import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ScanMessages } from '../enums/messages';
import { scanFrameStyles } from './ScanFrame.styles';

interface ScanFrameProps {
  guideMessage: string;
  /** 형식을 알아보지 못한 코드의 원문. 그런 코드를 비추기 전에는 빈 문자열 */
  unparsedCode: string;
}

/** 모서리만 있는 조준틀과 그 아래 안내 두 줄 */
export function ScanFrame({ guideMessage, unparsedCode }: ScanFrameProps): React.ReactElement {
  const styles = useStyles(scanFrameStyles);

  return (
    <View style={styles.center}>
      <View style={styles.frame} accessible={false}>
        <View style={styles.cornerTopLeft} />
        <View style={styles.cornerTopRight} />
        <View style={styles.cornerBottomLeft} />
        <View style={styles.cornerBottomRight} />
      </View>
      <AppText accessibilityRole="alert" style={styles.guide}>{guideMessage}</AppText>
      {unparsedCode !== '' && (
        <View style={styles.rawCodeBox}>
          <AppText style={styles.rawCode}>{ScanMessages.UNPARSED_CODE_TITLE}</AppText>
          <AppText style={styles.rawCode} selectable>{unparsedCode}</AppText>
        </View>
      )}
    </View>
  );
}
