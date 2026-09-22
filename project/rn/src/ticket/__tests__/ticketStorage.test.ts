import { deleteTicket, insertTicket, readTickets } from '../api/ticketStorage';
import { readDraws, upsertDraws } from '../../draw/api/drawStorage';
import { readOnboardingDone, writeOnboardingDone } from '../../onboarding/api/onboardingStorage';
import { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Ticket } from '../../common/types/lotto';

/**
 * 내장 DB 왕복. jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 쓰므로
 * 앱이 거는 스키마·SQL·트랜잭션이 그대로 실행된다.
 */
const ticket: Ticket = {
  id: '1237-1',
  round: 1237,
  registeredAt: '2026-08-10T03:00:00.000Z',
  source: TicketSource.QR,
  games: [
    { label: GameLabel.A, mode: PickMode.AUTO, numbers: [3, 11, 17, 26, 34, 42] },
    { label: GameLabel.B, mode: PickMode.MANUAL, numbers: [1, 2, 3, 4, 5, 6] },
  ],
};

describe('티켓 저장', () => {
  it('넣은 그대로 되읽는다', async () => {
    await insertTicket(ticket);
    const [read] = await readTickets();
    expect(read).toEqual(ticket);
  });

  it('지우면 게임까지 함께 사라진다', async () => {
    await deleteTicket(ticket.id);
    expect(await readTickets()).toEqual([]);
  });
});

describe('회차 저장', () => {
  it('같은 회차를 다시 저장하면 덮어쓴다', async () => {
    await upsertDraws([{ round: 1236, drawDate: '2026-08-08', numbers: [12, 18, 21, 29, 34, 38], bonus: 10 }]);
    await upsertDraws([{ round: 1236, drawDate: '2026-08-08', numbers: [1, 2, 3, 4, 5, 6], bonus: 7 }]);

    const draws = await readDraws();
    expect(Object.keys(draws)).toHaveLength(1);
    expect(draws[1236]).toEqual({ round: 1236, drawDate: '2026-08-08', numbers: [1, 2, 3, 4, 5, 6], bonus: 7 });
  });
});

describe('온보딩 표시', () => {
  it('저장하기 전에는 아직 안 본 것으로 본다', async () => {
    expect(await readOnboardingDone()).toBe(false);
  });

  it('저장한 뒤에는 다시 보여주지 않는다', async () => {
    await writeOnboardingDone();
    expect(await readOnboardingDone()).toBe(true);
    // 두 번 저장해도 키가 하나뿐이라 깨지지 않는다
    await writeOnboardingDone();
    expect(await readOnboardingDone()).toBe(true);
  });
});
