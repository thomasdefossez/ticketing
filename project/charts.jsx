// charts.jsx — minimal Stripe-style SVG charts

// Line chart: two series, soft grid, hover dot + tooltip
const LineChart = ({ width = 720, height = 260, series, labels, yMax }) => {
  const PAD = { l: 36, r: 16, t: 16, b: 28 };
  const W = width - PAD.l - PAD.r;
  const H = height - PAD.t - PAD.b;
  const n = labels.length;
  const max = yMax || Math.max(...series.flatMap(s => s.data)) * 1.1;
  const xAt = (i) => PAD.l + (W * i) / (n - 1);
  const yAt = (v) => PAD.t + H - (v / max) * H;

  const [hover, setHover] = React.useState(null); // index
  const svgRef = React.useRef(null);

  const onMove = (e) => {
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width - PAD.l;
    const i = Math.round((x / W) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  // smooth path (monotonic-ish cubic)
  const pathFor = (data) => {
    const pts = data.map((v, i) => [xAt(i), yAt(v)]);
    if (pts.length < 2) return '';
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const mx = (x1 + x2) / 2;
      d += ` C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
    }
    return d;
  };

  const areaPath = (data, color) => {
    const linePath = pathFor(data);
    return `${linePath} L ${xAt(n - 1)} ${PAD.t + H} L ${xAt(0)} ${PAD.t + H} Z`;
  };

  // Y ticks (5)
  const yTicks = Array.from({ length: 5 }, (_, i) => Math.round((max * i) / 4));

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          {series.map((s, i) => (
            <linearGradient key={i} id={`grad-${i}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity="0.12" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {/* Y grid + labels */}
        {yTicks.map((v, i) => {
          const y = yAt(v);
          return (
            <g key={i}>
              <line x1={PAD.l} x2={width - PAD.r} y1={y} y2={y}
                stroke="#F3F4F6" strokeWidth="1" />
              <text x={PAD.l - 8} y={y + 4} textAnchor="end"
                fontSize="11" fill="#9CA3AF" fontFamily="Inter">{v}</text>
            </g>
          );
        })}

        {/* X labels */}
        {labels.map((l, i) => (
          <text key={i} x={xAt(i)} y={height - 8} textAnchor="middle"
            fontSize="11" fill="#9CA3AF" fontFamily="Inter">{l}</text>
        ))}

        {/* Area + lines */}
        {series.map((s, i) => (
          <path key={`a${i}`} d={areaPath(s.data)} fill={`url(#grad-${i})`} />
        ))}
        {series.map((s, i) => (
          <path key={`l${i}`} d={pathFor(s.data)} fill="none"
            stroke={s.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        ))}

        {/* Hover vertical line + dots */}
        {hover !== null && (
          <g>
            <line x1={xAt(hover)} x2={xAt(hover)} y1={PAD.t} y2={PAD.t + H}
              stroke="#D1D5DB" strokeWidth="1" strokeDasharray="3 3" />
            {series.map((s, i) => (
              <g key={i}>
                <circle cx={xAt(hover)} cy={yAt(s.data[hover])} r="5"
                  fill="#fff" stroke={s.color} strokeWidth="2" />
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* Tooltip */}
      {hover !== null && (
        <div style={{
          position: 'absolute',
          left: `calc(${(xAt(hover) / width) * 100}% + 12px)`,
          top: 12,
          background: '#FFFFFF',
          border: '1px solid #E5E7EB',
          borderRadius: 8,
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          padding: '10px 12px',
          minWidth: 140,
          pointerEvents: 'none',
          fontSize: 12,
        }}>
          <div style={{ fontWeight: 600, color: '#0A0A0F', fontSize: 12, marginBottom: 6 }}>
            {labels[hover]} 2026
          </div>
          {series.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
              <span style={{ color: '#6B7280', flex: 1 }}>{s.name}</span>
              <span style={{ fontWeight: 600, color: '#0A0A0F' }}>{s.data[hover]}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Donut chart
const Donut = ({ size = 200, thickness = 22, segments, centerLabel, centerSub }) => {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0);
  let offset = 0;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F3F4F6" strokeWidth={thickness} />
      {segments.map((seg, i) => {
        const frac = seg.value / total;
        const dash = frac * c;
        const gap = c - dash;
        const el = (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={thickness}
            strokeDasharray={`${dash - 1.5} ${gap + 1.5}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${cx} ${cy})`}
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return el;
      })}
      <text x={cx} y={cy - 2} textAnchor="middle"
        fontSize="28" fontWeight="700" fill="#0A0A0F" fontFamily="Inter"
        style={{ letterSpacing: '-0.02em' }}>{centerLabel}</text>
      {centerSub && (
        <text x={cx} y={cy + 18} textAnchor="middle"
          fontSize="11" fill="#6B7280" fontFamily="Inter"
          style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>{centerSub}</text>
      )}
    </svg>
  );
};

window.LineChart = LineChart;
window.Donut = Donut;
