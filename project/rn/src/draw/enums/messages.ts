export enum DrawResultMessages {
  FETCH_FAILED = '결과를 확인하지 못했어요',
  RETRY = '다시 시도',
  WAITING_DRAW = '추첨 대기',
  CHECKING = '확인 중',
  CHECKING_ROW = '···',
  DONE = '결과 확인됨',
  NOT_REGISTERED = '미등록',
  NO_MATCH = '낙첨',
}

export enum RoundLookupMessages {
  TITLE = '회차별 당첨번호',
  GUIDE = '보고 싶은 회차를 누르세요',
}

export enum DrawAlertMessages {
  TITLE = '추첨 결과 알림',
  BODY = '토요일 추첨이 끝나면 알려드릴게요. 알림을 누르면 결과를 확인합니다.',
  ALLOW = '알림 받기',
  LATER = '나중에',
  ON = '알림 켜짐',
  OFF = '알림 꺼짐',
  DENIED_GUIDE = '기기 설정에서 알림을 켜주세요',
  /** 예약된 알림에 뜨는 문구. 결과는 앱을 열어야 판정한다 */
  NOTIFICATION_TITLE = '추첨이 끝났어요',
  NOTIFICATION_BODY = '눌러서 이번 회차 결과를 확인하세요',
}

export enum ConnectionMessages {
  TITLE = '결과를 불러오지 못했어요',
  BODY = '추첨 결과 서버에 연결하지 못했습니다.\n네트워크를 확인한 뒤 다시 시도해 주세요.',
  RETRY = '다시 시도',
  SHOW_MY_NUMBERS = '내 번호만 보기',
  TICKETS_KEPT = '등록한 용지는 기기에 그대로 있습니다',
}

export enum CelebrationMessages {
  WON = '당첨됐어요',
  CHECK_AT_STORE = '당첨금은 판매점·은행에서 확인하세요',
  RECORDED = '기록에 남겼어요',
  DISMISS = '화면을 눌러 닫기',
}
