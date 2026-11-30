import { Router } from 'express'
import { pool } from '../config/db.js'
import { mapDocRow, attachKeywords } from '../utils/mapper.js'

const router = Router()

// 把前端侧边栏的分类口径翻译成等价的 SQL 片段
function buildCategoryWhere(category) {
  const orLikes = (field, words) => ({
    sql: `(${words.map(() => `${field} LIKE ?`).join(' OR ')})`,
    params: words.map((w) => `%${w}%`),
  })
  const keywordExists = (words) => ({
    sql: `EXISTS (SELECT 1 FROM document_keywords dk JOIN keywords k ON k.id = dk.keyword_id
                  WHERE dk.document_id = d.id AND (${words.map(() => 'k.name LIKE ?').join(' OR ')}))`,
    params: words.map((w) => `%${w}%`),
  })

  switch (category) {
    case 'policy': {
      const base = orLikes('d.source_type', ['政策'])
      return { sql: `(${base.sql} OR d.source_type = ?)`, params: [...base.params, '法律法规'] }
    }
    case 'news':
      return orLikes('d.source_type', ['新闻'])
    case 'corporate':
      return orLikes('d.source_type', ['企业'])
    case 'cross-border':
      return orLikes('d.business_stage', ['总部布局', '投资设立', '跨境结算', '海外贸易'])
    case 'mining':
    case 'esg': {
      const words =
        category === 'esg'
          ? ['ESG', '环保', '碳', 'CBAM', '社区']
          : ['环保', '供应链', '外汇', '关税', '数据']
      const inCategory = orLikes('d.category', words)
      const inKeywords = keywordExists(words)
      return {
        sql: `(${inCategory.sql} OR ${inKeywords.sql})`,
        params: [...inCategory.params, ...inKeywords.params],
      }
    }
    default:
      return null
  }
}

// GET /api/docs?search=&category=&risk=&stage=&sort=desc&page=1&pageSize=3
// 文档列表：支持关键字搜索、分类/风险/环节筛选、按发布日期排序、分页
router.get('/', async (req, res) => {
  try {
    const { search, category, risk, stage, sort = 'desc', page = 1, pageSize = 3 } = req.query

    const where = []
    const params = []

    if (search) {
      where.push(
        `(d.title LIKE ? OR d.summary LIKE ? OR d.excerpt LIKE ? OR d.analysis LIKE ?
          OR d.region LIKE ? OR d.category LIKE ? OR d.source_name LIKE ?
          OR EXISTS (SELECT 1 FROM document_keywords dk JOIN keywords k ON k.id = dk.keyword_id
                     WHERE dk.document_id = d.id AND k.name LIKE ?))`,
      )
      const like = `%${search}%`
      params.push(like, like, like, like, like, like, like, like)
    }
    if (risk && ['高', '中', '低'].includes(risk)) {
      where.push('d.risk_level = ?')
      params.push(risk)
    }
    if (stage) {
      where.push('d.business_stage = ?')
      params.push(stage)
    }
    if (category && category !== 'all') {
      const cond = buildCategoryWhere(category)
      if (cond) {
        where.push(cond.sql)
        params.push(...cond.params)
      }
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : ''
    const orderSql = sort === 'asc' ? 'ASC' : 'DESC'

    // 取总数
    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM documents d ${whereSql}`,
      params,
    )
    const total = countRows[0].total

    // 取当前页数据
    const pageNum = Math.max(1, Number(page) || 1)
    const size = Math.max(1, Number(pageSize) || 20)
    const offset = (pageNum - 1) * size

    const [rows] = await pool.query(
      `SELECT d.* FROM documents d ${whereSql}
       ORDER BY d.publish_date ${orderSql}, d.id ${orderSql}
       LIMIT ? OFFSET ?`,
      [...params, size, offset],
    )

    let docs = rows.map((r) => mapDocRow(r))
    docs = await attachKeywords(pool, docs)

    res.json({
      code: 0,
      data: {
        list: docs,
        total,
        page: pageNum,
        pageSize: size,
        totalPages: Math.max(1, Math.ceil(total / size)),
      },
    })
  } catch (err) {
    console.error('获取文档列表失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

// GET /api/docs/all 取全部文档（供关键词、分析页聚合使用，避免分页限制）
router.get('/all', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM documents ORDER BY publish_date DESC, id DESC')
    let docs = rows.map((r) => mapDocRow(r))
    docs = await attachKeywords(pool, docs)
    res.json({ code: 0, data: docs })
  } catch (err) {
    console.error('获取全部文档失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

// GET /api/docs/:id 文档详情
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM documents WHERE id = ?', [req.params.id])
    if (!rows.length) {
      return res.status(404).json({ code: 404, message: '未找到该文本' })
    }
    let doc = mapDocRow(rows[0])
    ;[doc] = await attachKeywords(pool, [doc])
    res.json({ code: 0, data: doc })
  } catch (err) {
    console.error('获取文档详情失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

export default router
