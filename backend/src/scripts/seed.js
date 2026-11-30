// 数据库初始化与种子数据导入脚本
// 用法：npm run seed
// 执行前请先在 MySQL 中创建好连接所需账号，并在 .env 中配置 DB_* 信息
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import mysql from 'mysql2/promise'
import 'dotenv/config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const seedFile = path.join(__dirname, '..', 'data', 'complianceDocs.json')

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true,
  charset: 'utf8mb4',
  // 云数据库（TiDB Cloud 等）要求 TLS 加密连接
  ...(process.env.DB_SSL === 'true'
    ? { ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true } }
    : {}),
}

async function main() {
  const docs = JSON.parse(fs.readFileSync(seedFile, 'utf8'))
  console.log(`读取到种子数据 ${docs.length} 条`)

  // 1. 先连接 MySQL（不指定数据库），执行建库建表语句
  const conn = await mysql.createConnection(dbConfig)
  const schema = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8')
  await conn.query(schema)
  console.log('数据库与数据表结构已就绪')

  await conn.query(`USE ${process.env.DB_NAME || 'zijin_compliance'}`)

  // 2. 清空旧数据（种子脚本可重复执行）
  await conn.query('DELETE FROM document_keywords')
  await conn.query('DELETE FROM keywords')
  await conn.query('DELETE FROM documents')

  // 3. 写入主表
  for (const doc of docs) {
    const ar = doc.analysisResult || {}
    await conn.query(
      `INSERT INTO documents
        (id, title, source_type, region, country, business_stage, category, risk_level,
         summary, excerpt, analysis, main_topic, compliance_points, risk_reason, suggestion,
         source_name, source_url, publish_date, collect_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        doc.id,
        doc.title,
        doc.sourceType || '',
        doc.region || '',
        doc.country || '',
        doc.businessStage || '',
        doc.category || '',
        doc.riskLevel || '中',
        doc.summary || '',
        doc.excerpt || '',
        doc.analysis || '',
        ar.mainTopic || '',
        JSON.stringify(ar.compliancePoints || []),
        ar.riskReason || '',
        ar.suggestion || '',
        doc.sourceName || '',
        doc.sourceUrl || '',
        doc.publishDate || null,
        doc.collectDate || null,
      ],
    )
  }
  console.log(`主表写入 ${docs.length} 条合规文本`)

  // 4. 写入关键词与关联关系
  const keywordMap = new Map() // name -> id
  for (const doc of docs) {
    for (const name of doc.keywords || []) {
      if (!keywordMap.has(name)) {
        const [res] = await conn.query('INSERT INTO keywords (name) VALUES (?)', [name])
        keywordMap.set(name, res.insertId)
      }
      await conn.query(
        'INSERT IGNORE INTO document_keywords (document_id, keyword_id) VALUES (?, ?)',
        [doc.id, keywordMap.get(name)],
      )
    }
  }
  console.log(`关键词写入 ${keywordMap.size} 个，关联关系已建立`)

  await conn.end()
  console.log('种子数据导入完成 ✔')
}

main().catch((err) => {
  console.error('种子数据导入失败：', err.message)
  process.exit(1)
})
