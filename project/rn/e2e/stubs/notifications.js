/**
 * 웹에는 로컬 알림 예약이 없다. 권한 요청은 늘 허용으로 답하고,
 * 예약은 메모리에만 들고 있어 켜기·끄기 흐름이 화면에서 끝까지 돌게 한다.
 */
const SchedulableTriggerInputTypes = { WEEKLY: 'weekly' };

let isGranted = false;
let scheduled = [];

function toPermission() {
  return { granted: isGranted, canAskAgain: !isGranted, status: isGranted ? 'granted' : 'undetermined' };
}

module.exports = {
  SchedulableTriggerInputTypes,
  setNotificationHandler: () => undefined,
  getPermissionsAsync: async () => toPermission(),
  requestPermissionsAsync: async () => {
    isGranted = true;
    return toPermission();
  },
  scheduleNotificationAsync: async (request) => {
    scheduled = scheduled.filter((item) => item.identifier !== request.identifier).concat(request);
    return request.identifier;
  },
  cancelScheduledNotificationAsync: async (identifier) => {
    scheduled = scheduled.filter((item) => item.identifier !== identifier);
  },
  getAllScheduledNotificationsAsync: async () => scheduled,
};
