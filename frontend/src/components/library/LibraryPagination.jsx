import IconGlyph from './IconGlyph.jsx'

function getVisiblePages(currentPage, totalPages) {
  const pages = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else if (currentPage <= 4) {
    pages.push(1, 2, 3, 4, 5, '...', totalPages)
  } else if (currentPage >= totalPages - 3) {
    pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
  } else {
    pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages)
  }
  return pages
}

export default function LibraryPagination({ currentPage, totalPages, onChange }) {
  const visiblePages = getVisiblePages(currentPage, totalPages)

  return (
    <div className="library-pagination">
      <button className="pagination-btn" disabled={currentPage <= 1} onClick={() => onChange(currentPage - 1)}>
        <IconGlyph name="chevron-left" />
      </button>
      <div className="pagination-numbers">
        {visiblePages.map((page, idx) => (
          <button
            key={`${page}-${idx}`}
            className={`page-btn ${page === currentPage ? 'active' : ''} ${page === '...' ? 'ellipsis' : ''}`}
            onClick={() => page !== '...' && onChange(page)}
          >
            {page}
          </button>
        ))}
      </div>
      <button className="pagination-btn" disabled={currentPage >= totalPages} onClick={() => onChange(currentPage + 1)}>
        <IconGlyph name="chevron-right" />
      </button>
      <style>{`
        .library-pagination { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 32px; }
        .pagination-btn { display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: transparent; color: var(--color-text-muted); cursor: pointer; transition: all .3s var(--ease-premium); }
        .pagination-btn:hover:not(:disabled) { background: rgba(255,255,255,0.05); color: var(--color-text); border-color: var(--color-border-hover); }
        .pagination-btn:disabled { opacity: 0.3; cursor: not-allowed; }
        .pagination-numbers { display: flex; gap: 4px; }
        .page-btn { min-width: 44px; height: 44px; padding: 0 12px; border: none; border-radius: var(--radius-md); background: transparent; color: var(--color-text-muted); font-size: 14px; font-weight: 700; cursor: pointer; transition: all .3s var(--ease-premium); }
        .page-btn:hover:not(.active):not(.ellipsis) { background: rgba(255,255,255,0.05); color: var(--color-text); }
        .page-btn.active { background: var(--color-primary); color: var(--color-bg); font-weight: 900; }
        .page-btn.ellipsis { cursor: default; color: rgba(255,255,255,0.3); }
      `}</style>
    </div>
  )
}
