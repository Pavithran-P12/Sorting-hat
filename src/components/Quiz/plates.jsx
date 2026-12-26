// The picture at the top of each chapter, drawn as a two-ink print:
// every shape is filled with the chapter's ink, its mid tone or its paper.
// No gradients, no glow. Depth comes from overlapping flat shapes and a
// few line patterns, the way a screen print builds a picture.
// ViewBox 1600 x 1000, cropped to fill; the focal shape sits near x = 800.

export const PALETTES = {
  chessboard: { paper: '#e3d3b1', ink: '#2a1f14' },
  chamber: { paper: '#b9ccbe', ink: '#10251e' },
  clocktower: { paper: '#c8d0df', ink: '#161d33' },
  goblet: { paper: '#bfd3e6', ink: '#0f1e38' },
  prophecy: { paper: '#cbd0e6', ink: '#1a1b3a' },
  potions: { paper: '#d4d6ae', ink: '#1f2412' },
  forest: { paper: '#e4e8ee', ink: '#1e2a3a' },
  battle: { paper: '#e6c3a6', ink: '#3a1410' },
}

const range = (n) => Array.from({ length: n }, (_, i) => i)

// Horizontal printed lines, used for skies, water and shadow
function Lines({ id, color, gap = 14, width = 3 }) {
  return (
    <pattern id={id} width="40" height={gap} patternUnits="userSpaceOnUse">
      <rect width="40" height={width} fill={color} />
    </pattern>
  )
}

function Chessboard({ ink, mid, paper }) {
  const tiles = []
  for (let r = 0; r < 7; r++) {
    const y0 = 600 + r * r * 8 + r * 22
    const y1 = 600 + (r + 1) * (r + 1) * 8 + (r + 1) * 22
    const w0 = 90 + r * 34
    const w1 = 90 + (r + 1) * 34
    for (let c = -6; c < 6; c++) {
      if ((r + c) % 2 === 0) continue
      const x0 = 800 + c * w0
      const x1 = 800 + c * w1
      tiles.push(<path key={`${r}${c}`} d={`M${x0} ${y0} H${x0 + w0} L${x1 + w1} ${y1} H${x1} Z`} fill={mid} />)
    }
  }
  const piece = (x, y, s, crown) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={ink}>
      <path d="M-46 0 h92 l-12 -34 h-68 z" />
      <path d="M-30 -34 Q-18 -130 -32 -180 h64 Q18 -130 30 -34 z" />
      <rect x="-44" y="-200" width="88" height="22" />
      {crown
        ? <path d="M-10 -200 h20 v-34 h22 v-20 h-22 v-24 h-20 v24 h-22 v20 h22 z" />
        : <path d="M-40 -200 v-40 h18 v18 h12 v-18 h20 v18 h12 v-18 h18 v40 z" />}
    </g>
  )
  return (
    <>
      <defs><Lines id="cb-l" color={mid} /></defs>
      <rect width="1600" height="600" fill="url(#cb-l)" opacity="0.5" />
      {tiles}
      {piece(800, 640, 1.45, true)}
      {piece(560, 700, 1.1, false)}
      {piece(1040, 700, 1.1, false)}
      {piece(330, 860, 1.7, false)}
      {piece(1270, 860, 1.7, false)}
      <rect y="600" width="1600" height="6" fill={ink} />
    </>
  )
}

function Chamber({ ink, mid, paper }) {
  return (
    <>
      <defs><Lines id="ch-l" color={mid} gap={18} width={4} /></defs>
      <rect y="560" width="1600" height="440" fill="url(#ch-l)" />
      <path d="M560 560 V300 Q800 120 1040 300 V560 Z" fill={mid} />
      {range(4).map(i => {
        const d = i + 1
        const w = 56 + d * 22
        const h = 300 + d * 110
        return (
          <g key={i} fill={ink}>
            <rect x={560 - d * 150 - w} y={560 - h} width={w} height={h} />
            <rect x={1040 + d * 150} y={560 - h} width={w} height={h} />
            <rect x={560 - d * 150 - w} y="560" width={w} height={h * 0.35} opacity="0.35" />
            <rect x={1040 + d * 150} y="560" width={w} height={h * 0.35} opacity="0.35" />
          </g>
        )
      })}
      {/* A serpent coiled into the far arch, cut from paper */}
      <path d="M760 470 C700 450 700 400 760 390 C840 376 860 330 800 310 C760 298 740 320 750 336"
        fill="none" stroke={paper} strokeWidth="18" strokeLinecap="round" />
      <rect y="556" width="1600" height="8" fill={ink} />
    </>
  )
}

function Clocktower({ ink, mid, paper }) {
  return (
    <>
      <defs><Lines id="ct-l" color={mid} gap={16} /></defs>
      <rect width="1600" height="760" fill="url(#ct-l)" opacity="0.6" />
      <circle cx="1120" cy="240" r="120" fill={paper} />
      <circle cx="1120" cy="240" r="120" fill="none" stroke={mid} strokeWidth="6" />
      <path d="M0 760 Q420 680 800 720 T1600 700 V1000 H0 Z" fill={mid} />
      <path d="M0 860 Q500 800 900 850 T1600 840 V1000 H0 Z" fill={ink} />
      <g fill={ink}>
        <rect x="690" y="300" width="220" height="520" />
        <path d="M670 300 L800 120 L930 300 Z" />
        <rect x="650" y="580" width="300" height="36" />
      </g>
      <circle cx="800" cy="410" r="74" fill={paper} />
      {range(12).map(i => (
        <rect key={i} x="796" y="344" width="8" height="18" fill={ink} transform={`rotate(${i * 30} 800 410)`} />
      ))}
      <rect x="796" y="356" width="8" height="58" fill={ink} transform="rotate(-20 800 410)" />
      <rect x="795" y="372" width="10" height="42" fill={ink} transform="rotate(95 800 410)" />
    </>
  )
}

function Goblet({ ink, mid, paper }) {
  return (
    <>
      <defs><Lines id="gb-l" color={mid} gap={14} /></defs>
      <rect width="1600" height="1000" fill="url(#gb-l)" opacity="0.55" />
      {range(4).map(i => (
        <g key={i} fill={ink}>
          <rect x={80 + i * 140} y="0" width="70" height="1000" />
          <rect x={1450 - i * 140} y="0" width="70" height="1000" />
        </g>
      ))}
      {/* Flame cut out of the ink, in paper and mid */}
      <path d="M690 600 Q690 420 770 340 Q760 450 812 420 Q800 300 870 220 Q880 430 920 600 Z" fill={paper} />
      <path d="M740 600 Q740 480 790 430 Q800 500 830 480 Q830 400 860 360 Q880 480 880 600 Z" fill={mid} />
      <g fill={ink}>
        <path d="M660 600 Q672 740 800 752 Q928 740 940 600 Z" />
        <rect x="780" y="740" width="40" height="110" />
        <path d="M700 900 h200 l-26 -56 h-148 z" />
        <rect x="560" y="900" width="480" height="100" />
      </g>
    </>
  )
}

function Prophecy({ ink, mid, paper }) {
  // Rows of shelves running back into the dark, each holding glass orbs
  const rows = []
  for (let row = 0; row < 5; row++) {
    const y = 230 + row * 150
    for (const side of [-1, 1]) {
      const x = side < 0 ? 120 : 1000
      rows.push(<rect key={`s${row}${side}`} x={x} y={y} width="480" height="14" fill={ink} />)
      for (let k = 0; k < 5; k++) {
        rows.push(<circle key={`o${row}${side}${k}`} cx={x + 48 + k * 96} cy={y - 32} r="28"
          fill={(row + k) % 3 === 0 ? paper : mid} stroke={ink} strokeWidth="6" />)
      }
    }
  }
  return (
    <>
      <defs><Lines id="pr-l" color={mid} gap={16} /></defs>
      <rect width="1600" height="1000" fill="url(#pr-l)" opacity="0.45" />
      <rect x="660" width="280" height="1000" fill={mid} />
      {rows}
      {/* The one orb that matters, held in the aisle */}
      <circle cx="800" cy="520" r="96" fill={paper} stroke={ink} strokeWidth="10" />
      <circle cx="768" cy="488" r="20" fill={mid} />
      <rect y="930" width="1600" height="70" fill={ink} />
    </>
  )
}

function Potions({ ink, mid, paper }) {
  return (
    <>
      <defs><Lines id="po-l" color={mid} gap={16} /></defs>
      <rect width="1600" height="1000" fill="url(#po-l)" opacity="0.5" />
      <path d="M0 0 H1600 V230 Q800 90 0 230 Z" fill={ink} />
      {[400, 1200].map(x => (
        <g key={x}>
          {[360, 490, 620].map((y, row) => (
            <g key={y}>
              <rect x={x - 230} y={y} width="460" height="12" fill={ink} />
              {range(7).map(k => (
                <path key={k} d={`M${x - 205 + k * 64} ${y} v-46 q0 -14 12 -20 v-16 h10 v16 q12 6 12 20 v46 z`}
                  fill={(k + row) % 2 ? mid : ink} />
              ))}
            </g>
          ))}
        </g>
      ))}
      {/* Steam rising from the cauldron */}
      <path d="M760 690 C720 620 800 600 770 520 C750 470 790 440 780 400" fill="none" stroke={mid} strokeWidth="22" strokeLinecap="round" />
      <path d="M850 690 C890 630 820 600 850 540" fill="none" stroke={mid} strokeWidth="16" strokeLinecap="round" />
      <ellipse cx="800" cy="720" rx="190" ry="30" fill={paper} />
      <path d="M610 720 Q600 900 800 920 Q1000 900 990 720 Z" fill={ink} />
      <path d="M690 910 l-40 70 M910 910 l40 70" stroke={ink} strokeWidth="26" />
    </>
  )
}

function Forest({ ink, mid, paper }) {
  const tree = (x, base, h, fill, key) => (
    <path key={key} fill={fill}
      d={`M${x} ${base - h} L${x - h * 0.2} ${base - h * 0.6} H${x - h * 0.1} L${x - h * 0.28} ${base - h * 0.25} H${x - h * 0.14} L${x - h * 0.34} ${base} H${x + h * 0.34} L${x + h * 0.14} ${base - h * 0.25} H${x + h * 0.28} L${x + h * 0.1} ${base - h * 0.6} H${x + h * 0.2} Z`} />
  )
  return (
    <>
      <defs><Lines id="fo-l" color={mid} gap={18} /></defs>
      <rect width="1600" height="820" fill="url(#fo-l)" opacity="0.45" />
      {range(15).map(i => tree(40 + i * 110, 840, 320 + ((i * 53) % 140), mid, `b${i}`))}
      {/* A clearing of light between the trees */}
      <ellipse cx="800" cy="820" rx="200" ry="60" fill={paper} />
      {range(8).map(i => tree(i < 4 ? 60 + i * 130 : 1100 + (i - 4) * 140, 940, 600 + ((i * 71) % 160), ink, `f${i}`))}
      <path d="M0 900 Q800 840 1600 900 V1000 H0 Z" fill={paper} />
      <path d="M0 900 Q800 840 1600 900" fill="none" stroke={mid} strokeWidth="6" />
    </>
  )
}

function Battle({ ink, mid, paper }) {
  return (
    <>
      <defs><Lines id="bt-l" color={mid} gap={12} /></defs>
      <rect width="1600" height="1000" fill="url(#bt-l)" opacity="0.5" />
      {/* The shield over the castle, as printed rings */}
      {range(4).map(i => (
        <path key={i} d={`M${120 + i * 40} 820 A${680 - i * 40} ${600 - i * 40} 0 0 1 ${1480 - i * 40} 820`}
          fill="none" stroke={i === 0 ? ink : mid} strokeWidth={i === 0 ? 8 : 4} />
      ))}
      <g fill={ink}>
        <rect x="540" y="500" width="90" height="320" />
        <path d="M525 500 L585 390 L645 500 Z" />
        <rect x="970" y="460" width="100" height="360" />
        <path d="M955 460 L1020 340 L1085 460 Z" />
        <rect x="690" y="400" width="220" height="420" />
        <path d="M680 400 L800 230 L920 400 Z" />
        <rect x="420" y="640" width="760" height="180" />
        <path d="M0 820 Q400 780 800 820 T1600 810 V1000 H0 Z" />
      </g>
      {range(8).map(i => (
        <rect key={i} x={560 + (i % 4) * 140} y={560 + Math.floor(i / 4) * 130} width="16" height="30" fill={paper} />
      ))}
    </>
  )
}

const ART = {
  chessboard: Chessboard,
  chamber: Chamber,
  clocktower: Clocktower,
  goblet: Goblet,
  prophecy: Prophecy,
  potions: Potions,
  forest: Forest,
  battle: Battle,
}

// Mix two hex colours: amount 0 gives a, 1 gives b
export function mix(a, b, amount) {
  const pa = a.match(/\w\w/g).map(h => parseInt(h, 16))
  const pb = b.match(/\w\w/g).map(h => parseInt(h, 16))
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * amount).toString(16).padStart(2, '0')).join('')
}

export default function Plate({ scene, label }) {
  const { paper, ink } = PALETTES[scene]
  const mid = mix(paper, ink, 0.55)
  const Art = ART[scene]
  return (
    <svg className="plate-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="1600" height="1000" fill={paper} />
      <Art ink={ink} mid={mid} paper={paper} />
    </svg>
  )
}
