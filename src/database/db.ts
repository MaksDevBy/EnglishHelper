// src/database/db.ts
import * as SQLite from 'expo-sqlite';


export let db: SQLite.SQLiteDatabase;

export async function initDB() {

  if (db) return db;

  db = await SQLite.openDatabaseAsync('dictionary');

  // Выполняем несколько SQL-команд сразу
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );

--     DELETE FROM categories;

--     INSERT INTO categories (name) VALUES ('test1');
--     INSERT INTO categories (name) VALUES ('test2');

    CREATE TABLE IF NOT EXISTS words (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      word TEXT NOT NULL,
      translation TEXT NOT NULL,
      category_id INTEGER,
      FOREIGN KEY(category_id) REFERENCES categories(id)
    );

--     DELETE FROM words;
    

--     INSERT INTO words (word, translation, category_id) VALUES ('test1','trans1',1);
--     INSERT INTO words (word, translation, category_id) VALUES ('test2','trans2',2);
--     INSERT INTO words (word, translation, category_id) VALUES ('test3','trans3',1);

    CREATE TABLE IF NOT EXISTS rules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL
    );
  `);
  return db;
}
