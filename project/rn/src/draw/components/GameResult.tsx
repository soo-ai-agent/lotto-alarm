import React from 'react';
import { Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { formatWon, isHighlightRank } from '../../common/lib/lottoRules';
import { Rank, RoundCheckStatus } from '../../common/enums/lotto';
import { DrawResultMessages } from '../enums/messages';
import { gameResultStyles } from './GameResult.styles';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

interface GameResultProps {
  status: RoundCheckStatus;
  /** 판정이 끝난 경우에만 있다 */
  rank?: Rank;
  /** 4·5등 고정 당첨금. 1~3등은 회차별이라 없다 */
  prize?: number;
  /** 상세 화면처럼 폭이 넉넉한 곳에서는 한 줄로 붙인다 */
  isSingleLine?: boolean;
}

export function GameResult({ status, rank, prize, isSingleLine = false }: GameResultProps): React.ReactElement {
  const styles = useStyles(gameResultStyles);

  if (status === RoundCheckStatus.CHECKING) {
    return <Text style={styles.pending}>{DrawResultMessages.CHECKING_ROW}</Text>;
  }
  if (status !== RoundCheckStatus.DONE || rank === undefined) {
    return <Text style={styles.pending}>{DrawResultMessages.WAITING_DRAW}</Text>;
  }
  if (rank === Rank.NONE) {
    return <Text style={styles.neutral}>{DrawResultMessages.NO_MATCH}</Text>;
  }

  const rankStyle = styles.rank(isHighlightRank(rank));
  return (
    <View style={styles.container(isSingleLine)}>
      <Text style={rankStyle}>{fillMessage(LottoMessages.RANK, { rank })}</Text>
      {prize !== undefined && prize > 0 && <Text style={rankStyle}>{formatWon(prize)}</Text>}
    </View>
  );
}
