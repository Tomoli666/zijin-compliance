import IconGlyph from './IconGlyph.jsx'

function resolveTone(doc) {
  const text = `${doc.category}${(doc.keywords || []).join('')}`
  if (text.includes('数据')) return 'data'
  if (['ESG', '环保', '碳', 'CBAM'].some((k) => text.includes(k))) return 'esg'
  if (doc.sourceType === '国际规则') return 'global'
  if (doc.sourceType.includes('企业')) return 'corporate'
  if (doc.sourceType.includes('新闻')) return 'news'
  return 'policy'
}

export default function LibraryCard({ doc, expanded, onToggle }) {
  const tone = resolveTone(doc)
  const tags = (doc.keywords || []).slice(0, 3)
  const keywordPreview = (doc.keywords || []).slice(0, 4).join(', ')

  return (
    <article className={`document-card tone-${tone} ${expanded ? 'is-expanded' : ''}`}>
      <div className="card-main">
        <div className="document-body">
          <div className="document-meta">
            <span className="type-badge">{doc.sourceType}</span>
            <span className="date-line"><IconGlyph name="clock" />{doc.publishDate}</span>
            <span className={`risk-pill risk-${doc.riskLevel}`}>{doc.riskLevel}风险</span>
          </div>
          <h2>{doc.title}</h2>
          <div className="tag-row">
            {tags.map((tag) => <span key={tag}>#{tag}</span>)}
          </div>
          <p className="summary">{doc.summary}</p>
        </div>

        <aside className="keyword-area" aria-label="文献高频词">
          <div>
            <p>核心高频词</p>
            <strong>{keywordPreview}</strong>
          </div>
          <button type="button" onClick={() => onToggle(doc.id)}>
            {expanded ? '收起详情' : '查看详情'}
            <IconGlyph name="external" />
          </button>
        </aside>
      </div>

      {expanded && (
        <div className="detail-panel">
          <div><span>文本节选</span><p>{doc.excerpt}</p></div>
          <div><span>合规分析</span><p>{doc.analysis}</p></div>
          <a href={doc.sourceUrl} target="_blank" rel="noreferrer">
            {doc.sourceName} <IconGlyph name="external" />
          </a>
        </div>
      )}

      <style>{`
        .document-card { position: relative; overflow: hidden; border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: radial-gradient(circle at 0% 0%, rgba(255,255,255,0.03), transparent 34%), linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)), var(--color-bg-card); box-shadow: var(--shadow-deep); backdrop-filter: blur(18px); transition: all .36s var(--ease-premium); }
        .document-card.is-expanded { border-color: rgba(0,212,255,0.3); box-shadow: 0 42px 120px rgba(0,0,0,0.5); }
        .document-card::before { position: absolute; inset: 0 auto 0 0; width: 3px; background: var(--tone-color, var(--color-primary)); opacity: .72; transition: all .36s var(--ease-premium); content: ''; }
        .document-card.is-expanded::before, .document-card:hover::before { opacity: 1; transform: scaleY(1.02); }
        .document-card:hover { border-color: var(--color-border-hover); box-shadow: 0 38px 110px rgba(0,0,0,0.46); transform: translateY(-3px); }
        .card-main { display: grid; grid-template-columns: minmax(0,1fr) 220px; gap: 34px; padding: clamp(24px,3.2vw,36px); }
        .document-body { min-width: 0; }
        .document-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 18px; }
        .type-badge, .risk-pill { display: inline-flex; align-items: center; font-size: 12px; font-weight: 900; }
        .type-badge { color: var(--tone-color, var(--color-primary)); }
        .date-line { display: inline-flex; align-items: center; gap: 6px; color: rgba(255,255,255,0.64); font-size: 13px; font-weight: 850; }
        .risk-高 { color: var(--color-danger); }
        .risk-中 { color: var(--color-warning); }
        .risk-低 { color: var(--color-success); }
        h2 { max-width: 820px; margin: 0; color: var(--color-text); font-size: clamp(22px,2.4vw,30px); font-weight: 900; line-height: 1.28; }
        .tag-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0; }
        .tag-row span { padding: 5px 9px; border-radius: var(--radius-full); background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.62); font-size: 12px; font-weight: 900; }
        .summary { display: -webkit-box; max-width: 850px; margin: 0; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; color: rgba(255,255,255,0.68); font-size: 16px; line-height: 1.75; }
        .keyword-area { display: flex; align-items: flex-end; flex-direction: column; justify-content: space-between; gap: 26px; text-align: right; }
        .keyword-area p { margin: 0 0 8px; color: rgba(255,255,255,0.38); font-size: 12px; font-weight: 950; letter-spacing: 0.13em; }
        .keyword-area strong { display: block; color: rgba(255,255,255,0.82); font-size: 15px; line-height: 1.55; }
        .keyword-area button { display: inline-flex; min-width: 156px; min-height: 50px; align-items: center; justify-content: center; gap: 10px; border: 1px solid rgba(255,255,255,0.12); border-radius: var(--radius-full); background: var(--color-primary); color: var(--color-bg); cursor: pointer; font-size: 14px; font-weight: 950; transition: all .3s var(--ease-premium); }
        .keyword-area button:hover { background: var(--color-accent); transform: translateY(-2px); }
        .detail-panel { display: grid; grid-template-columns: minmax(0,0.85fr) minmax(0,1.15fr); gap: 24px; padding: 0 clamp(24px,3.2vw,36px) clamp(24px,3.2vw,36px); animation: detail-in .44s var(--ease-premium) both; }
        .detail-panel > div { border-top: 1px solid var(--color-border); padding-top: 18px; }
        .detail-panel span { display: block; margin-bottom: 8px; color: var(--color-primary); font-size: 12px; font-weight: 950; letter-spacing: 0.08em; }
        .detail-panel p { margin: 0; color: rgba(255,255,255,0.7); font-size: 14px; line-height: 1.75; }
        .detail-panel a { display: inline-flex; grid-column: 1 / -1; width: fit-content; align-items: center; gap: 8px; color: var(--color-text-muted); font-size: 13px; font-weight: 900; }
        .tone-policy { --tone-color: var(--color-primary); }
        .tone-news { --tone-color: var(--color-success); }
        .tone-corporate { --tone-color: #d3a078; }
        .tone-global { --tone-color: #9fb7ff; }
        .tone-data { --tone-color: #bba2ff; }
        .tone-esg { --tone-color: var(--color-success); }
        @keyframes detail-in { from { opacity: 0; transform: translateY(-10px) scaleY(.98); } to { opacity: 1; transform: translateY(0) scaleY(1); } }
        @media (max-width: 860px) {
          .card-main { grid-template-columns: 1fr; }
          .keyword-area { align-items: flex-start; text-align: left; }
          .detail-panel { grid-template-columns: 1fr; }
        }
      `}</style>
    </article>
  )
}
