import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { useStyles } from '../../common/design/useStyles';
import { useManualEntry, type ManualEntryView } from '../hooks/useManualEntry';
import { manualStyles } from './Manual.styles';
import { ManualEntryMessages } from '../enums/messages';
import { ManualRoundHeader } from '../components/ManualRoundHeader';
import { GameTabs } from '../components/GameTabs';
import { NumberSlots } from '../components/NumberSlots';
import { PickModeChips } from '../components/PickModeChips';
import { NumberPad } from '../components/NumberPad';
import { RoundPickerSheet } from '../components/RoundPickerSheet';

export default function ManualEntryScreen(): React.ReactElement {
  const view: ManualEntryView = useManualEntry();
  const styles = useStyles(manualStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={ManualEntryMessages.TITLE} onBack={view.onBack} />

      <ScrollView contentContainerStyle={styles.scroll}>
        <ManualRoundHeader {...view.roundHeader} />
        <GameTabs {...view.gameTabs} />
        <NumberSlots {...view.numberSlots} />
        <PickModeChips chips={view.pickModes} />
        <View style={styles.band} />
        <NumberPad {...view.numberPad} />
      </ScrollView>

      <Pressable onPress={view.saveButton.onSave} style={styles.ctaWrap}>
        <View style={styles.cta(view.saveButton.isSavable)}>
          <AppText style={styles.ctaLabel(view.saveButton.isSavable)}>{view.saveButton.label}</AppText>
        </View>
      </Pressable>

      <RoundPickerSheet {...view.roundPicker} />
    </SafeAreaView>
  );
}
