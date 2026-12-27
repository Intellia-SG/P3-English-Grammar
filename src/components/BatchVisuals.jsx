// Batch 1 Bespoke Labelled 2D SVG Educational Illustrations (Lessons 1–4)
export function BatchVisual({ id }) {
  switch (id) {
    case 'b1-countable-5':
      return (
        <svg viewBox="0 0 600 128" role="img" aria-label="1 apple, 2 books, 3 pencils, 4 balls, 5 stars" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, icon: '🍎', label: '1 apple', bg: '#FEF2F2', bd: '#DC2626' },
            { x: 125, icon: '📚', label: '2 books', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 244, icon: '✏️', label: '3 pencils', bg: '#FFFBEB', bd: '#D97706' },
            { x: 363, icon: '⚽', label: '4 balls', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 482, icon: '⭐', label: '5 stars', bg: '#F5F3FF', bd: '#7C3AED' },
          ].map((c) => (
            <g key={c.label} transform={`translate(${c.x},10)`}>
              <rect width="112" height="106" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="56" y="54" textAnchor="middle" fontSize="34">{c.icon}</text>
              <text x="56" y="88" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">{c.label}</text>
            </g>
          ))}
        </svg>
      );

    case 'b1-uncountable-4':
      return (
        <svg viewBox="0 0 600 128" role="img" aria-label="Glass of water, bowl of rice, sugar jar, milk bottle" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, icon: '🥛', label: 'Glass of water', sub: 'uncountable', bg: '#EFF6FF', bd: '#0284C7' },
            { x: 158, icon: '🍚', label: 'Bowl of rice', sub: 'uncountable', bg: '#FFFBEB', bd: '#B45309' },
            { x: 306, icon: '🫙', label: 'Sugar jar', sub: 'uncountable', bg: '#FDF2F8', bd: '#BE185D' },
            { x: 454, icon: '🍼', label: 'Milk bottle', sub: 'uncountable', bg: '#F0FDFA', bd: '#0F766E' },
          ].map((c) => (
            <g key={c.label} transform={`translate(${c.x},10)`}>
              <rect width="136" height="106" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="68" y="48" textAnchor="middle" fontSize="32">{c.icon}</text>
              <text x="68" y="76" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">{c.label}</text>
              <text x="68" y="94" textAnchor="middle" fill="#64748B" fontFamily="Andika,sans-serif" fontSize="11">{c.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'b1-irregular-match':
      return (
        <svg viewBox="0 0 600 126" role="img" aria-label="Irregular plural pairs: child to children, mouse to mice, tooth to teeth" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, a: '1 child', b: 'children', icon: '🧒 → 🧒🧒', bg: '#EEF2FF', bd: '#4F46E5' },
            { x: 210, a: '1 mouse', b: 'mice', icon: '🐭 → 🐭🐭', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 410, a: '1 tooth', b: 'teeth', icon: '🦷 → 🦷🦷', bg: '#FFFBEB', bd: '#B45309' },
          ].map((c) => (
            <g key={c.a} transform={`translate(${c.x},10)`}>
              <rect width="180" height="104" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="90" y="44" textAnchor="middle" fontSize="24">{c.icon}</text>
              <text x="90" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">{c.a}</text>
              <text x="90" y="92" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">→ {c.b}</text>
            </g>
          ))}
        </svg>
      );

    case 'b1-riyas-bag':
      return (
        <svg viewBox="0 0 600 130" role="img" aria-label="Riya holding her bag showing ownership" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="16" y="14" width="160" height="102" rx="16" fill="#FDF2F8" stroke="#BE185D" strokeWidth="2.6" />
          <text x="96" y="58" textAnchor="middle" fontSize="38">👧</text>
          <text x="96" y="94" textAnchor="middle" fill="#BE185D" fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">Owner: Riya</text>
          <line x1="184" y1="65" x2="278" y2="65" stroke="#6D28D9" strokeWidth="4" />
          <polygon points="278,56 296,65 278,74" fill="#6D28D9" />
          <text x="234" y="52" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">belongs to</text>
          <rect x="304" y="14" width="280" height="102" rx="16" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.6" />
          <text x="366" y="68" textAnchor="middle" fontSize="42">🎒</text>
          <text x="486" y="56" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="20" fontWeight="800">Riya’s Bag</text>
          <text x="486" y="82" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Add ’s for 1 owner!</text>
        </svg>
      );

    case 'b1-girl-singing':
      return (
        <svg viewBox="0 0 600 118" role="img" aria-label="The girl who sings" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="40" y="10" width="520" height="98" rx="18" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.6" />
          <text x="120" y="70" textAnchor="middle" fontSize="46">🎤👧</text>
          <text x="355" y="54" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="21" fontWeight="800">The girl who sings.</text>
          <text x="355" y="80" textAnchor="middle" fill="#1D4ED8" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">WHO connects information about a person</text>
        </svg>
      );

    case 'b1-which-items':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="Book, dog and toy examples for which" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, icon: '📘', label: 'The book which…', sub: 'thing', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 210, icon: '🐶', label: 'The dog which…', sub: 'animal', bg: '#FFFBEB', bd: '#B45309' },
            { x: 410, icon: '🧸', label: 'The toy which…', sub: 'object', bg: '#F5F3FF', bd: '#6D28D9' },
          ].map((c) => (
            <g key={c.label} transform={`translate(${c.x},10)`}>
              <rect width="180" height="100" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="90" y="46" textAnchor="middle" fontSize="30">{c.icon}</text>
              <text x="90" y="72" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">{c.label}</text>
              <text x="90" y="90" textAnchor="middle" fill="#64748B" fontFamily="Andika,sans-serif" fontSize="11">{c.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'b1-boy-kick':
      return (
        <svg viewBox="0 0 600 128" role="img" aria-label="Boy kicking football labelled Subject, Verb, Object" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="14" width="166" height="100" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
          <text x="95" y="54" textAnchor="middle" fontSize="34">🧒</text>
          <text x="95" y="80" textAnchor="middle" fill="#4F46E5" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">SUBJECT</text>
          <text x="95" y="99" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">Boy</text>
          <line x1="184" y1="64" x2="210" y2="64" stroke="#6D28D9" strokeWidth="3.5" />
          <polygon points="210,57 222,64 210,71" fill="#6D28D9" />
          <rect x="226" y="14" width="148" height="100" rx="14" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.5" />
          <text x="300" y="54" textAnchor="middle" fontSize="32">👟</text>
          <text x="300" y="80" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">VERB</text>
          <text x="300" y="99" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">kicked</text>
          <line x1="380" y1="64" x2="406" y2="64" stroke="#0F766E" strokeWidth="3.5" />
          <polygon points="406,57 418,64 406,71" fill="#0F766E" />
          <rect x="422" y="14" width="166" height="100" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.5" />
          <text x="505" y="54" textAnchor="middle" fontSize="34">⚽</text>
          <text x="505" y="80" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">OBJECT</text>
          <text x="505" y="99" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">the ball</text>
        </svg>
      );

    case 'b1-intransitive-3':
      return (
        <svg viewBox="0 0 600 122" role="img" aria-label="Sleeping baby, flying birds, shining sun" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, icon: '👶💤', label: 'The baby sleeps.', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 210, icon: '🕊️', label: 'Birds fly.', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 410, icon: '☀️', label: 'The sun shines.', bg: '#FFFBEB', bd: '#B45309' },
          ].map((c) => (
            <g key={c.label} transform={`translate(${c.x},10)`}>
              <rect width="180" height="102" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="90" y="48" textAnchor="middle" fontSize="32">{c.icon}</text>
              <text x="90" y="76" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">{c.label}</text>
              <text x="90" y="94" textAnchor="middle" fill="#64748B" fontFamily="Andika,sans-serif" fontSize="11">no object needed</text>
            </g>
          ))}
        </svg>
      );

    case 'b1-three-balls':
      return (
        <svg viewBox="0 0 600 144" role="img" aria-label="Three balls labelled Small, Bigger and Biggest" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="8" y="8" width="584" height="128" rx="16" fill="#FAF9FD" stroke="#E2E0EF" strokeWidth="2" />
          <circle cx="110" cy="84" r="18" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
          <text x="110" y="122" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">Small (Positive)</text>
          <circle cx="290" cy="72" r="30" fill="#A78BFA" stroke="#6D28D9" strokeWidth="3" />
          <text x="290" y="122" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">Bigger (Comparative)</text>
          <circle cx="486" cy="58" r="44" fill="#34D399" stroke="#047857" strokeWidth="3" />
          <text x="486" y="122" textAnchor="middle" fill="#047857" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">Biggest (Superlative)</text>
        </svg>
      );

    case 'b1-red-ball-order':
      return (
        <svg viewBox="0 0 600 146" role="img" aria-label="Adjective order labels for a beautiful small red ball and a big old brown wooden table" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="8" y="8" width="584" height="60" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.2" />
          <text x="50" y="45" textAnchor="middle" fontSize="30">🔴</text>
          <text x="330" y="34" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="15.5" fontWeight="800">A beautiful (Opinion) · small (Size) · red (Colour) ball</text>
          <text x="330" y="55" textAnchor="middle" fill="#DC2626" fontFamily="Andika,sans-serif" fontSize="12" fontWeight="700">→ A beautiful small red ball</text>
          <rect x="8" y="78" width="584" height="60" rx="12" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.2" />
          <text x="50" y="116" textAnchor="middle" fontSize="30">🪑</text>
          <text x="330" y="104" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">A big (Size) · old (Age) · brown (Colour) · wooden table</text>
          <text x="330" y="125" textAnchor="middle" fill="#B45309" fontFamily="Andika,sans-serif" fontSize="12" fontWeight="700">→ A big old brown wooden table</text>
        </svg>
      );

    /* ===== BATCH 2 VISUALS (Lessons 5–8) ===== */
    case 'b2-freq-scale':
      return (
        <svg viewBox="0 0 600 132" role="img" aria-label="Horizontal frequency scale from Always 100% to Never 0%" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <defs>
            <linearGradient id="freqGrad" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#15803D" />
              <stop offset="35%" stopColor="#0D9488" />
              <stop offset="68%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          <rect x="20" y="42" width="560" height="22" rx="11" fill="url(#freqGrad)" />
          {[
            { x: 38, pct: '100%', lbl: 'Always' },
            { x: 132, pct: '85%', lbl: 'Usually' },
            { x: 222, pct: '70%', lbl: 'Often' },
            { x: 312, pct: '50%', lbl: 'Sometimes' },
            { x: 405, pct: '30%', lbl: 'Occasionally' },
            { x: 492, pct: '10%', lbl: 'Rarely' },
            { x: 562, pct: '0%', lbl: 'Never' },
          ].map((pt) => (
            <g key={pt.lbl}>
              <circle cx={pt.x} cy="53" r="7" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
              <text x={pt.x} y="28" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">{pt.pct}</text>
              <text x={pt.x} y="92" textAnchor="middle" fill="#334155" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">{pt.lbl}</text>
            </g>
          ))}
          <text x="300" y="118" textAnchor="middle" fill="#64748B" fontFamily="Andika,sans-serif" fontSize="11.5">Every time  ←  How Often?  →  Not even once</text>
        </svg>
      );

    case 'b2-adverb-combo':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="Colour-coded sentence showing HOW, WHERE and WHEN" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="8" y="10" width="584" height="100" rx="16" fill="#FAF9FD" stroke="#E2E0EF" strokeWidth="2" />
          <text x="300" y="42" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="16.5" fontWeight="800">
            She sings beautifully at home every morning.
          </text>
          <rect x="26" y="58" width="174" height="40" rx="10" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2" />
          <text x="113" y="83" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">HOW = Beautifully</text>
          <rect x="213" y="58" width="174" height="40" rx="10" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2" />
          <text x="300" y="83" textAnchor="middle" fill="#0F766E" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">WHERE = At home</text>
          <rect x="400" y="58" width="174" height="40" rx="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <text x="487" y="83" textAnchor="middle" fill="#B45309" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">WHEN = Every morning</text>
        </svg>
      );

    case 'b2-article-sounds':
      return (
        <svg viewBox="0 0 600 132" role="img" aria-label="Starting sound comparison card for A versus AN" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="10" y="10" width="282" height="112" rx="16" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.6" />
          <text x="151" y="38" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="17" fontWeight="800">A + Consonant Sound</text>
          <text x="151" y="64" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">“yu” sound → a university</text>
          <text x="151" y="86" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">“yu” sound → a European country</text>
          <text x="151" y="108" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="12">a cat · a book · a useful idea</text>
          <rect x="308" y="10" width="282" height="112" rx="16" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.6" />
          <text x="449" y="38" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="17" fontWeight="800">AN + Vowel Sound</text>
          <text x="449" y="64" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">silent “h” → an hour</text>
          <text x="449" y="86" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">silent “h” → an honest man</text>
          <text x="449" y="108" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="12">an apple · an elephant · an orange</text>
        </svg>
      );

    case 'b2-room-preps':
      return (
        <svg viewBox="0 0 600 140" role="img" aria-label="Labelled room positions: IN, ON, UNDER, BEHIND, BETWEEN, NEXT TO, IN FRONT OF" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, y: 10, w: 140, lbl: 'IN', desc: 'inside box', icon: '📦', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 155, y: 10, w: 140, lbl: 'ON', desc: 'on surface', icon: '🪑', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 304, y: 10, w: 140, lbl: 'UNDER', desc: 'below desk', icon: '⬇️', bg: '#FFFBEB', bd: '#B45309' },
            { x: 453, y: 10, w: 140, lbl: 'BEHIND', desc: 'at the back', icon: '🚪', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 46, y: 74, w: 162, lbl: 'BETWEEN', desc: '2 boxes', icon: '📦●📦', bg: '#EEF2FF', bd: '#4F46E5' },
            { x: 219, y: 74, w: 162, lbl: 'NEXT TO', desc: 'beside chair', icon: '🪑●', bg: '#E8F8EE', bd: '#15803D' },
            { x: 392, y: 74, w: 162, lbl: 'IN FRONT OF', desc: 'facing ahead', icon: '●🚪', bg: '#FDF2F8', bd: '#BE185D' },
          ].map((c) => (
            <g key={c.lbl} transform={`translate(${c.x},${c.y})`}>
              <rect width={c.w} height="56" rx="12" fill={c.bg} stroke={c.bd} strokeWidth="2.2" />
              <text x={c.w / 2} y="24" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">{c.lbl}</text>
              <text x={c.w / 2} y="44" textAnchor="middle" fill="#334155" fontFamily="Andika,sans-serif" fontSize="11.5" fontWeight="700">{c.icon} {c.desc}</text>
            </g>
          ))}
        </svg>
      );

    case 'b2-time-pyramid':
      return (
        <svg viewBox="0 0 600 144" role="img" aria-label="Three-level AT ON IN time pyramid" style={{ width: '100%', maxWidth: 560, margin: '0 auto' }}>
          <polygon points="300,8 220,52 380,52" fill="#6D28D9" />
          <text x="300" y="39" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">AT · 7 AM · noon</text>
          <polygon points="212,58 388,58 446,96 154,96" fill="#0F766E" />
          <text x="300" y="83" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">ON · Monday · 25 December</text>
          <polygon points="146,102 454,102 520,138 80,138" fill="#1D4ED8" />
          <text x="300" y="126" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">IN · 2026 · January · summer · morning</text>
        </svg>
      );

    case 'b2-conj-3cards':
      return (
        <svg viewBox="0 0 600 118" role="img" aria-label="AND adds, BUT shows opposite ideas, OR gives a choice" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, t: 'AND', s: 'Adding (+)', ex: 'I read and write.', bg: '#E8F8EE', bd: '#15803D' },
            { x: 210, t: 'BUT', s: 'Opposite ideas (↔)', ex: 'poor but honest', bg: '#FFFBEB', bd: '#B45309' },
            { x: 410, t: 'OR', s: 'Choice (?)', ex: 'tea or coffee?', bg: '#EFF6FF', bd: '#1D4ED8' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},10)`}>
              <rect width="180" height="98" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.5" />
              <text x="90" y="34" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="18" fontWeight="800">{c.t}</text>
              <text x="90" y="58" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">{c.s}</text>
              <text x="90" y="80" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    /* === BATCH 3 VISUALS (Lessons 9–12) === */
    case 'b3-now-vs-yesterday':
      return (
        <svg viewBox="0 0 600 138" role="img" aria-label="NOW Present Continuous vs YESTERDAY Past Continuous timeline" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="8" y="8" width="278" height="122" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="147" y="34" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">NOW · Present Continuous</text>
          <text x="147" y="64" textAnchor="middle" fontSize="28">📖</text>
          <text x="147" y="92" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="14" fontWeight="700">She is reading a book.</text>
          <text x="147" y="114" textAnchor="middle" fill="#1D4ED8" fontFamily="Andika,sans-serif" fontSize="11.5">am / is / are + verb-ing</text>

          <rect x="314" y="8" width="278" height="122" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <text x="453" y="34" textAnchor="middle" fill="#B45309" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">YESTERDAY · Past Continuous</text>
          <text x="453" y="64" textAnchor="middle" fontSize="28">📖</text>
          <text x="453" y="92" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="14" fontWeight="700">She was reading a book.</text>
          <text x="453" y="114" textAnchor="middle" fill="#B45309" fontFamily="Andika,sans-serif" fontSize="11.5">was / were + verb-ing</text>
        </svg>
      );

    case 'b3-perfect-timeline':
      return (
        <svg viewBox="0 0 600 132" role="img" aria-label="Past Perfect timeline showing earlier action before later past action" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <line x1="40" y1="74" x2="556" y2="74" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <polygon points="556,66 574,74 556,82" fill="#94A3B8" />
          <rect x="44" y="14" width="220" height="44" rx="10" fill="#6D28D9" />
          <text x="154" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">1ST · PAST PERFECT</text>
          <text x="154" y="50" textAnchor="middle" fill="#EDE9FE" fontFamily="Andika,sans-serif" fontSize="11.5">I had finished homework</text>
          <circle cx="154" cy="74" r="9" fill="#6D28D9" />

          <rect x="308" y="14" width="204" height="44" rx="10" fill="#0F766E" />
          <text x="410" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">2ND · SIMPLE PAST</text>
          <text x="410" y="50" textAnchor="middle" fill="#CCFBF1" fontFamily="Andika,sans-serif" fontSize="11.5">my mother arrived</text>
          <circle cx="410" cy="74" r="9" fill="#0F766E" />

          <text x="300" y="110" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">I had finished my homework before my mother arrived.</text>
        </svg>
      );

    case 'b3-compound-join':
      return (
        <svg viewBox="0 0 600 106" role="img" aria-label="Two independent clauses joined by a conjunction" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="20" width="212" height="62" rx="12" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="118" y="47" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">CLAUSE 1 (Complete)</text>
          <text x="118" y="68" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">Riya sings</text>

          <line x1="224" y1="51" x2="262" y2="51" stroke="#6D28D9" strokeWidth="3.5" />
          <rect x="262" y="28" width="76" height="46" rx="23" fill="#6D28D9" />
          <text x="300" y="56" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">, and</text>
          <line x1="338" y1="51" x2="376" y2="51" stroke="#6D28D9" strokeWidth="3.5" />

          <rect x="376" y="20" width="212" height="62" rx="12" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.5" />
          <text x="482" y="47" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">CLAUSE 2 (Complete)</text>
          <text x="482" y="68" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">Rahul dances.</text>
        </svg>
      );

    case 'b3-sentence-types':
      return (
        <svg viewBox="0 0 600 132" role="img" aria-label="Comparison of Simple, Compound and Complex sentences" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { y: 8, lbl: 'SIMPLE', bg: '#E8F8EE', bd: '#15803D', txt: 'I like music.  (1 complete thought)' },
            { y: 48, lbl: 'COMPOUND', bg: '#EFF6FF', bd: '#1D4ED8', txt: 'I like music, and my sister likes dancing.  (2 equal thoughts)' },
            { y: 88, lbl: 'COMPLEX', bg: '#F3E8FF', bd: '#6D28D9', txt: 'I like music because it makes me happy.  (main + dependent)' },
          ].map((r) => (
            <g key={r.lbl}>
              <rect x="10" y={r.y} width="580" height="34" rx="10" fill={r.bg} stroke={r.bd} strokeWidth="2" />
              <text x="24" y={r.y + 22} fill={r.bd} fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">{r.lbl}</text>
              <text x="122" y={r.y + 22} fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">{r.txt}</text>
            </g>
          ))}
        </svg>
      );

    case 'b3-svo-blocks':
      return (
        <svg viewBox="0 0 600 104" role="img" aria-label="Subject Verb Object connected blocks" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="16" y="14" width="166" height="72" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="99" y="40" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">SUBJECT</text>
          <text x="99" y="66" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="16" fontWeight="700">The boy</text>

          <text x="200" y="56" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="800">→</text>

          <rect x="217" y="14" width="166" height="72" rx="14" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          <text x="300" y="40" textAnchor="middle" fill="#B45309" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">VERB</text>
          <text x="300" y="66" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="16" fontWeight="700">kicks</text>

          <text x="400" y="56" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="800">→</text>

          <rect x="418" y="14" width="166" height="72" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.5" />
          <text x="501" y="40" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">OBJECT</text>
          <text x="501" y="66" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="16" fontWeight="700">the ball.</text>
        </svg>
      );

    case 'b3-subj-pred':
      return (
        <svg viewBox="0 0 600 118" role="img" aria-label="Complete and Simple Subject vs Predicate colour-coded blocks" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="10" width="236" height="96" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="130" y="34" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">COMPLETE SUBJECT</text>
          <text x="130" y="62" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="16" fontWeight="700">The little </text>
          <rect x="134" y="44" width="54" height="26" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="161" y="62" textAnchor="middle" fill="#1D4ED8" fontFamily="Andika,sans-serif" fontSize="15" fontWeight="700">girl</text>
          <text x="130" y="90" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11">Simple Subject = girl</text>

          <line x1="258" y1="12" x2="258" y2="104" stroke="#6D28D9" strokeWidth="3" strokeDasharray="6 4" />

          <rect x="268" y="10" width="320" height="96" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.5" />
          <text x="428" y="34" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">COMPLETE PREDICATE</text>
          <rect x="292" y="44" width="112" height="26" rx="6" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.5" />
          <text x="348" y="62" textAnchor="middle" fill="#15803D" fontFamily="Andika,sans-serif" fontSize="15" fontWeight="700">is dancing</text>
          <text x="488" y="62" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="15.5" fontWeight="700">on the stage.</text>
          <text x="428" y="90" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11">Simple Predicate = is dancing</text>
        </svg>
      );

    case 'b3-punc-compare':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Punctuation marks comparison: comma, quotation marks, apostrophe" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, sym: ',', t: 'COMMA', ex: 'Yes, I will come.', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 210, sym: '“ ”', t: 'QUOTES', ex: '“Hello!”', bg: '#F3E8FF', bd: '#6D28D9' },
            { x: 410, sym: '’', t: 'APOSTROPHE', ex: 'It’s · Riya’s', bg: '#E8F8EE', bd: '#15803D' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},10)`}>
              <rect width="180" height="96" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.5" />
              <text x="90" y="38" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="28" fontWeight="800">{c.sym}</text>
              <text x="90" y="62" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">{c.t}</text>
              <text x="90" y="82" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="12">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    case 'b3-dialogue-scene':
      return (
        <svg viewBox="0 0 600 132" role="img" aria-label="Teacher and student classroom dialogue with speech bubbles" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="8" y="8" width="584" height="116" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <text x="58" y="76" textAnchor="middle" fontSize="36">🧑‍🏫</text>
          <text x="58" y="102" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">Teacher</text>
          <rect x="104" y="20" width="248" height="44" rx="12" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="228" y="47" textAnchor="middle" fill="#1E3A8A" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">“Good morning, students!”</text>

          <rect x="248" y="72" width="248" height="40" rx="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
          <text x="372" y="97" textAnchor="middle" fill="#14532D" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">“Good morning, teacher!”</text>
          <text x="540" y="76" textAnchor="middle" fontSize="36">👧</text>
          <text x="540" y="102" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">Riya</text>
        </svg>
      );

    default:
      return null;
  }
}
