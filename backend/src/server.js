import 'dotenv/config'
import { testConnection } from './config/db.js'
import app from './app.js'

const PORT = process.env.PORT || 3001

app.listen(PORT, async () => {
  console.log(`后端服务已启动：http://127.0.0.1:${PORT}`)
  try {
    const ok = await testConnection()
    console.log(ok ? 'MySQL 数据库连接成功 ✔' : 'MySQL 连接异常')
  } catch (err) {
    console.error('MySQL 连接失败：', err.message)
  }
})
