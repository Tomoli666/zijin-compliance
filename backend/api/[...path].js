// Vercel Serverless Function 入口
// 通过 catch-all 路由承接 /api/* 的全部请求，直接交给 Express 应用处理
import app from '../src/app.js'

export default app
