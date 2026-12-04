import dotenv from "dotenv"
import mysql from "mysql2/promise";
dotenv.config()

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: Number(process.env.DB_PORT || 3306),
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
})
try {
  const connection = await db.getConnection();
  console.log("connected to database");
  connection.release();
} catch (err) {
  console.log("db error :", err);
}
export default db;
