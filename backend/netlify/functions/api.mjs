// Netlify Function 入口：用 serverless-http 适配 Express 应用
// 访问 /api/xxx 时经 netlify.toml 重写到该函数，event.path 保持 /api/xxx
import serverless from 'serverless-http'
import app from '../../src/app.js'

export const handler = serverless(app)
