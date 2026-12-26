// Original scene illustrations, drawn with simple shapes and gradients.
// The art is static on purpose: animating shapes inside an SVG makes the
// browser repaint the whole picture every frame, which is slow on phones.
// Movement comes from the particles, the light layer and the camera drift.
// ViewBox is 1600 x 1000; the focal parts sit between x = 600 and 1000 so
// they stay visible on a narrow phone screen (the SVG is cropped to fill).

const range = (n) => Array.from({ length: n }, (_, i) => i)

function Glow({ id, color, opacity = 0.9 }) {
  return (
    <radialGradient id={id}>
      <stop offset="0%" stopColor={color} stopOpacity={opacity} />
      <stop offset="100%" stopColor={color} stopOpacity="0" />
    </radialGradient>
  )
}

// Great Hall: an enchanted night ceiling, long tables and floating candles
function Hall() {
  return (
    <>
      <defs>
        <Glow id="hall-candle" color="#ffd27a" />
        <linearGradient id="hall-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1530" />
          <stop offset="100%" stopColor="#0a0814" />
        </linearGradient>
        <linearGradient id="hall-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6d7fd6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#2a2f66" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* Gothic arches along the walls */}
      {range(6).map(i => {
        const x = 40 + i * 260
        return (
          <g key={i} opacity={0.9 - Math.abs(i - 2.5) * 0.08}>
            <path d={`M${x} 1000 V420 Q${x + 90} 250 ${x + 180} 420 V1000 Z`} fill="url(#hall-wall)" />
            <path d={`M${x + 50} 700 V470 Q${x + 90} 390 ${x + 130} 470 V700 Z`} fill="url(#hall-window)" />
          </g>
        )
      })}
      {/* Long tables in perspective */}
      <path d="M300 1000 L720 640 L760 640 L460 1000 Z" fill="#1d1206" opacity="0.9" />
      <path d="M1140 1000 L840 640 L880 640 L1300 1000 Z" fill="#1d1206" opacity="0.9" />
      <path d="M720 640 L880 640 L900 610 L700 610 Z" fill="#2a1a0a" opacity="0.8" />
      {/* Floating candles */}
      {range(22).map(i => {
        const x = 120 + ((i * 337) % 1380)
        const y = 120 + ((i * 197) % 360)
        const s = 0.6 + ((i * 7) % 5) / 8
        return (
          <g key={i}>
            <circle cx={x} cy={y - 14 * s} r={36 * s} fill="url(#hall-candle)" opacity="0.55" />
            <rect x={x - 4 * s} y={y} width={8 * s} height={34 * s} rx={2} fill="#efe3c8" />
            <ellipse cx={x} cy={y - 7 * s} rx={3.5 * s} ry={8 * s} fill="#ffcf6b" />
          </g>
        )
      })}
    </>
  )
}

// Giant chessboard chamber: torchlit hall with towering pieces
function Chessboard() {
  const tiles = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 10; c++) {
      const y0 = 560 + r * r * 7 + r * 18
      const y1 = 560 + (r + 1) * (r + 1) * 7 + (r + 1) * 18
      const w0 = 70 + r * 26
      const w1 = 70 + (r + 1) * 26
      const x0 = 800 + (c - 5) * w0
      const x1 = 800 + (c - 5) * w1
      tiles.push(
        <path key={`${r}-${c}`}
          d={`M${x0} ${y0} L${x0 + w0} ${y0} L${x1 + w1} ${y1} L${x1} ${y1} Z`}
          fill={(r + c) % 2 ? '#2b2018' : '#d9c7a4'} opacity={0.25 + r * 0.07} />
      )
    }
  }
  const piece = (x, y, s, king) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0d0907">
      <path d="M-40 0 h80 l-10 -30 h-60 z" />
      <path d="M-28 -30 Q-20 -120 -30 -170 h60 Q20 -120 28 -30 z" />
      <ellipse cx="0" cy="-180" rx="40" ry="14" />
      {king
        ? <path d="M-8 -200 h16 v-30 h20 v-16 h-20 v-22 h-16 v22 h-20 v16 h20 z" />
        : <circle cx="0" cy="-215" r="30" />}
    </g>
  )
  return (
    <>
      <defs>
        <Glow id="chess-torch" color="#ffb35c" />
      </defs>
      <rect x="0" y="0" width="1600" height="560" fill="#0d0907" opacity="0.35" />
      {tiles}
      {[220, 1380].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={360} r={160} fill="url(#chess-torch)" opacity="0.7" />
          <path d={`M${x - 8} 420 h16 l-4 60 h-8 z`} fill="#3b2a1a" />
          <ellipse cx={x} cy={395} rx={14} ry={30} fill="#ffcf7a" />
        </g>
      ))}
      {piece(560, 640, 1.1, false)}
      {piece(1040, 640, 1.1, false)}
      {piece(800, 600, 1.5, true)}
      {piece(380, 760, 1.6, false)}
      {piece(1230, 760, 1.6, false)}
    </>
  )
}

// Flooded stone corridor with green light and carved pillars
function Chamber() {
  return (
    <>
      <defs>
        <Glow id="ch-light" color="#5dffb0" opacity="0.6" />
        <linearGradient id="ch-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b3a2a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#010a07" />
        </linearGradient>
      </defs>
      <ellipse cx="800" cy="520" rx="420" ry="260" fill="url(#ch-light)" />
      {range(5).map(i => {
        const d = i + 1
        const w = 40 + d * 18
        const h = 280 + d * 90
        const yTop = 560 - h
        return (
          <g key={i} fill="#04120d" opacity={0.6 + d * 0.08}>
            <rect x={800 - 160 - d * 120 - w} y={yTop} width={w} height={h} />
            <rect x={800 + 160 + d * 120} y={yTop} width={w} height={h} />
            {/* Coiled carving on each pillar */}
            <path d={`M${800 - 160 - d * 120 - w / 2} ${yTop + 40} q${w / 2} 30 0 60 q-${w / 2} 30 0 60`}
              stroke="#1c5a42" strokeWidth={3 + d} fill="none" opacity="0.7" />
            <path d={`M${800 + 160 + d * 120 + w / 2} ${yTop + 40} q${w / 2} 30 0 60 q-${w / 2} 30 0 60`}
              stroke="#1c5a42" strokeWidth={3 + d} fill="none" opacity="0.7" />
          </g>
        )
      })}
      <rect x="0" y="560" width="1600" height="440" fill="url(#ch-water)" />
      {range(7).map(i => (
        <ellipse key={i} cx="800" cy={600 + i * 55} rx={120 + i * 110} ry={6 + i * 3}
          fill="none" stroke="#5dffb0" strokeOpacity={0.18 - i * 0.02} strokeWidth="2" />
      ))}
    </>
  )
}

// Moonlit clock tower on a hill, with a turning clock face
function Clocktower() {
  return (
    <>
      <defs>
        <Glow id="ct-moon" color="#e8f0ff" />
        <Glow id="ct-face" color="#ffe9a8" opacity="0.5" />
      </defs>
      <circle cx="1080" cy="230" r="260" fill="url(#ct-moon)" opacity="0.5" />
      <circle cx="1080" cy="230" r="90" fill="#eef3ff" />
      <path d="M0 820 Q400 700 800 760 T1600 720 V1000 H0 Z" fill="#0d1428" />
      <path d="M0 900 Q500 820 900 880 T1600 860 V1000 H0 Z" fill="#070b18" />
      <g fill="#0a0f1f">
        <rect x="700" y="300" width="200" height="480" />
        <path d="M680 300 L800 140 L920 300 Z" />
        <rect x="660" y="560" width="280" height="40" />
      </g>
      <circle cx="800" cy="400" r="78" fill="url(#ct-face)" />
      <circle cx="800" cy="400" r="62" fill="#1a2238" stroke="#d8c79a" strokeWidth="4" />
      {range(12).map(i => (
        <rect key={i} x="797" y="344" width="6" height="12" fill="#d8c79a"
          transform={`rotate(${i * 30} 800 400)`} />
      ))}
      <g>
        <rect x="797" y="350" width="6" height="52" rx="3" fill="#f0e2b6" />
      </g>
      <g>
        <rect x="796" y="370" width="8" height="32" rx="3" fill="#f0e2b6" />
      </g>
      <circle cx="800" cy="400" r="6" fill="#f0e2b6" />
    </>
  )
}

// Dark hall with a stone goblet of blue fire
function Goblet() {
  return (
    <>
      <defs>
        <Glow id="gb-fire" color="#6fc8ff" />
        <linearGradient id="gb-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#8fd8ff" />
          <stop offset="100%" stopColor="#2a6dff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="800" cy="560" r="420" fill="url(#gb-fire)" opacity="0.55" />
      {range(8).map(i => (
        <rect key={i} x={i < 4 ? 80 + i * 150 : 1020 + (i - 4) * 150} y="120" width="60" height="880"
          fill="#050b18" opacity={0.6 + (i < 4 ? i : 7 - i) * 0.08} />
      ))}
      <path d="M560 1000 L640 860 H960 L1040 1000 Z" fill="#0a1426" />
      <g fill="#14233d">
        <path d="M730 860 h140 l-20 -40 h-100 z" />
        <rect x="785" y="720" width="30" height="100" />
        <path d="M690 600 Q700 720 800 730 Q900 720 910 600 Z" />
      </g>
      <g>
        <path d="M720 610 Q730 460 790 400 Q770 500 820 470 Q810 380 860 330 Q850 470 880 610 Z" fill="url(#gb-flame)" />
      </g>
    </>
  )
}

// Endless shelves of glowing orbs
function Prophecy() {
  const rows = []
  for (let depth = 0; depth < 5; depth++) {
    const s = 1 - depth * 0.17
    const yBase = 320 + depth * 35
    for (let shelf = 0; shelf < 5; shelf++) {
      const y = yBase + shelf * 110 * s
      for (const side of [-1, 1]) {
        const xEdge = 800 + side * (180 + depth * 95)
        const xFar = 800 + side * (700 - depth * 60)
        rows.push(<line key={`l${depth}${shelf}${side}`} x1={xEdge} y1={y} x2={xFar} y2={y}
          stroke="#203a6e" strokeWidth={4 * s} opacity={0.8 - depth * 0.12} />)
        for (let k = 0; k < 6; k++) {
          const x = xEdge + (xFar - xEdge) * (k + 0.5) / 6
          rows.push(<circle key={`o${depth}${shelf}${side}${k}`} cx={x} cy={y - 14 * s} r={12 * s}
            fill="#9fd4ff" opacity={0.25 + ((depth + shelf + k) % 4) * 0.12} />)
        }
      }
    }
  }
  return (
    <>
      <defs><Glow id="pr-glow" color="#5a9cff" opacity="0.5" /></defs>
      <ellipse cx="800" cy="520" rx="300" ry="420" fill="url(#pr-glow)" />
      {rows}
    </>
  )
}

// Candlelit dungeon with a bubbling cauldron and bottle shelves
function Potions() {
  return (
    <>
      <defs>
        <Glow id="po-brew" color="#b6ff6a" opacity="0.7" />
        <Glow id="po-candle" color="#ffcc66" />
      </defs>
      <path d="M0 0 H1600 V260 Q800 120 0 260 Z" fill="#080b05" />
      {[420, 1180].map((x, s) => (
        <g key={s}>
          {[380, 500, 620].map(y => (
            <g key={y}>
              <rect x={x - 220} y={y} width="440" height="10" fill="#2a1c0c" />
              {range(7).map(k => (
                <path key={k}
                  d={`M${x - 190 + k * 62} ${y} v-40 q0 -14 10 -18 v-14 h8 v14 q10 4 10 18 v40 z`}
                  fill={['#6b2a5a', '#2a5a6b', '#5a6b2a', '#8a5a1a'][(k + y) % 4]} opacity="0.75" />
              ))}
            </g>
          ))}
        </g>
      ))}
      {[620, 980].map(x => (
        <g key={x}>
          <circle cx={x} cy="660" r="90" fill="url(#po-candle)" opacity="0.6" />
          <rect x={x - 7} y="670" width="14" height="50" fill="#e8dcc0" />
          <ellipse cx={x} cy="660" rx="5" ry="11" fill="#ffd27a" />
        </g>
      ))}
      <ellipse cx="800" cy="700" rx="260" ry="140" fill="url(#po-brew)" />
      <path d="M640 760 Q630 900 800 920 Q970 900 960 760 Z" fill="#0c0f0a" />
      <ellipse cx="800" cy="760" rx="160" ry="26" fill="#9be35a" opacity="0.9" />
      <path d="M700 920 l-30 50 M900 920 l30 50" stroke="#0c0f0a" strokeWidth="18" />
    </>
  )
}

// Snowbound pine forest with a soft silver light between the trees
function Forest() {
  const tree = (x, base, h, fill, key) => (
    <path key={key} fill={fill}
      d={`M${x} ${base - h} L${x - h * 0.22} ${base - h * 0.55} H${x - h * 0.12} L${x - h * 0.3} ${base - h * 0.2} H${x - h * 0.16} L${x - h * 0.36} ${base} H${x + h * 0.36} L${x + h * 0.16} ${base - h * 0.2} H${x + h * 0.3} L${x + h * 0.12} ${base - h * 0.55} H${x + h * 0.22} Z`} />
  )
  return (
    <>
      <defs><Glow id="fo-light" color="#e8f2ff" opacity="0.8" /></defs>
      <circle cx="800" cy="720" r="240" fill="url(#fo-light)" />
      {range(14).map(i => tree(60 + i * 115, 820, 380 + ((i * 53) % 120), '#1d2a42', `b${i}`))}
      {range(9).map(i => tree(i < 5 ? 40 + i * 120 : 1080 + (i - 5) * 130, 920, 560 + ((i * 71) % 140), '#0b1222', `f${i}`))}
      <path d="M0 880 Q800 820 1600 880 V1000 H0 Z" fill="#dfe8f5" />
      <path d="M0 940 Q800 900 1600 950 V1000 H0 Z" fill="#c4d1e4" />
    </>
  )
}

// Castle under siege: a shimmering dome over towers, fire on the horizon
function Battle() {
  return (
    <>
      <defs>
        <radialGradient id="bt-shield" cx="50%" cy="100%" r="100%">
          <stop offset="70%" stopColor="#9fd4ff" stopOpacity="0" />
          <stop offset="96%" stopColor="#bfe3ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <Glow id="bt-fire" color="#ff7a2a" opacity="0.7" />
      </defs>
      <ellipse cx="800" cy="900" rx="900" ry="160" fill="url(#bt-fire)" />
      <path d="M140 820 A660 600 0 0 1 1460 820 Z" fill="url(#bt-shield)" />
      <g fill="#0b0406">
        <rect x="560" y="520" width="80" height="300" />
        <path d="M545 520 L600 420 L655 520 Z" />
        <rect x="960" y="480" width="90" height="340" />
        <path d="M945 480 L1005 370 L1065 480 Z" />
        <rect x="700" y="420" width="200" height="400" />
        <path d="M690 420 L800 260 L910 420 Z" />
        <rect x="430" y="640" width="740" height="180" />
        <path d="M0 820 Q400 780 800 820 T1600 810 V1000 H0 Z" />
      </g>
      {range(10).map(i => (
        <rect key={i} x={560 + (i % 5) * 110} y={560 + Math.floor(i / 5) * 120} width="14" height="24"
          fill="#ffb066" opacity="0.8" />
      ))}
    </>
  )
}

// House rooms for the result screen

function Gryffindor() {
  return (
    <>
      <defs>
        <Glow id="gr-fire" color="#ff8a2a" />
      </defs>
      <circle cx="800" cy="860" r="520" fill="url(#gr-fire)" opacity="0.6" />
      <path d="M420 1000 V640 Q800 520 1180 640 V1000 Z" fill="#2a0804" />
      <path d="M560 1000 V760 Q800 680 1040 760 V1000 Z" fill="#0d0201" />
      <g>
        <path d="M640 1000 Q680 860 740 820 Q730 900 800 860 Q790 780 860 740 Q850 880 960 1000 Z" fill="#ffb347" opacity="0.9" />
      </g>
      {[200, 1400].map(x => (
        <path key={x} d={`M${x - 90} 120 h180 v520 l-90 -60 l-90 60 z`} fill="#5a0b06" stroke="#c9952e" strokeWidth="6" />
      ))}
    </>
  )
}

function Slytherin() {
  return (
    <>
      <defs><Glow id="sl-water" color="#3fd99a" opacity="0.5" /></defs>
      <ellipse cx="800" cy="200" rx="700" ry="320" fill="url(#sl-water)" />
      {range(6).map(i => (
        <path key={i} d={`M0 ${120 + i * 70} Q400 ${100 + i * 70} 800 ${130 + i * 70} T1600 ${115 + i * 70}`}
          stroke="#8affd0" strokeOpacity="0.12" strokeWidth="3" fill="none" />
      ))}
      <path d="M0 1000 V560 Q160 440 320 560 V1000 Z M1280 1000 V560 Q1440 440 1600 560 V1000 Z" fill="#04140e" />
      {[200, 1400].map(x => (
        <path key={x} d={`M${x - 90} 220 h180 v500 l-90 -60 l-90 60 z`} fill="#0e3a26" stroke="#b8bec4" strokeWidth="6" />
      ))}
    </>
  )
}

function Ravenclaw() {
  return (
    <>
      <defs><Glow id="rv-sky" color="#9fb8ff" opacity="0.5" /></defs>
      <path d="M0 1000 V420 Q800 -80 1600 420 V1000 Z" fill="none" stroke="#c9a45c" strokeOpacity="0.25" strokeWidth="4" />
      <ellipse cx="800" cy="300" rx="600" ry="300" fill="url(#rv-sky)" />
      {/* Constellation lines */}
      <polyline points="560,220 640,170 740,210 820,150 900,200 1010,160" fill="none" stroke="#c9d8ff" strokeOpacity="0.4" strokeWidth="2" />
      {[[560, 220], [640, 170], [740, 210], [820, 150], [900, 200], [1010, 160]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="#ffffff" />
      ))}
      {range(7).map(i => (
        <rect key={i} x={i * 240} y="560" width="80" height="440" fill="#0b1430" />
      ))}
      {[200, 1400].map(x => (
        <path key={x} d={`M${x - 90} 160 h180 v500 l-90 -60 l-90 60 z`} fill="#1b2f6a" stroke="#a6824a" strokeWidth="6" />
      ))}
    </>
  )
}

function Hufflepuff() {
  return (
    <>
      <defs><Glow id="hp-sun" color="#ffd85c" opacity="0.7" /></defs>
      <circle cx="800" cy="180" r="420" fill="url(#hp-sun)" />
      {range(5).map(i => (
        <path key={i} d={`M${700 + i * 50} 0 L${400 + i * 200} 1000 L${460 + i * 200} 1000 Z`} fill="#ffe7a0" opacity="0.06" />
      ))}
      <path d="M0 1000 V700 Q800 560 1600 700 V1000 Z" fill="#241706" />
      {range(9).map(i => (
        <g key={i} transform={`translate(${100 + i * 175} ${700 - Math.sin(i) * 30})`}>
          <ellipse cx="0" cy="0" rx="50" ry="20" fill="#3a5a1a" />
          <ellipse cx="-18" cy="-14" rx="22" ry="10" fill="#4c7322" />
        </g>
      ))}
      {[200, 1400].map(x => (
        <path key={x} d={`M${x - 90} 120 h180 v500 l-90 -60 l-90 60 z`} fill="#c9a21a" stroke="#1a1208" strokeWidth="6" />
      ))}
    </>
  )
}

export const SCENE_ART = {
  hall: Hall,
  chessboard: Chessboard,
  chamber: Chamber,
  clocktower: Clocktower,
  goblet: Goblet,
  prophecy: Prophecy,
  potions: Potions,
  forest: Forest,
  battle: Battle,
  gryffindor: Gryffindor,
  slytherin: Slytherin,
  ravenclaw: Ravenclaw,
  hufflepuff: Hufflepuff,
}
