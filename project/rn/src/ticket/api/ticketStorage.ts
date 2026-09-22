import { fromNumberColumn, getDatabase, toNumberColumn } from '../../common/api/database';
import type { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Game, Ticket } from '../../common/types/lotto';

interface TicketRow {
  id: string;
  round: number;
  registered_at: string;
  source: string;
}

interface GameRow {
  ticket_id: string;
  position: number;
  label: string;
  mode: string;
  numbers: string;
}

/** 최근 회차·최근 등록 순. 게임은 한 번에 읽어 티켓별로 나눈다 */
export async function readTickets(): Promise<Ticket[]> {
  const database = await getDatabase();
  const ticketRows = await database.getAllAsync<TicketRow>(
    'SELECT id, round, registered_at, source FROM tickets ORDER BY round DESC, registered_at DESC',
  );
  const gameRows = await database.getAllAsync<GameRow>(
    'SELECT ticket_id, position, label, mode, numbers FROM games ORDER BY position',
  );

  return ticketRows.map((row) => ({
    id: row.id,
    round: row.round,
    registeredAt: row.registered_at,
    // 저장할 때 enum 값만 넣으므로 되읽은 문자열도 enum 값이다
    source: row.source as TicketSource,
    games: gameRows.filter((game) => game.ticket_id === row.id).map(toGame),
  }));
}

export async function insertTicket(ticket: Ticket): Promise<void> {
  const database = await getDatabase();
  await database.withTransactionAsync(async () => {
    await database.runAsync(
      'INSERT INTO tickets (id, round, registered_at, source) VALUES (?, ?, ?, ?)',
      ticket.id,
      ticket.round,
      ticket.registeredAt,
      ticket.source,
    );
    for (const [position, game] of ticket.games.entries()) {
      await database.runAsync(
        'INSERT INTO games (ticket_id, position, label, mode, numbers) VALUES (?, ?, ?, ?, ?)',
        ticket.id,
        position,
        game.label,
        game.mode,
        toNumberColumn(game.numbers),
      );
    }
  });
}

/** 게임은 외래키 ON DELETE CASCADE 로 함께 지워진다 */
export async function deleteTicket(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM tickets WHERE id = ?', id);
}

function toGame(row: GameRow): Game {
  return {
    // 저장할 때 enum 값만 넣으므로 되읽은 문자열도 enum 값이다
    label: row.label as GameLabel,
    mode: row.mode as PickMode,
    numbers: fromNumberColumn(row.numbers),
  };
}
