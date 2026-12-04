import db from "../config/db.js";
import bcrypt from "bcryptjs";
export const findByEmail = async (email) => {
  const query = "select * from users where email=?";
  const [result] = await db.execute(query, [email]);
  return result;
};
export async function fidnByUsername(username) {
  const query = "select * from users where name=?";
  const [result] = await db.execute(query, [username]);
  return result;
}
export async function createUser(name, email, password) {
  const query = "insert into users(name,email,password)values(?,?,?)";
  const [result] = await db.execute(query, [name, email, password]);
  return result;
}
export async function findById(id) {
  const query = "select * from users where id=?";
  const [result] = await db.execute(query, [id]);
  return result;
}
export async function tokenBlackList(token) {
  const query = "insert into tokenblacklist(token)values(?)";
  const [result] = await db.query(query, [token]);
  return result;
}
export const findBlackListedToken = async (token) => {
  const hashToken = await bcrypt.hash(token, 10);
  const query = "select * from tokenblacklist where token=?";
  const [result] = await db.execute(query, [hashToken]);
  return result;
};
