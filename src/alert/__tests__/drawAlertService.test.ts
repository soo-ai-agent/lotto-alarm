import { disableDrawAlert, enableDrawAlert, loadAlertPermission } from '../services/drawAlertService';
import { AlertPermission } from '../enums/alert';
import { DRAW_ALERT_TIME } from '../../common/lib/round';
import { getDatabase } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';

jest.mock('../api/drawAlert', () => ({
  readPermission: jest.fn(),
  requestPermission: jest.fn(),
  requestExactAlarm: jest.fn(() => Promise.resolve()),
  scheduleWeeklyAlert: jest.fn(() => Promise.resolve()),
  hasScheduledAlert: jest.fn(() => Promise.resolve(false)),
  cancelWeeklyAlert: jest.fn(() => Promise.resolve()),
}));

const api = jest.requireMock('../api/drawAlert');

beforeEach(async () => {
  jest.clearAllMocks();
  const database: SQLiteDatabase = await getDatabase();
  await database.execAsync('DELETE FROM settings;');
});

describe('loadAlertPermission', () => {
  it('허용됐으면 GRANTED', async () => {
    api.readPermission.mockResolvedValue({ granted: true, canAskAgain: false });
    expect(await loadAlertPermission()).toBe(AlertPermission.GRANTED);
  });

  it('아직 묻지 않았으면 UNDETERMINED', async () => {
    api.readPermission.mockResolvedValue({ granted: false, canAskAgain: true });
    expect(await loadAlertPermission()).toBe(AlertPermission.UNDETERMINED);
  });

  it('거부해서 다시 물을 수 없으면 DENIED', async () => {
    api.readPermission.mockResolvedValue({ granted: false, canAskAgain: false });
    expect(await loadAlertPermission()).toBe(AlertPermission.DENIED);
  });
});

describe('enableDrawAlert', () => {
  it('허용되면 토요일 추첨 뒤 시각으로 주간 예약을 건다', async () => {
    api.requestPermission.mockResolvedValue({ granted: true, canAskAgain: false });

    expect(await enableDrawAlert()).toBe(AlertPermission.GRANTED);
    expect(api.scheduleWeeklyAlert).toHaveBeenCalledTimes(1);
    expect(api.scheduleWeeklyAlert.mock.calls[0][0]).toMatchObject({
      weekday: DRAW_ALERT_TIME.weekday,
      hour: DRAW_ALERT_TIME.hour,
      minute: DRAW_ALERT_TIME.minute,
    });
  });

  it('정확한 알람 설정에서 돌아온 뒤에 예약한다 — 먼저 예약하면 미뤄지는 알람으로 걸린다', async () => {
    api.requestPermission.mockResolvedValue({ granted: true, canAskAgain: false });

    await enableDrawAlert();
    const exactAlarmOrder: number = api.requestExactAlarm.mock.invocationCallOrder[0];
    expect(exactAlarmOrder).toBeLessThan(api.scheduleWeeklyAlert.mock.invocationCallOrder[0]);
  });

  it('정확한 알람 설정 화면은 처음 켤 때 한 번만 연다', async () => {
    api.requestPermission.mockResolvedValue({ granted: true, canAskAgain: false });

    await enableDrawAlert();
    await enableDrawAlert();
    expect(api.requestExactAlarm).toHaveBeenCalledTimes(1);
    expect(api.scheduleWeeklyAlert).toHaveBeenCalledTimes(2);
  });

  it('거부되면 예약하지 않는다', async () => {
    api.requestPermission.mockResolvedValue({ granted: false, canAskAgain: false });

    expect(await enableDrawAlert()).toBe(AlertPermission.DENIED);
    expect(api.scheduleWeeklyAlert).not.toHaveBeenCalled();
  });
});

describe('disableDrawAlert', () => {
  it('주간 예약을 지운다', async () => {
    await disableDrawAlert();
    expect(api.cancelWeeklyAlert).toHaveBeenCalledTimes(1);
  });
});
