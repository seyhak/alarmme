import { SQLiteDatabase } from "expo-sqlite";

export type AlarmDB = {
  id: number;
  name: string | null;
  time: string;
  repeats: string;
  type: string | null;
  is_active: boolean;
}

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const DATABASE_VERSION = 1;
  let { user_version: currentDbVersion } = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version'
  );
  if (currentDbVersion >= DATABASE_VERSION) {
    return;
  }
  if (currentDbVersion === 0) {
    await db.execAsync(`
    PRAGMA journal_mode = 'wal';
    CREATE TABLE alarms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NULL,
      time TEXT NOT NULL,
      repeats TEXT NOT NULL DEFAULT '[]',
      type TEXT NULL,
      is_active BOOLEAN NOT NULL DEFAULT 1
    );
    `);
    await db.runAsync('INSERT INTO alarms (name, time, repeats, type, is_active) VALUES (?, ?, ?, ?, ?)', 'hello', '08:00', '[]', 'default', 1);
    // await db.runAsync('INSERT INTO alarms (name, time, repeats, type, is_active) VALUES (?, ?, ?, ?, ?)', 'world', '09:00', '[]', 'default', 1);
    currentDbVersion = 1;
  }
  // if (currentDbVersion === 1) {
  //   Add more migrations
  // }
  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}