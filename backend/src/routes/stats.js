import { Router } from 'express'
import { pool } from '../config/db.js'

const router = Router()

// 通用：按某字段分组统计数量
async function groupCount(field) {
  const [rows] = await pool.query(
    `SELECT ${field} AS name, COUNT(*) AS value FROM documents GROUP BY ${field}`,
  )
  return rows
}

// GET /api/stats/overview 首页核心指标
router.get('/overview', async (_req, res) => {
  try {
    const [[totalRow]] = await pool.query('SELECT COUNT(*) AS total FROM documents')
    const [[sourceRow]] = await pool.query(
      'SELECT COUNT(DISTINCT source_type) AS sourceTypes FROM documents',
    )
    const [[policyRow]] = await pool.query(
      `SELECT COUNT(*) AS policies FROM documents
       WHERE source_type LIKE '%政策%' OR source_type = '法律法规'`,
    )
    const [[newsRow]] = await pool.query(
      `SELECT COUNT(*) AS news FROM documents WHERE source_type LIKE '%新闻%'`,
    )
    const [[companyRow]] = await pool.query(
      `SELECT COUNT(*) AS company FROM documents WHERE source_type IN ('企业报告','企业新闻')`,
    )
    const [[highRow]] = await pool.query(
      `SELECT COUNT(*) AS highRisk FROM documents WHERE risk_level = '高'`,
    )
    const [[kwRow]] = await pool.query('SELECT COUNT(*) AS keywords FROM keywords')

    res.json({
      code: 0,
      data: {
        total: totalRow.total,
        sourceTypes: sourceRow.sourceTypes,
        policies: policyRow.policies,
        news: newsRow.news,
        company: companyRow.company,
        keywords: kwRow.keywords,
        highRisk: highRow.highRisk,
      },
    })
  } catch (err) {
    console.error('首页统计失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

// GET /api/stats/analysis 可视化页面所需的全部聚合数据
router.get('/analysis', async (_req, res) => {
  try {
    const [[totalRow]] = await pool.query('SELECT COUNT(*) AS total FROM documents')
    const totalDocs = totalRow.total

    // 按发布月份聚合的风险趋势（近 6 个月，数据不足时按现有月份返回）
    const [trendRows] = await pool.query(
      `SELECT DATE_FORMAT(publish_date, '%Y-%m') AS month,
              SUM(CASE WHEN risk_level = '高' THEN 1 ELSE 0 END) AS high,
              SUM(CASE WHEN risk_level = '中' THEN 1 ELSE 0 END) AS medium,
              SUM(CASE WHEN risk_level = '低' THEN 1 ELSE 0 END) AS low
         FROM documents
        WHERE publish_date IS NOT NULL
        GROUP BY month ORDER BY month ASC`,
    )
    const riskTrendData = trendRows.map((r) => ({
      month: r.month,
      high: Number(r.high),
      medium: Number(r.medium),
      low: Number(r.low),
    }))

    // 政策主题网络：节点按类别聚合，连线为固定关联规则
    const [networkCatRows] = await pool.query(
      `SELECT category, COUNT(*) AS cnt FROM documents GROUP BY category`,
    )
    const networkCategories = networkCatRows.map((r) => r.category)
    const networkNodes = networkCategories.map((name, index) => ({
      id: String(index),
      name,
      x: (index % 4) * 120 + 60,
      y: Math.floor(index / 4) * 100 + 50,
      value: networkCatRows.find((r) => r.category === name).cnt * 10,
    }))
    const networkLinks = [
      { source: '0', target: '1' }, { source: '0', target: '14' }, { source: '1', target: '15' },
      { source: '2', target: '6' }, { source: '3', target: '5' }, { source: '4', target: '11' },
      { source: '5', target: '13' }, { source: '6', target: '8' }, { source: '7', target: '12' },
      { source: '9', target: '10' }, { source: '10', target: '11' }, { source: '12', target: '6' },
    ].filter((link) => networkNodes.some((n) => n.id === link.source) && networkNodes.some((n) => n.id === link.target))
    const categoryNetworkData = { nodes: networkNodes, links: networkLinks }

    // 风险等级分布
    const [riskRows] = await pool.query(
      `SELECT risk_level AS level, COUNT(*) AS value FROM documents GROUP BY risk_level`,
    )
    const riskMap = { high: 0, medium: 0, low: 0 }
    const riskDonut = []
    riskRows.forEach((r) => {
      const count = Number(r.value)
      if (r.level === '高') {
        riskMap.high = count
        riskDonut.push({ name: '高风险', value: count })
      } else if (r.level === '中') {
        riskMap.medium = count
        riskDonut.push({ name: '中风险', value: count })
      } else {
        riskMap.low = count
        riskDonut.push({ name: '低风险', value: count })
      }
    })

    const highMediumRatio = totalDocs
      ? Math.round(((riskMap.high + riskMap.medium) / totalDocs) * 100)
      : 0
    const lowRiskPercent = totalDocs ? Math.round((riskMap.low / totalDocs) * 100) : 0

    const [[catRow]] = await pool.query(
      'SELECT COUNT(DISTINCT category) AS totalCategories FROM documents',
    )
    const [[stageRow]] = await pool.query(
      'SELECT COUNT(DISTINCT business_stage) AS totalStages FROM documents',
    )

    const categoryPieData = await groupCount('category')
    const stageBarData = await groupCount('business_stage')
    const regionBarData = await groupCount('region')

    // 各业务环节风险构成（堆叠条形图）
    const [stageRiskRows] = await pool.query(
      `SELECT business_stage AS stage, risk_level AS level, COUNT(*) AS value
         FROM documents GROUP BY business_stage, risk_level`,
    )
    const stageRiskMap = new Map()
    stageRiskRows.forEach((r) => {
      if (!stageRiskMap.has(r.stage)) {
        stageRiskMap.set(r.stage, { stage: r.stage, high: 0, medium: 0, low: 0, total: 0 })
      }
      const item = stageRiskMap.get(r.stage)
      item.total += Number(r.value)
      if (r.level === '高') item.high = Number(r.value)
      else if (r.level === '中') item.medium = Number(r.value)
      else item.low = Number(r.value)
    })
    const stageRiskData = [...stageRiskMap.values()]

    // 区域风险雷达
    const [radarRows] = await pool.query(
      `SELECT region, risk_level AS level, COUNT(*) AS value
         FROM documents GROUP BY region, risk_level`,
    )
    const radarMap = new Map()
    radarRows.forEach((r) => {
      if (!radarMap.has(r.region)) {
        radarMap.set(r.region, { region: r.region, high: 0, medium: 0, low: 0, total: 0 })
      }
      const item = radarMap.get(r.region)
      item.total += Number(r.value)
      if (r.level === '高') item.high = Number(r.value)
      else if (r.level === '中') item.medium = Number(r.value)
      else item.low = Number(r.value)
    })
    const riskRadarData = [...radarMap.values()]

    // 政策覆盖率：有文档覆盖到的业务环节占比
    const coveredStages = stageBarData.length
    const allStages = [
      '战略规划', '投资设立', '总部布局', '资源开发', '运营管理',
      '供应链管理', '进出口贸易', '跨境结算', '海外贸易',
    ]
    const policyCoverage = Math.round((coveredStages / allStages.length) * 100)
    const complianceScore = Math.min(
      100,
      Math.round(lowRiskPercent * 0.4 + policyCoverage * 0.3 + (catRow.totalCategories / 16) * 100 * 0.3),
    )

    res.json({
      code: 0,
      data: {
        totalDocs,
        highMediumRatio,
        totalCategories: catRow.totalCategories,
        totalStages: stageRow.totalStages,
        riskDistribution: riskMap,
        riskDonutData: riskDonut,
        categoryPieData,
        stageBarData,
        stageRiskData,
        riskRadarData,
        regionBarData,
        riskTrendData,
        categoryNetworkData,
        lowRiskPercent,
        policyCoverage,
        complianceScore,
      },
    })
  } catch (err) {
    console.error('可视化统计失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

export default router
