// 24 bespoke Primary 3 SVG visual diagrams (2 per lesson × 12 lessons)
export function SubtopicVisual({ id }) {
  const card = (x, w, title, sub, ex, bg, stroke) => (
    <g key={title} transform={`translate(${x},12)`}>
      <rect width={w} height="92" rx="14" fill={bg} stroke={stroke} strokeWidth="2.4" />
      <text x={w / 2} y="32" textAnchor="middle" fill={stroke} fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">{title}</text>
      <text x={w / 2} y="54" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="11.5" fontWeight="700">{sub}</text>
      <text x={w / 2} y="76" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11">{ex}</text>
    </g>
  );

  switch (id) {
    /* 1. NOUN – ADVANCED */
    case 'noun-types':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Countable versus uncountable nouns" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Countable Nouns', 'many · a few · numbers', '3 mangoes · several books', '#E8F8EE', '#15803D')}
          {card(312, 276, 'Uncountable Nouns', 'much · a little · NO -s!', 'advice · luggage · news', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'noun-gender-plural':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Plural exceptions and possessive apostrophes" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, '-f / -fe → -ves', 'Spelling shift', 'loaf → loaves', '#FFFBEB', '#B45309')}
          {card(156, 138, 'Same Plural', 'No -s added!', 'sheep · deer', '#F0FDFA', '#0F766E')}
          {card(304, 138, 'Singular (’s)', '1 owner', 'Ravi’s · girl’s', '#EFF6FF', '#1D4ED8')}
          {card(452, 140, 'Plural (s’ / ’s)', 'Many owners', 'boys’ · children’s', '#F5F3FF', '#6D28D9')}
        </svg>
      );

    /* 2. PRONOUN – ADVANCED */
    case 'pronoun-personal':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Reflexive and interrogative pronouns" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Reflexive (-self)', 'Same doer & receiver', 'himself · themselves', '#F5F3FF', '#6D28D9')}
          {card(210, 180, 'Who / Whom', 'Ask about people', 'Who won? · To whom…', '#EFF6FF', '#1D4ED8')}
          {card(410, 180, 'Whose / Which', 'Owner / choice', 'Whose bag? · Which book?', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'pronoun-demo':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Relative pronouns who, which, that" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'WHO', 'Links people', 'The chef who baked…', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'WHICH', 'Links things / animals', 'The book which I read…', '#F0FDFA', '#0F766E')}
          {card(410, 180, 'THAT', 'People or things', 'The puppy that barked…', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 3. VERB – ADVANCED */
    case 'verb-action':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Transitive versus intransitive verbs" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Transitive Verb', 'Needs a direct object (WHAT?)', 'Noah kicked THE BALL.', '#EEF2FF', '#4F46E5')}
          {card(312, 276, 'Intransitive Verb', 'Complete alone (NO object)', 'The baby slept peacefully.', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'verb-helping':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Subject-verb agreement rules" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, '1 Subject → +s', 'Plural → no -s', 'duck swims / ducks swim', '#E8F8EE', '#15803D')}
          {card(210, 180, 'Each / Everyone', 'ALWAYS singular!', 'Everyone has a book.', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Ignore “of…”', 'Match TRUE subject', 'The box of pears IS…', '#FFFBEB', '#B45309')}
        </svg>
      );

    /* 4. ADJECTIVE – ADVANCED */
    case 'adj-qty-num':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Degrees of comparison" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Positive (1)', 'Basic description', 'tall · careful · good', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'Comparative (2)', '-er / more + than', 'taller · better · worse', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Superlative (3+)', 'the + -est / most', 'tallest · best · worst', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'adj-quality':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Natural order of adjectives" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, '1. Opinion', 'What you think', 'lovely · neat', '#FDF2F8', '#BE185D')}
          {card(156, 138, '2. Size / Shape', 'How big / form', 'small · round', '#EEF2FF', '#4F46E5')}
          {card(304, 138, '3. Colour', 'What shade', 'blue · golden', '#FFFBEB', '#B45309')}
          {card(452, 140, '4. Material', 'Made from', 'wooden · silk', '#F0FDFA', '#0F766E')}
        </svg>
      );

    /* 5. ADVERB – ADVANCED */
    case 'adv-manner':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Adverbs of frequency scale" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'ALWAYS (100%)', 'Every time', 'always greets', '#E8F8EE', '#15803D')}
          {card(156, 138, 'OFTEN (70%)', 'Many times', 'often waters', '#F0FDFA', '#0F766E')}
          {card(304, 138, 'SOMETIMES (40%)', 'Now & then', 'sometimes plays', '#FFFBEB', '#B45309')}
          {card(452, 140, 'NEVER (0%)', 'Not even once', 'never forgets', '#FEF2F2', '#B91C1C')}
        </svg>
      );
    case 'adv-time-place':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Position of adverbs in sentences" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Before Main Verb', 'Subject + Adv + Verb', 'Siti always smiles.', '#EEF2FF', '#4F46E5')}
          {card(210, 180, 'After “Be” Verb', 'am / is / are + Adv', 'Noah is never late.', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'End Order', 'Manner → Place → Time', 'sang sweetly here today', '#F0FDFA', '#0F766E')}
        </svg>
      );

    /* 6. ARTICLES – ADVANCED */
    case 'articles-a-an':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Articles with special sound words and expressions" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'AN (Silent “h”)', 'Vowel sound starts', 'an hour · an honest boy', '#E8F8EE', '#15803D')}
          {card(210, 180, 'A (“yoo” / “w”)', 'Consonant sound!', 'a university · a one-dollar', '#EFF6FF', '#1D4ED8')}
          {card(410, 180, 'THE (Expressions)', 'Music · rivers · time', 'the piano · the morning', '#F5F3FF', '#6D28D9')}
        </svg>
      );
    case 'articles-the':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Common zero-article exceptions" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Meals & Sports', 'Zero article (∅)', 'eat breakfast · play tennis', '#F0FDFA', '#0F766E')}
          {card(210, 180, 'Subjects & Langs', 'Zero article (∅)', 'study Science · speak English', '#FFFBEB', '#B45309')}
          {card(410, 180, 'General Ideas', 'Zero article (∅)', 'Honesty matters · Water flows', '#EEF2FF', '#4F46E5')}
        </svg>
      );

    /* 7. PREPOSITION – ADVANCED */
    case 'prep-place-time':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Parts of a prepositional phrase" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Preposition', 'Starts the phrase', 'under · with · before', '#F5F3FF', '#6D28D9')}
          <text x="202" y="64" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="24" fontWeight="800">+</text>
          {card(214, 180, 'Object (Noun)', 'Completes the phrase', 'the warm blanket', '#EEF2FF', '#4F46E5')}
          <text x="406" y="64" textAnchor="middle" fill="#0F766E" fontFamily="Nunito,sans-serif" fontSize="24" fontWeight="800">=</text>
          {card(418, 170, 'Prep Phrase', 'Where / When / Which', 'under the warm blanket', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'prep-direction':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Common confusing prepositions" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'Between / Among', '2 vs 3+ items', 'among 24 pupils', '#EEF2FF', '#4F46E5')}
          {card(156, 138, 'Beside / Besides', 'Next to vs Plus', 'besides maths…', '#F5F3FF', '#6D28D9')}
          {card(304, 138, 'Since / For', 'Start vs Duration', 'since 2021 · for 10 yrs', '#FFFBEB', '#B45309')}
          {card(452, 140, 'Through / Across', 'Inside vs Surface', 'through the tunnel', '#F0FDFA', '#0F766E')}
        </svg>
      );

    /* 8. CONJUNCTION – ADVANCED */
    case 'conj-basic':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Joining sentences with time and condition connectors" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'WHILE (Same time)', 'Two ongoing actions', 'while Mum cooked', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'UNTIL (Time limit)', 'Up to when', 'Wait until it stops.', '#F0FDFA', '#0F766E')}
          {card(410, 180, 'UNLESS (= if not)', 'Condition trap', 'Hurry, unless you…', '#FEF2F2', '#B91C1C')}
        </svg>
      );
    case 'conj-why-so':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Either or, neither nor and although" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'EITHER … OR', 'Pick 1 of 2', 'either tea or juice', '#E8F8EE', '#15803D')}
          {card(210, 180, 'NEITHER … NOR', 'No to both', 'Neither Ben nor Ravi', '#FFFBEB', '#B45309')}
          {card(410, 180, 'ALTHOUGH (Alone!)', 'Contrast — NO “but”', 'Although it rained, …', '#F5F3FF', '#6D28D9')}
        </svg>
      );

    /* 9. TENSES – ADVANCED */
    case 'tenses-three':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Present and Past Continuous tenses" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Present Continuous', 'is / am / are + V-ing (NOW)', 'Look! They are paddling now.', '#E8F8EE', '#15803D')}
          {card(312, 276, 'Past Continuous', 'was / were + V-ing (WHILE / AT 8 PM)', 'While Maya was reading, it rained.', '#EFF6FF', '#1D4ED8')}
        </svg>
      );
    case 'tenses-patterns':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Present and Past Perfect tenses" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Present Perfect (Basic)', 'has / have + V3 (already, just, yet)', 'Ravi has already packed his bag.', '#F5F3FF', '#6D28D9')}
          {card(312, 276, 'Past Perfect (Basic)', 'had + V3 (happened FIRST in past)', 'The bus had left when we arrived.', '#FFFBEB', '#B45309')}
        </svg>
      );

    /* 10. SENTENCE BUILDING */
    case 'sent-types':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Simple, compound and complex sentences" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Simple (1 Clause)', '1 subject + 1 verb', 'The choir sang songs.', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'Compound (Equal)', 'Clause , + so/but + Clause', 'It rained, so we stayed.', '#E8F8EE', '#15803D')}
          {card(410, 180, 'Complex (Main+Sub)', 'because / when / although', 'When bell rang, we lined up.', '#F5F3FF', '#6D28D9')}
        </svg>
      );
    case 'sent-order':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Sentence rearrangement word order" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, '1. Subject', 'Who / What', 'The pupils', '#EEF2FF', '#4F46E5')}
          {card(156, 138, '2. Verb', 'Action / State', 'read', '#F0FDFA', '#0F766E')}
          {card(304, 138, '3. Manner', 'How', 'silently', '#FFFBEB', '#B45309')}
          {card(452, 140, '4. Place / Time', 'Where / When', 'in the library.', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 11. SUBJECT AND PREDICATE – ADVANCED */
    case 'sp-split':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Simple versus complete subject" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="14" y="18" width="320" height="80" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
          <text x="174" y="42" textAnchor="middle" fill="#4F46E5" fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">COMPLETE SUBJECT</text>
          <text x="174" y="70" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="16" fontWeight="800">The cheerful girl in blue</text>
          <rect x="350" y="18" width="236" height="80" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="3" />
          <text x="468" y="42" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">SIMPLE SUBJECT (Core Noun)</text>
          <text x="468" y="70" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="18" fontWeight="800">girl</text>
        </svg>
      );
    case 'sp-predicate':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Simple versus complete predicate" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="14" y="18" width="320" height="80" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="3" />
          <text x="174" y="42" textAnchor="middle" fill="#0F766E" fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">COMPLETE PREDICATE</text>
          <text x="174" y="70" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="16" fontWeight="800">will perform on Friday.</text>
          <rect x="350" y="18" width="236" height="80" rx="14" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="3" />
          <text x="468" y="42" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">SIMPLE PREDICATE (Verb Team)</text>
          <text x="468" y="70" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="18" fontWeight="800">will perform</text>
        </svg>
      );

    /* 12. PUNCTUATION AND WRITING */
    case 'punct-cap-dot':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Apostrophe, quotation marks and commas" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Apostrophe (’)', 'it’s · children’s', 'Missing letter / owner', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'Commas (,)', 'Lists · intro · name', 'After lunch, Maya,…', '#F0FDFA', '#0F766E')}
          {card(410, 180, 'Quotes (“ ”)', 'Punctuation INSIDE!', '“Where is it?” asked Sam.', '#F5F3FF', '#6D28D9')}
        </svg>
      );
    case 'punct-marks':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Dialogue formatting and 4-step paragraph check" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Dialogue Rule', 'New speaker = New line!', 'Line 1: “Ready?” · Line 2: “Yes!”', '#E8F8EE', '#15803D')}
          {card(312, 276, '4-Step Paragraph Check', 'Edit systematically', 'Capitals → Marks → Commas → Tense', '#FFFBEB', '#B45309')}
        </svg>
      );
    default:
      return null;
  }
}
