import * as SQLite from 'expo-sqlite';

export type Note = { id: number; title: string; createdAt: string };
let db: SQLite.SQLiteDatabase | null = null;

export async function initDatabase() {
  if (!db) db = await SQLite.openDatabaseAsync('campus-connect.db');
  // SQLite is used for structured note records that need insert, list, and delete operations.
  await db.execAsync(`CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );`);
}

function database() {
  if (!db) throw new Error('Notes database has not been initialized.');
  return db;
}

export async function addNote(title: string) {
  // Parameterized values prevent note text from being interpreted as SQL code.
  await database().runAsync('INSERT INTO notes (title, createdAt) VALUES (?, ?)', title, new Date().toISOString());
}

export async function listNotes(): Promise<Note[]> {
  // Query returns structured rows from the local SQLite database.
  return database().getAllAsync<Note>('SELECT id, title, createdAt FROM notes ORDER BY id DESC');
}

export async function deleteNote(id: number) {
  // The ID is passed as a parameter rather than joined into the SQL statement.
  await database().runAsync('DELETE FROM notes WHERE id = ?', id);
}

export async function clearNotes() {
  await database().runAsync('DELETE FROM notes');
}