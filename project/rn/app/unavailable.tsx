import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUnavailable } from '../src/hooks/useUnavailable';
import { useTheme } from '../src/design/useTheme';
import { unavailableStyles } from '../src/components/unavailable/Unavailable.styles';
import { ConnectionMessages } from '../src/enums/messages';

export default function UnavailableScreen(): React.ReactElement {
  const view = useUnavailable();
  const styles = unavailableStyles(useTheme());

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onShowMyNumbers} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.icon}>
          <View style={styles.iconBar} />
        </View>
        <Text style={styles.title}>{ConnectionMessages.TITLE}</Text>
        <Text style={styles.description}>{ConnectionMessages.BODY}</Text>

        <View style={styles.actions}>
          <Pressable onPress={view.onRetry} disabled={view.isRetrying} style={styles.retryButton}>
            <Text style={styles.retryLabel}>{ConnectionMessages.RETRY}</Text>
          </Pressable>
          <Pressable onPress={view.onShowMyNumbers} style={styles.secondaryButton}>
            <Text style={styles.secondaryLabel}>{ConnectionMessages.SHOW_MY_NUMBERS}</Text>
          </Pressable>
        </View>

        <Text style={styles.caption}>{ConnectionMessages.TICKETS_KEPT}</Text>
      </View>
    </SafeAreaView>
  );
}
