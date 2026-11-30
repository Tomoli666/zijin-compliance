import IconGlyph from './IconGlyph.jsx'

export default function LibraryToolbar({ total, filteredTotal, activeLabel, sortOrder, onReset, onToggleSort }) {
  return (
    <div className="library-toolbar">
      <div className="toolbar-left">
        <span className="result-count">
          <strong>{filteredTotal}</strong> <span>/ {total} 篇</span>
        </span>
        <span className="active-filter">{activeLabel}</span>
      </div>
      <div className="toolbar-right">
        <button className="sort-btn" onClick={onToggleSort}>
          <IconGlyph name={sortOrder === 'desc' ? 'arrow-down' : 'arrow-up'} />
          <span>{sortOrder === 'desc' ? '最新优先' : '最早优先'}</span>
        </button>
        <button className="reset-btn" onClick={onReset}>
          <IconGlyph name="refresh-cw" />
          <span>重置筛选</span>
        </button>
      </div>
      <style>{`
        .library-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-radius: var(--radius-lg); background: var(--color-bg-card); border: 1px solid var(--color-border); margin-bottom: 20px; }
        .toolbar-left { display: flex; align-items: center; gap: 16px; }
        .result-count { font-size: 14px; color: var(--color-text-muted); }
        .result-count strong { font-size: 18px; font-weight: 900; color: var(--color-primary); }
        .active-filter { padding: 6px 12px; border-radius: var(--radius-full); background: rgba(0,212,255,0.1); color: var(--color-primary); font-size: 12px; font-weight: 700; }
        .toolbar-right { display: flex; align-items: center; gap: 12px; }
        .sort-btn, .reset-btn { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border: none; border-radius: var(--radius-md); background: transparent; color: var(--color-text-muted); font-size: 13px; font-weight: 700; cursor: pointer; transition: all .3s var(--ease-premium); }
        .sort-btn:hover, .reset-btn:hover { background: rgba(255,255,255,0.05); color: var(--color-text); }
        @media (max-width: 640px) { .library-toolbar { flex-direction: column; gap: 12px; } .toolbar-left { width: 100%; justify-content: space-between; } }
      `}</style>
    </div>
  )
}
