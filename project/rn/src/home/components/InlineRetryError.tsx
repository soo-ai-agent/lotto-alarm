import React from 'react';
import { Pressable, Text } from 'react-native';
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
      <Text style={styles.inlineErrorText}>{message}</Text>
      <Text style={styles.inlineErrorAction}>{DrawResultMessages.RETRY}</Text>
    </Pressable>
  );
}
