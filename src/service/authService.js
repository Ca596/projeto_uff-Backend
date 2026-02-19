import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";

const SECRET = "super_secret";

export async function register(name, email, password) {
  const hash = await bcrypt.hash(password, 12);

  await db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, hash]
  );
}

export async function login(email, password) {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (!rows.length) throw new Error("Usuário não encontrado");

  const user = rows[0];
  const valid = await bcrypt.compare(password, user.password);

  if (!valid) throw new Error("Senha inválida");

  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "1d" });

  return { token, user };
}
