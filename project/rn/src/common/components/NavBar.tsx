import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { navBarStyles } from './NavBar.styles';

interface NavBarProps {
  title: string;
  onBack: () => void;
}

export function NavBar({ title, onBack }: NavBarProps): React.ReactElement {
  const styles = useStyles(navBarStyles);

  return (
    <View style={styles.bar}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <AppText style={styles.backLabel}>‹</AppText>
      </Pressable>
      <AppText style={styles.title}>{title}</AppText>
    </View>
  );
}
