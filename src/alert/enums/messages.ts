export enum DrawAlertMessages {
  NOTIFICATION_TITLE = '동행복권 로또 추첨이 끝났어요',
  NOTIFICATION_BODY = '눌러서 이번 회차 결과를 확인하세요',
}

/** 첫 용지를 저장한 직후, 저장 확인을 겸해 알림을 받을지 묻는다 */
export enum AlertAskMessages {
  TITLE = '저장했어요',
  BODY = '추첨 결과를 알려 드릴까요?\n토요일 오후 8시 45분에 알려 드려요.',
  ALLOW = '알림 받기',
  DECLINE = '괜찮아요',
}
