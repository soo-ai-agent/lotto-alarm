export enum ScanMessages {
  TITLE = '용지 등록',
  CLOSE = '닫기',
  MANUAL_ENTRY = 'QR이 안 찍히면 번호 직접 입력',
  UNPARSED_CODE_TITLE = '읽은 값',
}

/** 조준틀 아래 안내 두 줄 — 로또 QR 이 아니면 시트 없이 이 안내만 바뀐다 */
export enum ScanGuideMessages {
  AIM = '용지의 QR 코드를 틀 안에 맞춰 주세요\n맞추면 자동으로 찍혀요',
  NOT_A_TICKET = '로또 6/45 QR이 아니에요\n용지 아래쪽의 QR 코드를 맞춰 주세요',
  FUTURE_ROUND = '아직 판매하지 않는 회차의 QR이에요\n용지의 회차를 확인해 주세요',
}

export enum ScanConfirmMessages {
  TITLE = '{round}회 용지예요',
  META = '{drawDate}(토) 추첨 · 게임 {gameCount}개',
  /** 이미 추첨한 회차의 용지 */
  META_DRAWN = '{drawDate}(토) 추첨 · 게임 {gameCount}개 · 저장하면 바로 결과를 확인해요',
  SAVE = '저장',
  RESCAN = '다시 찍기',
}

export enum ScanDuplicatedMessages {
  TITLE = '이미 등록한 용지예요',
  /** source — 'QR로 등록'·'직접 입력으로 등록' */
  META = '{round}회 · {registeredDate}에 {source}했어요',
  OPEN_HOME = '홈에서 보기',
  SCAN_ANOTHER = '다른 용지 찍기',
}

export enum CameraDeniedMessages {
  TITLE = '카메라를 쓸 수 없어요',
  BODY = '용지 QR을 찍으려면 휴대폰 설정에서\n이 앱의 카메라 권한을 켜 주세요',
  OPEN_SETTINGS = '설정 열기',
  MANUAL_ENTRY = '번호 직접 입력',
}
