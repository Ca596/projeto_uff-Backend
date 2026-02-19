import mysql from "mysql2/promise";

export const db = await mysql.createPool({
  host: "127.0.0.1",
  port: 3307,
  user: "root",
  password: "root",
  database: "projeto_uff",
  waitForConnections: true,
});
