import { fromNumberColumn, getDatabase, runInTransaction, toNumberColumn } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';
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
  label: string;
  mode: string;
  numbers: string;
}

export async function readTickets(): Promise<Ticket[]> {
  const database: SQLiteDatabase = await getDatabase();
  const ticketRows: TicketRow[] = await database.getAllAsync(
    'SELECT id, round, registered_at, source FROM tickets ORDER BY round DESC, registered_at DESC',
  );
  const gameRows: GameRow[] = await database.getAllAsync(
    'SELECT ticket_id, label, mode, numbers FROM games ORDER BY position',
  );

  return ticketRows.map((ticketRow) => ({
    id: ticketRow.id,
    round: ticketRow.round,
    registeredAt: ticketRow.registered_at,
    // 저장할 때 enum 값만 넣으므로 되읽은 문자열도 enum 값이다
    source: ticketRow.source as TicketSource,
    games: gameRows.filter((gameRow) => gameRow.ticket_id === ticketRow.id).map(toGame),
  }));
}

export function insertTicket(ticket: Ticket): Promise<void> {
  return runInTransaction(async (database) => {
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

export async function deleteTicket(id: string): Promise<void> {
  const database: SQLiteDatabase = await getDatabase();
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
