export enum CameraResultMessages {
  PERMISSION_REQUIRED = '카메라 권한이 필요해요',
  GUIDE = '용지 하단의 QR 코드를 비춰주세요',
  GUIDE_SUB = '인식되면 자동으로 등록됩니다',
  MANUAL_ENTRY = '번호 직접 입력',
  ALLOW = '허용하기',
  NOT_A_TICKET = '로또 용지의 QR이 아니에요',
  FUTURE_ROUND = '아직 판매되지 않은 회차의 코드예요',
  UNPARSED_CODE_TITLE = '읽은 값',
}

export enum ScanSheetMessages {
  RESCAN = '다시 스캔',
  SAVE = '저장하기',
  OPEN_EXISTING = '기존 용지 보기',
  CLOSE = '닫기',
  CONFIRM_TITLE = '{round}회 용지를 저장할까요?',
  CONFIRM_META = '{gameCount}게임 · {price} · 추첨일 {drawDate} (토)',
  DUPLICATED_META = '{round}회 · {registeredDate}에 등록했습니다',
}
