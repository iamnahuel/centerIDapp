import * as SQLite from "expo-sqlite";
let db;

//Creamos una base de datos SQLite para guardad datos de la sesion y poder persistir la sesion iniciada

//abrir base de datos
export const initDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("centerid.db");
  }
};

export const initSessionTable = async () => {
  await initDB();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS session (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      localId TEXT,
      email TEXT
    );
  `);
};

//guardar sesion
export const saveSession = async (localId, email) => {
  await initDB();
  await db.runAsync("DELETE FROM session;");
  await db.runAsync("INSERT INTO session (localId, email) VALUES (?, ?);", [
    localId,
    email,
  ]);
};

//obtener sesion
export const getSession = async () => {
  await initDB();
  const result = await db.getAllAsync("SELECT * FROM session LIMIT 1;");
  console.log("Obteniendo datos de DB", result);
  return result.length > 0 ? result[0] : null;
};

//limpiar sesion
export const clearSession = async () => {
  await initDB();
  await db.runAsync("DELETE FROM session;");
};
