import mysql from 'mysql2/promise'
import 'dotenv/config'

// 数据库连接池：全局复用，避免每次请求新建连接
export const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'zijin_compliance',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  // 让返回的 JSON 字段保持字符串，避免日期被自动格式改写
  dateStrings: true,
  // 云数据库（TiDB Cloud 等）要求 TLS 加密连接，本地 MySQL 不需要，用环境变量控制
  ...(process.env.DB_SSL === 'true'
    ? { ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true } }
    : {}),
})

// 启动时做一次连通性检测，便于在日志里快速发现数据库未启动等问题
export async function testConnection() {
  const conn = await pool.getConnection()
  try {
    const [rows] = await conn.query('SELECT 1 AS ok')
    return rows[0].ok === 1
  } finally {
    conn.release()
  }
}
