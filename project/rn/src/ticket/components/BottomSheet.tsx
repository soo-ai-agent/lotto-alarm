import React from 'react';
import { Modal, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { bottomSheetStyles } from './BottomSheet.styles';

interface BottomSheetProps {
  isVisible: boolean;
  title: string;
  body: string;
  children: React.ReactNode;
}

/** 아래에서 올라오는 확인 시트 — 제목·설명 아래에 각 시트의 내용과 버튼이 온다 */
export function BottomSheet({ isVisible, title, body, children }: BottomSheetProps): React.ReactElement {
  const styles = useStyles(bottomSheetStyles);

  return (
    <Modal visible={isVisible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <AppText style={styles.title}>{title}</AppText>
          <AppText style={styles.body}>{body}</AppText>
          {children}
        </View>
      </View>
    </Modal>
  );
}
