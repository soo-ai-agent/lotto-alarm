import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Button } from '../../common/components/Button';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { ButtonKind } from '../../common/enums/button';
import { IconName } from '../../common/enums/icon';
import { AlertAskMessages } from '../enums/messages';
import { alertAskStyles } from './AlertAsk.styles';

interface AlertAskProps {
  onAllow: () => void;
  onDecline: () => void;
}

/** 시트 안에 넣는 내용 — 스캔은 확인 시트가 이 내용으로 바뀌고, 직접 입력은 AlertAskSheet 로 띄운다 */
export function AlertAsk({ onAllow, onDecline }: AlertAskProps): React.ReactElement {
  const styles = useStyles(alertAskStyles);

  return (
    <>
      <View style={styles.message}>
        <View style={styles.check}>
          <Icon name={IconName.CHECK} size={styles.checkIconSize} color={styles.checkIconColor} />
        </View>
        <AppText accessibilityRole="alert" style={styles.title}>{AlertAskMessages.TITLE}</AppText>
        <AppText style={styles.body}>{AlertAskMessages.BODY}</AppText>
      </View>
      <View style={styles.actions}>
        <Button label={AlertAskMessages.ALLOW} kind={ButtonKind.PRIMARY} onPress={onAllow} />
        <Button label={AlertAskMessages.DECLINE} kind={ButtonKind.QUIET} onPress={onDecline} />
      </View>
    </>
  );
}
