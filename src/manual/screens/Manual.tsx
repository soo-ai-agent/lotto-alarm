import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { Button } from '../../common/components/Button';
import { NavBar } from '../../common/components/NavBar';
import { SegmentedControl } from '../../common/components/SegmentedControl';
import { useStyles } from '../../common/design/useStyles';
import { ButtonKind } from '../../common/enums/button';
import { useManualEntry, type ManualEntryView } from '../hooks/useManualEntry';
import { manualStyles } from './Manual.styles';
import { ManualEntryMessages } from '../enums/messages';
import { GameTabs } from '../components/GameTabs';
import { NumberSlots } from '../components/NumberSlots';
import { NumberPad } from '../components/NumberPad';
import { RoundNav } from '../../round/components/RoundNav';
import { RoundSelectSheet } from '../../round/components/RoundSelectSheet';
import { AlertAskSheet } from '../../alert/components/AlertAskSheet';

export default function ManualEntryScreen(): React.ReactElement {
  const view: ManualEntryView = useManualEntry();
  const styles = useStyles(manualStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={ManualEntryMessages.TITLE} onBack={view.onBack} />

      <ScrollView contentContainerStyle={styles.scroll}>
        <RoundNav {...view.roundNav} />
        <View style={styles.body}>
          <GameTabs {...view.gameTabs} />
          <NumberSlots {...view.numberSlots} />
          <View style={styles.gameOptions}>
            <View style={styles.pickModes}>
              <SegmentedControl options={view.pickModes} accessibilityLabel={ManualEntryMessages.PICK_MODE_LABEL} />
            </View>
            <Pressable onPress={view.onRemoveGame} accessibilityRole="button" style={styles.removeButton}>
              <AppText style={styles.removeLabel}>{ManualEntryMessages.REMOVE_GAME}</AppText>
            </Pressable>
          </View>
          <NumberPad {...view.numberPad} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <AppText accessibilityLiveRegion="polite" style={styles.hint}>{view.hint}</AppText>
        <Button
          label={ManualEntryMessages.SAVE}
          kind={ButtonKind.PRIMARY}
          onPress={view.onSave}
          disabled={!view.isSavable}
        />
      </View>

      <RoundSelectSheet {...view.roundSelectSheet} />
      <AlertAskSheet {...view.alertAsk} />
    </SafeAreaView>
  );
}
