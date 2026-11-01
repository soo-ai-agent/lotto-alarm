import React from 'react';
import { Modal, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { bottomSheetStyles } from './BottomSheet.styles';

interface BottomSheetProps {
  isVisible: boolean;
  title: string;
  body: string;
  children: React.ReactNode;
  onClose: () => void;
}

/** 아래에서 올라오는 확인 시트 — 제목·설명 아래에 각 시트의 내용과 버튼이 온다 */
export function BottomSheet({ isVisible, title, body, children, onClose }: BottomSheetProps): React.ReactElement {
  const styles = useStyles(bottomSheetStyles);
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[styles.overlay, { paddingTop: insets.top }]}>
        <ScrollView style={styles.container} contentContainerStyle={styles.sheet(insets.bottom)} bounces={false}
          accessibilityViewIsModal onAccessibilityEscape={onClose}>
          <AppText accessibilityRole="header" style={styles.title}>{title}</AppText>
          <AppText style={styles.body}>{body}</AppText>
          {children}
        </ScrollView>
      </View>
    </Modal>
  );
}
