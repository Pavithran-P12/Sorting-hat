// A wax seal pressed with the house emblem. Flat wax, a pressed ring and
// an emblem drawn twice (a dark groove and a pale edge) so it reads as
// an impression, without gradients or glow.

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

const EDGE = "M240.0 120.0 L232.1 134.8 L229.2 149.2 L225.1 163.5 L219.3 177.3 L210.2 189.2 L202.1 202.1 L187.2 207.6 L176.9 218.6 L166.0 231.2 L147.9 224.0 L134.8 232.4 L120.0 239.1 L105.2 232.7 L92.3 223.5 L73.8 231.6 L63.4 218.0 L52.2 208.4 L38.6 201.4 L29.1 189.7 L21.4 176.9 L14.2 163.8 L11.6 149.1 L7.5 134.8 L0.1 120.0 L13.8 106.0 L9.3 90.3 L10.2 74.5 L22.7 63.8 L34.3 54.2 L34.3 34.3 L51.1 30.2 L65.1 25.0 L75.3 12.0 L90.5 9.7 L105.2 7.3 L120.0 6.5 L134.9 7.0 L149.2 10.8 L165.6 10.0 L173.7 27.0 L190.3 28.4 L204.0 36.0 L208.0 52.5 L214.9 65.2 L231.7 73.7 L229.4 90.7 L227.4 105.9 Z"

export default function WaxSeal({ houseKey, wax, groove, edge }) {
  return (
    <svg className="seal" viewBox="0 0 240 240" role="img" aria-label="House seal">
      <path d={EDGE} fill={wax} />
      <circle cx="120" cy="120" r="92" fill="none" stroke={groove} strokeWidth="5" />
      <circle cx="120" cy="120" r="84" fill="none" stroke={edge} strokeWidth="1.5" opacity="0.5" />
      <g transform="translate(120 120) scale(0.62) translate(-120 -142)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke={edge} strokeWidth="9" opacity="0.45" transform="translate(-2 -2)">{EMBLEMS[houseKey]}</g>
        <g stroke={groove} strokeWidth="9">{EMBLEMS[houseKey]}</g>
      </g>
    </svg>
  )
}
