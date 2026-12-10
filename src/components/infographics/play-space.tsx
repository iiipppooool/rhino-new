/**
 * Scaled floor plan of a session.
 *
 * Drawn to VRhino's own stated figure of 2m x 2m per headset, with a scale bar
 * so the drawing can be checked rather than taken on trust. Everything here is
 * geometry, not a performance claim.
 */
export function PlaySpaceDiagram({
  headsets = 6,
  className = '',
}: { headsets?: number; className?: string }) {
  const M = 26;                 // pixels per metre
  const cols = Math.min(headsets, 3);
  const rows = Math.ceil(headsets / cols);

  const playW = cols * 2, playH = rows * 2;          // metres
  const hallW = playW + 4, hallH = playH + 3.5;      // plus queue and walkway
  const pad = 30;
  const W = hallW * M + pad * 2;
  const H = hallH * M + pad * 2 + 26;

  const squares = Array.from({ length: headsets }, (_, i) => ({
    x: pad + 2 * M + (i % cols) * 2 * M,
    y: pad + 0.6 * M + Math.floor(i / cols) * 2 * M,
  }));

  return (
    <figure className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Floor plan: ${headsets} play squares of two metres by two metres inside a hall of about ${Math.round(hallW)} by ${Math.round(hallH)} metres, with a queue and watching area along one side.`}
      >
        {/* Hall */}
        <rect
          x={pad} y={pad} width={hallW * M} height={hallH * M}
          fill="none" stroke="var(--color-line)" strokeWidth="1.5"
        />
        <text x={pad + 6} y={pad + 16} className="fill-muted" style={{ font: '9px ui-monospace, monospace', letterSpacing: '0.12em' }}>
          YOUR HALL
        </text>

        {/* Play squares */}
        {squares.map((s, i) => (
          <g key={i}>
            <rect
              x={s.x} y={s.y} width={2 * M} height={2 * M}
              fill="var(--color-accent)" fillOpacity="0.07"
              stroke="var(--color-accent)" strokeOpacity="0.55" strokeWidth="1.25"
              strokeDasharray="4 3"
            />
            <circle cx={s.x + M} cy={s.y + M} r="3" fill="var(--color-accent)" />
          </g>
        ))}

        {/* Queue and watching strip */}
        <rect
          x={pad + 2 * M} y={pad + 0.6 * M + rows * 2 * M + 0.5 * M}
          width={cols * 2 * M} height={1.4 * M}
          fill="var(--color-blue)" fillOpacity="0.07"
          stroke="var(--color-blue)" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3"
        />
        <text
          x={pad + 2 * M + 6} y={pad + 0.6 * M + rows * 2 * M + 0.5 * M + 16}
          className="fill-muted" style={{ font: '9px ui-monospace, monospace', letterSpacing: '0.12em' }}
        >
          WATCHING AND NEXT UP
        </text>

        {/* Scale bar, so the drawing can be checked */}
        <g transform={`translate(${pad}, ${H - 22})`}>
          <line x1="0" y1="0" x2={2 * M} y2="0" stroke="var(--color-muted)" strokeWidth="1.25" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="var(--color-muted)" strokeWidth="1.25" />
          <line x1={2 * M} y1="-4" x2={2 * M} y2="4" stroke="var(--color-muted)" strokeWidth="1.25" />
          <text x={2 * M + 8} y="3.5" className="fill-muted" style={{ font: '9px ui-monospace, monospace', letterSpacing: '0.1em' }}>
            2 m
          </text>
        </g>
      </svg>

      <figcaption className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
        {headsets} headsets · 2 m × 2 m each · about {Math.round(hallW)} m × {Math.round(hallH)} m of hall
      </figcaption>
    </figure>
  );
}

/** Small monospace section label, with a counter where a page has a sequence. */
export function TechLabel({
  children, index, total,
}: { children: React.ReactNode; index?: number; total?: number }) {
  return (
    <p className="flex items-baseline justify-between gap-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">
      <span>■ {children}</span>
      {index != null && total != null && (
        <span className="text-muted">
          {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      )}
    </p>
  );
}
