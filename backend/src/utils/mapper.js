// 把数据库行映射回前端使用的 JSON 结构（字段名与旧项目 complianceDocs.json 保持一致）

export function mapDocRow(row, keywords = []) {
  if (!row) return null
  let compliancePoints = []
  try {
    compliancePoints = row.compliance_points ? JSON.parse(row.compliance_points) : []
  } catch {
    compliancePoints = []
  }

  return {
    id: row.id,
    title: row.title,
    sourceType: row.source_type,
    region: row.region,
    country: row.country,
    businessStage: row.business_stage,
    category: row.category,
    riskLevel: row.risk_level,
    keywords,
    summary: row.summary,
    excerpt: row.excerpt,
    analysis: row.analysis,
    analysisResult: {
      mainTopic: row.main_topic,
      compliancePoints,
      riskReason: row.risk_reason,
      suggestion: row.suggestion,
    },
    sourceName: row.source_name,
    sourceUrl: row.source_url,
    publishDate: row.publish_date,
    collectDate: row.collect_date,
  }
}

// 批量查询某批文档 id 对应的关键词
export async function attachKeywords(pool, docs) {
  if (!docs.length) return docs
  const ids = docs.map((d) => d.id)
  const [rows] = await pool.query(
    `SELECT dk.document_id, k.name
       FROM document_keywords dk
       JOIN keywords k ON k.id = dk.keyword_id
      WHERE dk.document_id IN (?)
      ORDER BY dk.document_id, k.id`,
    [ids],
  )
  const map = new Map()
  for (const r of rows) {
    if (!map.has(r.document_id)) map.set(r.document_id, [])
    map.get(r.document_id).push(r.name)
  }
  return docs.map((d) => ({ ...d, keywords: map.get(d.id) || [] }))
}
