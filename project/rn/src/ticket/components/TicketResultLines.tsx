import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ticketResultLinesStyles } from './TicketResultLines.styles';
import type { TicketResult } from '../lib/ticketResult';

/** 용지 카드 아래 — 당첨이면 지급기한. 아니면 아무것도 그리지 않는다 */
export function TicketResultLines({ result }: { result: TicketResult }): React.ReactElement {
  const styles = useStyles(ticketResultLinesStyles);

  if (result.claimNotice === '') {
    return <></>;
  }
  return (
    <View style={styles.wrap}>
      <AppText style={styles.claimNotice}>{result.claimNotice}</AppText>
    </View>
  );
}
