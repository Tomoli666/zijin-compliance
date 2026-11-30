import { Router } from 'express'
import { pool } from '../config/db.js'
import { mapDocRow, attachKeywords } from '../utils/mapper.js'

const router = Router()

// GET /api/keywords 全部关键词及出现频次（词云）
router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT k.id, k.name, COUNT(dk.document_id) AS count
         FROM keywords k
         LEFT JOIN document_keywords dk ON dk.keyword_id = k.id
        GROUP BY k.id, k.name
        ORDER BY count DESC, k.name ASC`,
    )
    res.json({ code: 0, data: rows.map((r) => ({ name: r.name, count: Number(r.count) })) })
  } catch (err) {
    console.error('关键词统计失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

// GET /api/keywords/:name/related 某关键词关联的文献及分布透视
router.get('/:name/related', async (req, res) => {
  try {
    const name = decodeURIComponent(req.params.name)

    const [docRows] = await pool.query(
      `SELECT d.* FROM documents d
         JOIN document_keywords dk ON dk.document_id = d.id
         JOIN keywords k ON k.id = dk.keyword_id
        WHERE k.name = ?
        ORDER BY d.publish_date DESC, d.id DESC`,
      [name],
    )

    let docs = docRows.map((r) => mapDocRow(r))
    docs = await attachKeywords(pool, docs)

    const riskLevels = {}
    const businessStages = {}
    const categories = {}
    docs.forEach((d) => {
      riskLevels[d.riskLevel] = (riskLevels[d.riskLevel] || 0) + 1
      businessStages[d.businessStage] = (businessStages[d.businessStage] || 0) + 1
      categories[d.category] = (categories[d.category] || 0) + 1
    })

    res.json({
      code: 0,
      data: {
        keyword: name,
        docCount: docs.length,
        riskLevels,
        businessStages,
        categories,
        docs,
      },
    })
  } catch (err) {
    console.error('关键词关联查询失败：', err)
    res.status(500).json({ code: 500, message: '服务器内部错误' })
  }
})

export default router
