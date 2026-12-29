// Small drawings that stand in for live video. Each one hints at a real project.

function Flight() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="180" fill="#8fc7de" />
      <g className="flight-horizon">
        <rect x="-80" y="96" width="480" height="200" fill="#6d8f4e" />
        <path d="M-80 96 L20 62 L74 92 L130 48 L196 96 Z" fill="#53724a" />
        <path d="M150 96 L232 58 L300 96 Z" fill="#617f4d" />
        <path d="M128 296 L156 96 L164 96 L192 296 Z" fill="#4a4f55" />
        <path d="M159 290 V210 M160 190 V160 M160 146 V130 M160 120 V112" stroke="#f3f1e6" strokeWidth="2.5" />
      </g>
      <g stroke="#14232e" strokeWidth="3" fill="none">
        <path d="M112 90 H146 L152 98 M208 90 H174 L168 98" />
        <circle cx="160" cy="90" r="2.5" fill="#14232e" />
      </g>
    </svg>
  )
}

function SeeThrough() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="180" fill="#d9cfc0" />
      <rect y="128" width="320" height="52" fill="#a88f73" />
      <path d="M58 76 h50 l-5 52 h-40 Z" fill="#3b6f8f" />
      <path d="M107 86 c20 0 18 28 -3 28" stroke="#3b6f8f" strokeWidth="7" fill="none" />
      <rect x="196" y="38" width="66" height="90" rx="3" fill="#f7f4ec" />
      <path d="M206 54 h46 M206 66 h46 M206 78 h34 M206 90 h46 M206 102 h24" stroke="#6b7176" strokeWidth="4" />
      <g className="see-box see-cup">
        <rect x="48" y="64" width="86" height="72" fill="none" stroke="#14232e" strokeWidth="3" />
        <rect x="48" y="46" width="42" height="19" fill="#14232e" />
        <text x="69" y="60" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">cup</text>
      </g>
      <g className="see-box see-page">
        <rect x="186" y="28" width="86" height="108" fill="none" stroke="#14232e" strokeWidth="3" />
        <rect x="186" y="10" width="86" height="19" fill="#14232e" />
        <text x="229" y="24" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">reading…</text>
      </g>
    </svg>
  )
}

function Onyva() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="180" fill="#1f3b2d" />
      <text x="28" y="38" fill="#f3f7ee" fontSize="19" fontWeight="650">Where to next?</text>
      {[
        ['Mont-Tremblant', 54, 'a'],
        ['Gaspésie', 86, 'b'],
        ['Banff', 118, 'c'],
      ].map(([name, y, k]) => (
        <g key={k}>
          <rect x="28" y={y} width="264" height="26" rx="4" fill="#2c4a39" />
          <rect className={`vote vote-${k}`} x="28" y={y} width="264" height="26" rx="4" fill="#3f7d45" />
          <text x="40" y={y + 18} fill="#fff" fontSize="14" fontWeight="600">{name}</text>
        </g>
      ))}
    </svg>
  )
}

function NetDns() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="180" fill="#ece9f2" />
      <text x="28" y="48" fill="#4c4660" fontSize="15">Device found on the network</text>
      <g className="dns dns-before">
        <text x="28" y="98" fill="#a2324a" fontSize="36" fontWeight="700">Montr??al</text>
        <text x="28" y="136" fill="#4c4660" fontSize="15">read as ASCII</text>
      </g>
      <g className="dns dns-after">
        <text x="28" y="98" fill="#1d2f3a" fontSize="36" fontWeight="700">Montréal</text>
        <text x="28" y="136" fill="#4c4660" fontSize="15">read as UTF-8</text>
      </g>
    </svg>
  )
}

export const scenes = { flight: Flight, seethrough: SeeThrough, onyva: Onyva, netdns: NetDns }
