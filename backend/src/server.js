import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { testConnection, pool } from './config/db.js'
import docsRouter from './routes/docs.js'
import statsRouter from './routes/stats.js'
import keywordsRouter from './routes/keywords.js'

const app = express()
const PORT = process.env.PORT || 3001

const corsOrigin = process.env.CORS_ORIGIN || '*'
app.use(
  cors({
    origin: corsOrigin === '*' ? true : corsOrigin.split(',').map((s) => s.trim()),
  }),
)
app.use(express.json())

// 健康检查：部署后可直接访问确认后端与数据库是否在线
app.get('/api/health', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok')
    res.json({
      code: 0,
      data: {
        status: 'ok',
        db: rows[0].ok === 1 ? 'connected' : 'unknown',
        service: 'zijin-compliance-backend',
        time: new Date().toISOString(),
      },
    })
  } catch (err) {
    res.status(500).json({
      code: 500,
      message: `数据库连接异常：${err.message}`,
      data: { status: 'error', db: 'disconnected' },
    })
  }
})

app.use('/api/docs', docsRouter)
app.use('/api/stats', statsRouter)
app.use('/api/keywords', keywordsRouter)

// 统一错误处理
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ code: 500, message: '服务器内部错误' })
})

app.listen(PORT, async () => {
  console.log(`后端服务已启动：http://127.0.0.1:${PORT}`)
  try {
    const ok = await testConnection()
    console.log(ok ? 'MySQL 数据库连接成功 ✔' : 'MySQL 连接异常')
  } catch (err) {
    console.error('MySQL 连接失败：', err.message)
  }
})
