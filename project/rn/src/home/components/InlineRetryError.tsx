import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { inlineRetryErrorStyles } from './InlineRetryError.styles';
import { DrawResultMessages } from '../../draw/enums/messages';

interface InlineRetryErrorProps {
  message: string;
  onRetry: () => void;
}

export function InlineRetryError({ message, onRetry }: InlineRetryErrorProps): React.ReactElement {
  const styles = useStyles(inlineRetryErrorStyles);

  return (
    <Pressable onPress={onRetry} style={styles.inlineError}>
      <AppText style={styles.inlineErrorText}>{message}</AppText>
      <AppText style={styles.inlineErrorAction}>{DrawResultMessages.RETRY}</AppText>
    </Pressable>
  );
}
