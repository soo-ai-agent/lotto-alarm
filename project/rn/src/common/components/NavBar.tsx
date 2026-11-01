import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { AppMessages } from '../enums/messages';
import { navBarStyles } from './NavBar.styles';

interface NavBarProps {
  title: string;
  onBack: () => void;
}

export function NavBar({ title, onBack }: NavBarProps): React.ReactElement {
  const styles = useStyles(navBarStyles);

  return (
    <View style={styles.bar}>
      <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel={AppMessages.BACK}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
        <AppText allowFontScaling={false} style={styles.backLabel}>‹</AppText>
      </Pressable>
      <AppText maxFontSizeMultiplier={1.5} style={styles.title}>{title}</AppText>
    </View>
  );
}
