// An original house banner: a shield of woven cloth in the house colours,
// with an embossed gold rim and emblem lit like polished metal.

const EMBLEMS = {
  // Lion head with a pointed mane, facing forward
  gryffindor: (
    <>
      <path d="M120 68 L131 87 L148 74 L151 95 L172 90 L167 111 L188 114 L175 131 L194 142 L175 153 L188 170 L167 173 L172 194 L151 189 L148 210 L131 197 L120 216 L109 197 L92 210 L89 189 L68 194 L73 173 L52 170 L65 153 L46 142 L65 131 L52 114 L73 111 L68 90 L89 95 L92 74 L109 87 Z" />
      <path d="M120 98 C96 98 84 116 86 140 C88 166 102 186 120 190 C138 186 152 166 154 140 C156 116 144 98 120 98 Z" />
      <path d="M100 132 l12 4 M140 132 l-12 4" />
      <path d="M120 140 v18 M110 160 l10 -4 l10 4" />
      <path d="M108 172 q12 8 24 0" />
    </>
  ),
  // Serpent rising in an S coil
  slytherin: (
    <>
      <path d="M138 100 C108 110 84 126 100 150 C116 172 158 160 152 188 C146 212 102 214 88 196" />
      <path d="M88 196 C80 186 86 178 94 182" />
      <path d="M134 74 L160 84 L152 104 L128 98 Z" />
      <path d="M160 92 l14 -2 m-14 2 l12 8" />
      <circle cx="146" cy="88" r="2.5" />
    </>
  ),
  // Eagle with wings spread
  ravenclaw: (
    <>
      <path d="M120 96 C104 96 98 112 104 128 L96 186 L120 206 L144 186 L136 128 C142 112 136 96 120 96 Z" />
      <path d="M104 126 C84 110 64 96 44 92 C56 110 64 126 80 140 C70 142 62 148 58 158 C76 158 92 152 102 142" />
      <path d="M136 126 C156 110 176 96 196 92 C184 110 176 126 160 140 C170 142 178 148 182 158 C164 158 148 152 138 142" />
      <path d="M114 108 l-10 6 l12 2" />
      <circle cx="122" cy="106" r="3" />
    </>
  ),
  // Badger head with striped face
  hufflepuff: (
    <>
      <path d="M120 82 C88 82 70 108 72 138 C74 172 96 200 120 206 C144 200 166 172 168 138 C170 108 152 82 120 82 Z" />
      <path d="M108 88 C106 120 108 160 116 196 M132 88 C134 120 132 160 124 196" />
      <path d="M80 92 c-8 -10 -4 -22 10 -20 M160 92 c8 -10 4 -22 -10 -20" />
      <circle cx="98" cy="140" r="4" />
      <circle cx="142" cy="140" r="4" />
      <path d="M114 178 h12 l-6 8 z" />
    </>
  ),
}

export default function Crest({ houseKey, primary, secondary }) {
  const id = `crest-${houseKey}`
  return (
    <svg className="crest-svg" viewBox="0 0 240 290" role="img" aria-label={`${houseKey} crest`}>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a5a1a" />
          <stop offset="25%" stopColor="#f5d76e" />
          <stop offset="50%" stopColor="#b8892f" />
          <stop offset="70%" stopColor="#fff1b0" />
          <stop offset="100%" stopColor="#8a6420" />
        </linearGradient>
        <linearGradient id={`${id}-cloth`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={primary} stopOpacity="1" />
          <stop offset="55%" stopColor={primary} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`${id}-sheen`} cx="30%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        {/* Woven cloth texture */}
        <filter id={`${id}-weave`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" seed="4" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        {/* Polished metal: a soft light from the top left */}
        <filter id={`${id}-metal`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="blur" />
          <feSpecularLighting in="blur" surfaceScale="4" specularConstant="1.1" specularExponent="22"
            lightingColor="#fff6d8" result="spec">
            <fePointLight x="-40" y="-60" z="160" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.9" k4="0" result="lit" />
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <path id={`${id}-shape`} d="M20 18 H220 V150 Q220 238 120 278 Q20 238 20 150 Z" fill={`url(#${id}-cloth)`} />
      <path d="M20 18 H220 V150 Q220 238 120 278 Q20 238 20 150 Z" fill="#ffffff" filter={`url(#${id}-weave)`} />
      <path d="M20 18 H220 V150 Q220 238 120 278 Q20 238 20 150 Z" fill={`url(#${id}-sheen)`} />
      {/* Diagonal band in the second house colour */}
      <path d="M20 40 L200 18 H220 V40 L40 62 H20 Z" fill={secondary} opacity="0.35" />

      <g filter={`url(#${id}-metal)`}>
        <path d="M20 18 H220 V150 Q220 238 120 278 Q20 238 20 150 Z" fill="none"
          stroke={`url(#${id}-gold)`} strokeWidth="10" strokeLinejoin="round" />
        <path d="M34 32 H206 V150 Q206 228 120 262 Q34 228 34 150 Z" fill="none"
          stroke={`url(#${id}-gold)`} strokeWidth="2" opacity="0.8" />
        <g fill="none" stroke={`url(#${id}-gold)`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          {EMBLEMS[houseKey]}
        </g>
      </g>
    </svg>
  )
}
