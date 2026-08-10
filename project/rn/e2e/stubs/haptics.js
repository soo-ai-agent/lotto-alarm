/** 웹에는 햅틱이 없다. 호출 시점만 기록해 E2E 에서 확인할 수 있게 한다 */
const NotificationFeedbackType = { Success: 'success', Warning: 'warning', Error: 'error' };

async function notificationAsync(type) {
  if (typeof window !== 'undefined') {
    window.__hapticCalls = (window.__hapticCalls || []).concat(type);
  }
}

module.exports = { NotificationFeedbackType, notificationAsync };
