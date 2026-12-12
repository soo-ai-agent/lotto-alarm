import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { useStyles } from '../design/useStyles';
import { IconName } from '../enums/icon';
import { NavMessages } from '../enums/messages';
import { navBarStyles } from './NavBar.styles';

interface NavBarProps {
  title: string;
  onBack: () => void;
}

/** 하위 화면의 바 — 뒤로 + 제목 */
export function NavBar({ title, onBack }: NavBarProps): React.ReactElement {
  const styles = useStyles(navBarStyles);

  return (
    <View style={styles.bar}>
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel={NavMessages.BACK}
        style={styles.backButton}
      >
        <Icon name={IconName.CHEVRON_LEFT} size={styles.backIconSize} color={styles.backIconColor} />
      </Pressable>
      <AppText style={styles.title}>{title}</AppText>
    </View>
  );
}
