import request from './request.js'

// 文档列表：搜索、分类、风险、环节、排序、分页
export const fetchDocs = (params) => request.get('/docs', { params })

// 全部文档（关键词/分析页聚合使用）
export const fetchAllDocs = () => request.get('/docs/all')

// 文档详情
export const fetchDocById = (id) => request.get(`/docs/${id}`)

// 首页核心统计指标
export const fetchOverview = () => request.get('/stats/overview')

// 可视化聚合数据
export const fetchAnalysisStats = () => request.get('/stats/analysis')

// 关键词词云
export const fetchKeywords = () => request.get('/keywords')

// 后端分布的原始结构是 { 名称: 数量 } 映射，这里统一转成按数量降序的数组，方便组件渲染
const rankMap = (map) =>
  Object.entries(map || {})
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

// 关键词关联文献与分布
export const fetchKeywordRelated = async (name) => {
  const res = await request.get(`/keywords/${encodeURIComponent(name)}/related`)
  const data = res.data || {}
  return {
    ...res,
    data: {
      ...data,
      businessStages: rankMap(data.businessStages),
      categories: rankMap(data.categories),
    },
  }
}
