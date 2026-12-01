const WARLI_X = [72, 86, 100, 114, 128];

export function GullakArt({ cracked = false, seaming = false }) {
  return (
    <svg className="gullak-svg" viewBox="0 0 220 160" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="clayBody" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#df8358" />
          <stop offset="48%" stopColor="#b4562f" />
          <stop offset="100%" stopColor="#7a3217" />
        </radialGradient>
        <linearGradient id="clayShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a24824" />
          <stop offset="100%" stopColor="#6f2d14" />
        </linearGradient>
        <clipPath id="bellyClip">
          <ellipse cx="106" cy="84" rx="68" ry="48" />
        </clipPath>
      </defs>

      <path d="M40 76 C22 72, 16 56, 26 48 C34 42, 42 52, 34 60 C29 65, 22 61, 24 55" fill="none" stroke="#8f3f22" strokeWidth="5.5" strokeLinecap="round" />

      <g>
        <rect x="60" y="118" width="17" height="32" rx="7.5" fill="url(#clayShade)" stroke="#4e1e0d" strokeWidth="2" />
        <line x1="62" y1="133" x2="75" y2="133" stroke="#e9a824" strokeWidth="2" strokeLinecap="round" opacity=".8" />
        <line x1="62" y1="139" x2="75" y2="139" stroke="#fff1dc" strokeWidth="1.6" strokeLinecap="round" opacity=".75" />
      </g>
      <g>
        <rect x="130" y="118" width="17" height="32" rx="7.5" fill="url(#clayShade)" stroke="#4e1e0d" strokeWidth="2" />
        <line x1="132" y1="133" x2="145" y2="133" stroke="#e9a824" strokeWidth="2" strokeLinecap="round" opacity=".8" />
        <line x1="132" y1="139" x2="145" y2="139" stroke="#fff1dc" strokeWidth="1.6" strokeLinecap="round" opacity=".75" />
      </g>

      <path d="M132 42 C136 22, 148 16, 158 34 Z" fill="url(#clayShade)" stroke="#4e1e0d" strokeWidth="2" strokeLinejoin="round" />

      <ellipse cx="106" cy="84" rx="68" ry="48" fill="url(#clayBody)" stroke="#4e1e0d" strokeWidth="2.5" />

      <ellipse cx="86" cy="54" rx="38" ry="15" fill="#f6b38a" opacity=".26" />

      <g fill="#fff1dc" opacity=".88">
        <circle cx="62" cy="52" r="2.2" />
        <circle cx="72" cy="46" r="2.2" fill="#e9a824" />
        <circle cx="83" cy="42" r="2.2" />
        <circle cx="129" cy="42" r="2.2" />
        <circle cx="139" cy="46" r="2.2" fill="#e9a824" />
      </g>

      <g transform="translate(56, 86)" opacity=".9">
        <circle cx="0" cy="-5" r="2.6" fill="#fff1dc" />
        <circle cx="4.8" cy="-1.5" r="2.6" fill="#fff1dc" />
        <circle cx="3" cy="4.2" r="2.6" fill="#fff1dc" />
        <circle cx="-3" cy="4.2" r="2.6" fill="#fff1dc" />
        <circle cx="-4.8" cy="-1.5" r="2.6" fill="#fff1dc" />
        <circle cx="0" cy="0" r="2.4" fill="#e9a824" />
      </g>

      <g clipPath="url(#bellyClip)">
        <path d="M40 65 Q106 72 168 65" fill="none" stroke="#fff1dc" strokeWidth="1.2" opacity=".62" />
        <path d="M40 107 Q106 114 168 107" fill="none" stroke="#fff1dc" strokeWidth="1.2" opacity=".62" />
        {WARLI_X.map((x, idx) => (
          <g key={idx} transform={`translate(${x}, 86)`} stroke="#fff1dc" fill="#fff1dc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="0" cy="-13" r="3.4" stroke="none" />
            <polygon points="-6,-8.5 6,-8.5 0,0" stroke="none" />
            <polygon points="0,0 -6,9 6,9" stroke="none" />
            <path d="M-7.5 -4 L-4.2 -5.5 M4.2 -5.5 L7.5 -4 M-3 9 L-4.5 16 M3 9 L4.5 16" fill="none" />
          </g>
        ))}
      </g>

      <rect x="86" y="34" width="38" height="6" rx="3" fill="#2e1108" stroke="#e9a824" strokeWidth="1.1" strokeOpacity=".7" />

      <path d="M142 40 C145 18, 162 14, 171 42 Z" fill="url(#clayBody)" stroke="#4e1e0d" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M149 38 C151 24, 160 22, 165 38 Z" fill="#8f3f22" opacity=".55" />

      <ellipse cx="182" cy="84" rx="16" ry="14" fill="#c7663c" stroke="#4e1e0d" strokeWidth="2.4" />
      <ellipse cx="186" cy="84" rx="10" ry="11" fill="#df8860" stroke="#4e1e0d" strokeWidth="1.8" />
      <ellipse cx="184" cy="81" rx="2.2" ry="3.2" fill="#4a1d10" />
      <ellipse cx="190" cy="81" rx="2.2" ry="3.2" fill="#4a1d10" />

      <ellipse cx="159" cy="80" rx="6.5" ry="4" fill="#e67e66" opacity=".55" />

      <circle cx="155" cy="68" r="3.8" fill="#240c06" />
      <circle cx="156.3" cy="66.6" r="1.3" fill="#fffcf5" />

      <g>
        <rect x="74" y="121" width="18" height="31" rx="8" fill="url(#clayBody)" stroke="#4e1e0d" strokeWidth="2.2" />
        <line x1="76.5" y1="136" x2="89.5" y2="136" stroke="#e9a824" strokeWidth="2" strokeLinecap="round" opacity=".9" />
        <line x1="76.5" y1="142" x2="89.5" y2="142" stroke="#fff1dc" strokeWidth="1.6" strokeLinecap="round" opacity=".85" />
      </g>
      <g>
        <rect x="142" y="120" width="18" height="31" rx="8" fill="url(#clayBody)" stroke="#4e1e0d" strokeWidth="2.2" />
        <line x1="144.5" y1="135" x2="157.5" y2="135" stroke="#e9a824" strokeWidth="2" strokeLinecap="round" opacity=".9" />
        <line x1="144.5" y1="141" x2="157.5" y2="141" stroke="#fff1dc" strokeWidth="1.6" strokeLinecap="round" opacity=".85" />
      </g>

      {cracked && (
        <g stroke="#2c1008" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M104 40 L98 58 L112 72 L102 92 L114 114" />
          <path d="M98 58 L76 68 L62 84" />
          <path d="M112 72 L138 66 L156 78" />
          <path d="M102 92 L82 104" />
        </g>
      )}

      {seaming && (
        <g className="gullak-seams">
          <path className="gullak-seam-line" pathLength="1" d="M104 40 L98 58 L112 72 L102 92 L114 114" />
          <path className="gullak-seam-line" pathLength="1" d="M98 58 L76 68 L62 84" />
          <path className="gullak-seam-line" pathLength="1" d="M112 72 L138 66 L156 78" />
          <path className="gullak-seam-line" pathLength="1" d="M102 92 L82 104" />
          <g clipPath="url(#bellyClip)">
            <rect className="gullak-shine" x="-60" y="20" width="44" height="130" transform="skewX(-20)" fill="rgba(255, 252, 245, .42)" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function GullakStageDecor({ state, mobile = false }) {
  const viewH = mobile ? 800 : 480;
  const floorY = mobile ? 600 : 346;
  const shelfOffset = mobile ? 32 : 0;
  const lineStep = mobile ? 48 : 38;

  return (
    <svg className="gullak-decor" viewBox={`0 0 900 ${viewH}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="shelfTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a3520" />
          <stop offset="100%" stopColor="#5a2414" />
        </linearGradient>
        <linearGradient id="shelfEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a1d10" />
          <stop offset="100%" stopColor="#2e1008" />
        </linearGradient>
        <radialGradient id="diyaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4c4" stopOpacity=".68" />
          <stop offset="38%" stopColor="#ffae34" stopOpacity=".28" />
          <stop offset="100%" stopColor="#ff8c1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diyaFlameOuter" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff6f15" />
          <stop offset="48%" stopColor="#ffb72b" />
          <stop offset="100%" stopColor="#ffe98f" />
        </linearGradient>
        <linearGradient id="diyaFlameInner" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fffbe8" />
          <stop offset="100%" stopColor="#ffd86b" />
        </linearGradient>
        <linearGradient id="brassDiya" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9c6818" />
          <stop offset="45%" stopColor="#f5c962" />
          <stop offset="100%" stopColor="#825310" />
        </linearGradient>
      </defs>

      <rect x="0" y={floorY} width="900" height={viewH - floorY} fill="#17284d" />
      <line x1="0" y1={floorY} x2="900" y2={floorY} stroke="rgba(237, 212, 154, .28)" strokeWidth="1.5" />
      <line x1="0" y1={floorY + lineStep} x2="900" y2={floorY + lineStep} stroke="rgba(255, 248, 234, .06)" strokeWidth="1" />
      <line x1="0" y1={floorY + lineStep * 2} x2="900" y2={floorY + lineStep * 2} stroke="rgba(255, 248, 234, .05)" strokeWidth="1" />
      <line x1="0" y1={floorY + lineStep * 3} x2="900" y2={floorY + lineStep * 3} stroke="rgba(255, 248, 234, .04)" strokeWidth="1" />

      <g transform={`translate(0, ${shelfOffset})`}>
        <g>
          <path d="M274 162 L292 162 L274 186 Z" fill="#3a160b" stroke="#240c06" strokeWidth="1.2" />
          <path d="M626 162 L608 162 L626 186 Z" fill="#3a160b" stroke="#240c06" strokeWidth="1.2" />
          <polygon points="248,144 652,144 644,154 256,154" fill="url(#shelfTop)" stroke="#2e1008" strokeWidth="1.2" />
          <rect x="248" y="154" width="404" height="10" rx="2" fill="url(#shelfEdge)" stroke="#240c06" strokeWidth="1.2" />
          <line x1="278" y1="149" x2="412" y2="149" stroke="#994b30" strokeWidth="1" opacity=".55" />
          <line x1="468" y1="149" x2="618" y2="149" stroke="#994b30" strokeWidth="1" opacity=".55" />
        </g>

        {state === "whole" && <ellipse cx="450" cy="149" rx="94" ry="7" fill="rgba(16, 10, 8, .44)" />}

        <g transform="translate(598, 136)">
          <circle className="diya-glow" cx="13" cy="-9" r="38" fill="url(#diyaGlow)" />
          <path d="M-14 4 Q0 14 16 4 L12 10 Q0 16 -10 10 Z" fill="url(#brassDiya)" stroke="#4e2e06" strokeWidth="1.2" />
          <ellipse cx="1" cy="4" rx="14" ry="4" fill="#6b3e0a" stroke="#e9a824" strokeWidth="1" />
          <path d="M11 4 Q13 1.5 13.5 0" stroke="#3b2009" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <path className="diya-flame-outer" d="M13.5 -20 C18.5 -11, 19.5 -2, 13.5 1 C7.5 -2, 8.5 -11, 13.5 -20 Z" fill="url(#diyaFlameOuter)" />
          <path className="diya-flame-inner" d="M13.5 -13 C16.3 -7, 16.8 -2, 13.5 .5 C10.2 -2, 10.7 -7, 13.5 -13 Z" fill="url(#diyaFlameInner)" />
          <circle className="diya-spark" cx="13.5" cy="-19" r="1.4" fill="#ffe694" />
        </g>
      </g>
    </svg>
  );
}
