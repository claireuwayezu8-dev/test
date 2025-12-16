import mysql from "mysql2";

export const pool = mysql
  .createPool({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "backerie",
  })
  .promise();

(async () => {
  try {
    const conn = await pool.getConnection();
    conn.release();
    console.log("database connected");
  } catch (err) {
    console.log("database connection failed", err?.message || err);
  }
})();
