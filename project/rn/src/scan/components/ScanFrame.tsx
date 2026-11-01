import React from 'react';
import { ScrollView, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ScanLine } from './ScanLine';
import { CameraResultMessages } from '../enums/messages';
import { scanFrameStyles } from './ScanFrame.styles';

interface ScanFrameProps {
  guideMessage: string;
  /** 형식을 알아보지 못한 코드의 원문. 그런 코드를 비추기 전에는 빈 문자열 */
  unparsedCode: string;
}

export function ScanFrame({ guideMessage, unparsedCode }: ScanFrameProps): React.ReactElement {
  const styles = useStyles(scanFrameStyles);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.center}>
      <View style={styles.frame}>
        <View style={styles.corner('top', 'left')} />
        <View style={styles.corner('top', 'right')} />
        <View style={styles.corner('bottom', 'left')} />
        <View style={styles.corner('bottom', 'right')} />
        <ScanLine />
      </View>
      <AppText style={styles.guide}>{CameraResultMessages.GUIDE}</AppText>
      <AppText style={styles.guideSub}>{guideMessage}</AppText>
      {unparsedCode !== '' && (
        <View style={styles.rawCodeBox}>
          <AppText style={styles.rawCodeTitle}>{CameraResultMessages.UNPARSED_CODE_TITLE}</AppText>
          <AppText style={styles.rawCode} selectable>{unparsedCode}</AppText>
        </View>
      )}
    </ScrollView>
  );
}
