/**
 * expo-sqlite 는 apple·android 전용이라 웹(E2E)과 jest 에서는 돌지 않는다.
 * 흉내내는 대신 **진짜 SQLite(sql.js — SQLite 를 asm.js 로 컴파일한 것)** 를 얹는다.
 * 앱이 쓰는 스키마·SQL·트랜잭션이 그대로 실행되므로 저장 경로는 실제로 검증된다.
 *
 * 브라우저에서는 매 쓰기마다 DB 를 통째로 localStorage 에 직렬화해 둔다 —
 * 새로고침(앱 재시작)해도 기록이 남는지 확인하기 위해서다. DB 가 몇 KB 라 부담이 없다.
 *
 * metro.config.js 가 EXPO_E2E=1 일 때만 끼우고, jest 는 moduleNameMapper 로 쓴다.
 */
const initSqlJs = require('sql.js/dist/sql-asm.js');

/** e2e/capture.js 가 시나리오를 심을 때도 같은 키를 쓴다 */
const STORAGE_KEY = 'lotto-log/sqlite/v1';

function browserStorage() {
  return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
}

function toBase64(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return typeof btoa === 'function' ? btoa(binary) : Buffer.from(binary, 'binary').toString('base64');
}

function fromBase64(text) {
  const binary = typeof atob === 'function' ? atob(text) : Buffer.from(text, 'base64').toString('binary');
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function toRows(statement, params) {
  if (params.length > 0) statement.bind(params);
  const rows = [];
  while (statement.step()) rows.push(statement.getAsObject());
  statement.free();
  return rows;
}

function wrap(database, save) {
  /**
   * sql.js 의 export() 는 DB 를 닫았다 다시 연다 — 열려 있는 트랜잭션이 사라진다.
   * 그래서 트랜잭션 안에서는 저장을 미루고, 커밋한 뒤 한 번만 쓴다.
   */
  let isInTransaction = false;
  const saveUnlessInTransaction = () => {
    if (!isInTransaction) save();
  };

  return {
    execAsync: async (sql) => {
      database.exec(sql);
      saveUnlessInTransaction();
    },
    runAsync: async (sql, ...params) => {
      database.run(sql, params);
      saveUnlessInTransaction();
      return { changes: database.getRowsModified(), lastInsertRowId: 0 };
    },
    getAllAsync: async (sql, ...params) => toRows(database.prepare(sql), params),
    getFirstAsync: async (sql, ...params) => {
      const rows = toRows(database.prepare(sql), params);
      return rows.length === 0 ? null : rows[0];
    },
    withTransactionAsync: async (task) => {
      database.exec('BEGIN');
      isInTransaction = true;
      try {
        await task();
        database.exec('COMMIT');
      } catch (error) {
        database.exec('ROLLBACK');
        throw error;
      } finally {
        isInTransaction = false;
      }
      save();
    },
    closeAsync: async () => database.close(),
  };
}

let engine = null;

async function openDatabaseAsync() {
  if (engine === null) engine = await initSqlJs();

  const storage = browserStorage();
  const stored = storage === null ? null : storage.getItem(STORAGE_KEY);
  const database = stored === null ? new engine.Database() : new engine.Database(fromBase64(stored));

  const save = () => {
    if (storage !== null) storage.setItem(STORAGE_KEY, toBase64(database.export()));
  };

  // E2E 하네스가 시나리오를 심고 되읽는 창구. 앱이 만든 스키마 위에 그대로 SQL 을 건다
  if (typeof window !== 'undefined') {
    window.__seedDatabase = (sql) => {
      database.exec(sql);
      save();
    };
    window.__queryDatabase = (sql) => toRows(database.prepare(sql), []);
  }

  return wrap(database, save);
}

module.exports = { openDatabaseAsync, STORAGE_KEY };
