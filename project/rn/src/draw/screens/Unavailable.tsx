import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUnavailable, type UnavailableView } from '../hooks/useUnavailable';
import { useStyles } from '../../common/design/useStyles';
import { unavailableStyles } from './Unavailable.styles';
import { ConnectionMessages } from '../enums/messages';

export default function UnavailableScreen(): React.ReactElement {
  const view: UnavailableView = useUnavailable();
  const styles = useStyles(unavailableStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title="" onBack={view.onShowTickets} />

      <View style={styles.content}>
        <View style={styles.icon}>
          <View style={styles.iconBar} />
        </View>
        <AppText style={styles.title}>{ConnectionMessages.TITLE}</AppText>
        <AppText style={styles.description}>{ConnectionMessages.BODY}</AppText>

        <View style={styles.actions}>
          <Pressable onPress={view.onRetry} disabled={view.isRetrying} style={styles.retryButton}>
            <AppText style={styles.retryLabel}>{ConnectionMessages.RETRY}</AppText>
          </Pressable>
          <Pressable onPress={view.onShowTickets} style={styles.secondaryButton}>
            <AppText style={styles.secondaryLabel}>{ConnectionMessages.SHOW_TICKETS}</AppText>
          </Pressable>
        </View>

        <AppText style={styles.caption}>{ConnectionMessages.TICKETS_KEPT}</AppText>
      </View>
    </SafeAreaView>
  );
}
