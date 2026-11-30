export default function HomeStatsSection({ metrics }) {
  return (
    <section className="stats-section" id="library">
      <div className="section-heading motion-reveal">
        <span className="label">DATA INTELLIGENCE OVERVIEW</span>
        <h2>数据智能概览</h2>
        <div className="title-divider" />
        <p>基于已采集并入库的公开文本资料，提取来源类型、合规主题、关键词与风险等级，形成课程项目的数据基础。</p>
      </div>

      <div className="stats-bento">
        <article className="stat-card stat-card-large group motion-reveal">
          <div className="stat-content">
            <span className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
            <span className="meta-label">已整理文献总数</span>
            <strong className="number-display">{metrics.total ?? 0}</strong>
            <p className="desc">汇集自三亚自贸港政策、跨国企业公开信息、国际行业规则与海外运营风险资料的合规文本语料库。</p>
          </div>
          <div className="db-bg-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
            </svg>
          </div>
        </article>

        <article className="stat-card group motion-reveal">
          <span className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </span>
          <span className="meta-label">政策法规文献</span>
          <strong className="number-display">{metrics.policies ?? 0}</strong>
          <div className="trend-badge"><span>政策与法规类</span></div>
        </article>

        <article className="stat-card group motion-reveal">
          <span className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="M16 8h2M16 12h2M16 16h2M6 8h6v8H6z" />
            </svg>
          </span>
          <span className="meta-label">行业与企业动态</span>
          <strong className="number-display">{(metrics.news ?? 0) + (metrics.company ?? 0)}</strong>
          <p className="sub-info">行业新闻与企业披露</p>
        </article>

        <article className="stat-card group motion-reveal">
          <span className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </span>
          <span className="meta-label">高风险预警</span>
          <strong className="number-display alert">{metrics.highRisk ?? 0}</strong>
          <p className="sub-info">需要重点关注</p>
        </article>

        <article className="stat-card stat-card-large stat-card-wide group motion-reveal">
          <div className="keyword-meta">
            <span className="meta-label">AI 提取合规关键词</span>
            <strong className="number-display gold">{metrics.keywords ?? 0}</strong>
            <p className="desc">采用自然语言处理抽取的跨境矿业合规核心词云。</p>
          </div>
          <div className="keyword-cloud">
            <span className="cloud-tag">ESG</span>
            <span className="cloud-tag">LEGAL</span>
            <span className="cloud-tag">RISK</span>
            <span className="cloud-tag">MINING</span>
            <span className="cloud-tag">COMPLIANCE</span>
            <span className="cloud-tag">CROSS-BORDER</span>
          </div>
        </article>

        <article className="stat-card stat-card-alert group motion-reveal">
          <span className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </span>
          <span className="meta-label">来源维度</span>
          <strong className="number-display">{metrics.sourceTypes ?? 0}</strong>
          <div className="alert-pill"><span>多源采集</span></div>
        </article>
      </div>

      <style>{`
        .stats-section { position: relative; z-index: 3; overflow: hidden; padding: 118px clamp(20px,5vw,64px); background: radial-gradient(circle at 12% 12%, rgba(255,107,157,0.06), transparent 28%), radial-gradient(circle at 86% 0%, rgba(168,85,247,0.04), transparent 34%), linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-soft) 54%, var(--color-bg) 100%); }
        .section-heading { position: relative; max-width: 760px; margin: 0 auto 64px; text-align: center; }
        .section-heading .label { color: var(--color-primary); font-size: 13px; font-weight: 900; letter-spacing: 0.08em; }
        .section-heading h2 { margin: 12px 0 10px; font-size: clamp(32px,4vw,46px); font-weight: 850; line-height: 1.14; color: var(--color-text-light); }
        .title-divider { width: 96px; height: 3px; background: var(--color-primary); margin: 16px auto; border-radius: var(--radius-full); }
        .section-heading p { margin: 0; color: var(--color-text-muted); font-size: 17px; line-height: 1.8; }
        .stats-bento { position: relative; display: grid; max-width: 1240px; margin: 0 auto; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 24px; }
        .stat-card { position: relative; overflow: hidden; min-height: 240px; padding: clamp(24px,3vw,34px); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: linear-gradient(145deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01)), var(--color-bg-card); box-shadow: var(--shadow-deep); backdrop-filter: blur(18px); display: flex; flex-direction: column; justify-content: flex-start; align-items: flex-start; transition: all .45s var(--ease-premium); }
        .stat-card:hover { transform: translateY(-6px) scale(1.02); border-color: var(--color-border-hover); }
        .stat-card-large { grid-column: span 2; }
        .stat-card-wide { flex-direction: row; align-items: center; justify-content: space-between; gap: 24px; }
        .stat-icon { display: inline-grid; width: 28px; height: 28px; margin-bottom: 24px; place-items: center; color: rgba(255,255,255,0.84); flex-shrink: 0; }
        .meta-label { display: block; color: rgba(255,255,255,0.55); font-size: 11px; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 8px; }
        .number-display { display: block; color: var(--color-text-light); font-size: clamp(38px,4.5vw,56px); font-weight: 850; line-height: 1.1; margin: 8px 0 12px; }
        .number-display.gold { color: var(--color-gold); }
        .number-display.alert { color: var(--color-danger); }
        .desc { margin: 0; color: var(--color-text-muted); font-size: 14px; line-height: 1.6; }
        .sub-info { margin: auto 0 0; color: rgba(255,255,255,0.45); font-size: 12px; font-weight: 800; }
        .db-bg-icon { position: absolute; top: 18px; right: 18px; color: var(--color-text-light); opacity: 0.06; width: 130px; height: 130px; pointer-events: none; }
        .trend-badge { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: var(--radius-full); background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: var(--color-text-light); font-size: 11px; font-weight: 900; margin-top: auto; }
        .keyword-meta { flex: 1; min-width: 0; }
        .keyword-cloud { display: flex; flex-wrap: wrap; gap: 8px; max-width: 240px; flex-shrink: 0; }
        .cloud-tag { padding: 6px 12px; border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.7); font-size: 10px; font-weight: 900; }
        .stat-card-alert { border-left: 4px solid var(--color-danger); }
        .stat-card-alert .stat-icon { color: var(--color-danger); }
        .alert-pill { display: inline-flex; align-items: center; padding: 6px 12px; border-radius: var(--radius-md); background: rgba(255,107,107,0.1); border: 1px solid rgba(255,107,107,0.2); color: var(--color-text-light); font-size: 10px; font-weight: 900; margin-top: auto; }
        @media (max-width: 980px) { .stats-bento { grid-template-columns: repeat(2,minmax(0,1fr)); } }
        @media (max-width: 640px) {
          .stats-section { padding: 72px 18px; }
          .stats-bento { grid-template-columns: 1fr; }
          .stat-card-large, .stat-card-wide { grid-column: span 1; }
          .stat-card-wide { flex-direction: column; align-items: flex-start; }
          .keyword-cloud { max-width: 100%; margin-top: 12px; }
        }
      `}</style>
    </section>
  )
}
