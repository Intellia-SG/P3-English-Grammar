import { useState } from 'react';
import { SceneImage } from '../components/SceneImage';

/* Reusable interactive solver helper for mini-labs (immediate hint/validation without spoiling answers) */
function InteractiveLab({ prompt, items }) {
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState({});
  const item = items[idx];
  const pick = picks[item.id];
  const isOk = pick === item.answer;

  return (
    <div>
      <p className="small-label">{prompt}</p>
      <div className="lab-pill-row">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            className={`lab-chip ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {picks[it.id] === it.answer ? '✓ ' : ''}{it.tab}
          </button>
        ))}
      </div>

      <div className="lab-sentence" style={{ fontSize: 16.5 }}>
        {item.stem}
      </div>

      <div className="lab-pill-row">
        {item.options.map((opt) => {
          const chosen = pick === opt;
          const cls = chosen ? (isOk ? 'is-active' : '') : '';
          return (
            <button
              key={opt}
              type="button"
              className={`lab-chip ${cls}`}
              style={
                chosen && !isOk
                  ? { background: '#fef3e2', borderColor: '#b45309', color: '#7c2d12' }
                  : undefined
              }
              onClick={() => setPicks((p) => ({ ...p, [item.id]: opt }))}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {pick ? (
        <div
          className="small-label"
          style={{
            marginTop: 8,
            color: isOk ? 'var(--color-success)' : '#b45309',
          }}
        >
          {isOk ? `✓ Correct! ${item.explain}` : `Hint: ${item.hint}`}
        </div>
      ) : null}
    </div>
  );
}

/* 1. NOUN LAB: Grocery Sorting (Countable vs Uncountable) */
function NounLab() {
  const groceries = [
    { id: 'apples', icon: '🍎', name: 'Apples', kind: 'Countable', why: 'You can count them: 1 apple, 2 apples, 3 apples!' },
    { id: 'rice', icon: '🍚', name: 'Rice', kind: 'Uncountable', why: 'Too tiny to count individually — measure with a bowl of rice.' },
    { id: 'milk', icon: '🍼', name: 'Milk', kind: 'Uncountable', why: 'Liquids are uncountable — measure with a bottle or glass.' },
    { id: 'sugar', icon: '🫙', name: 'Sugar', kind: 'Uncountable', why: 'Measure with a spoonful or cup of sugar.' },
    { id: 'books', icon: '📚', name: 'Books', kind: 'Countable', why: 'You can count books one by one: many books!' },
    { id: 'water', icon: '💧', name: 'Water', kind: 'Uncountable', why: 'Water is a liquid — say “much water” or “a glass of water”.' },
  ];
  const [sorted, setSorted] = useState({});
  const [feedback, setFeedback] = useState(null);

  const assign = (item, bucket) => {
    const ok = item.kind === bucket;
    setSorted((prev) => ({ ...prev, [item.id]: ok ? bucket : null }));
    setFeedback({ ok, msg: ok ? `✓ ${item.name} → ${bucket}! ${item.why}` : `Try again! Can you count ${item.name.toLowerCase()} one by one?` });
  };

  const doneCount = Object.values(sorted).filter(Boolean).length;
  const countableList = groceries.filter((g) => sorted[g.id] === 'Countable');
  const uncountableList = groceries.filter((g) => sorted[g.id] === 'Uncountable');

  return (
    <div>
      <p className="small-label">
        <strong>Grocery Sorting:</strong> Sort each item into <strong>Countable</strong> or <strong>Uncountable</strong> ({doneCount}/{groceries.length} sorted).
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '10px 0 12px' }}>
        {groceries.map((g) => {
          const placed = sorted[g.id];
          return (
            <div key={g.id} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 12px', borderRadius: 12, background: placed ? '#e8f8ee' : '#ffffff', border: `1.5px solid ${placed ? '#86efac' : '#e2e0ef'}` }}>
              <span style={{ fontWeight: 800, fontSize: 15.5 }}>{g.icon} {g.name}</span>
              {placed ? (
                <span className="exam-tag is-teal">✓ {placed}</span>
              ) : (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="lab-chip" style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => assign(g, 'Countable')}>
                    Countable
                  </button>
                  <button type="button" className="lab-chip" style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => assign(g, 'Uncountable')}>
                    Uncountable
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {feedback ? (
        <p className="small-label" style={{ color: feedback.ok ? 'var(--color-success)' : '#b45309', marginBottom: 10 }}>
          {feedback.msg}
        </p>
      ) : null}

      <div className="wr-grid" style={{ marginBottom: 6 }}>
        <div className="wr-card is-right" style={{ padding: '10px 12px' }}>
          <div className="wr-label">Countable Basket ({countableList.length})</div>
          <div className="small-label">{countableList.map((x) => `${x.icon} ${x.name}`).join(' · ') || 'None yet'}</div>
        </div>
        <div className="wr-card" style={{ padding: '10px 12px', background: '#eff6ff', borderColor: '#bfdbfe' }}>
          <div className="wr-label" style={{ color: '#1d4ed8' }}>Uncountable Basket ({uncountableList.length})</div>
          <div className="small-label">{uncountableList.map((x) => `${x.icon} ${x.name}`).join(' · ') || 'None yet'}</div>
        </div>
      </div>

      {doneCount > 0 ? (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setSorted({}); setFeedback(null); }}>
          Reset Sorting
        </button>
      ) : null}
    </div>
  );
}

/* 2. PRONOUN LAB: Pronoun Detective */
function PronounLab() {
  return (
    <InteractiveLab
      prompt="Pronoun Detective: Pick the right reflexive, interrogative or relative pronoun!"
      items={[
        {
          id: 'pl-1',
          tab: 'Reflexive',
          stem: '👧 Riya dressed ___ for the school concert.',
          options: ['herself', 'her', 'theirselves'],
          answer: 'herself',
          hint: 'Riya is doing the action to herself.',
          explain: 'Use the reflexive pronoun “herself” when the subject and object match.',
        },
        {
          id: 'pl-2',
          tab: 'Interrogative',
          stem: '🎒 ___ school bag is hanging on the hook?',
          options: ['Who’s', 'Whose', 'Which'],
          answer: 'Whose',
          hint: 'Ask who owns the school bag.',
          explain: '“Whose” asks about ownership; “Who’s” means “who is”.',
        },
        {
          id: 'pl-3',
          tab: 'Relative (Person)',
          stem: '🎤 The girl ___ sang on stage is my sister.',
          options: ['which', 'who', 'what'],
          answer: 'who',
          hint: '“The girl” is a person.',
          explain: 'Use “who” (or “that”) for people.',
        },
        {
          id: 'pl-4',
          tab: 'Relative (Thing)',
          stem: '📘 The book ___ I bought is very interesting.',
          options: ['who', 'which', 'whom'],
          answer: 'which',
          hint: 'A book is a thing, not a person.',
          explain: 'Use “which” (or “that”) for animals and things.',
        },
      ]}
    />
  );
}

/* 3. VERB LAB: Verb Investigator */
function VerbLab() {
  return (
    <InteractiveLab
      prompt="Verb Investigator: Spot transitive/intransitive verbs and fix agreement!"
      items={[
        {
          id: 'vl-1',
          tab: 'Transitive',
          stem: '⚽ “Riya kicked the ball.” — Is “kicked” transitive or intransitive?',
          options: ['Transitive (object: the ball)', 'Intransitive (no object)'],
          answer: 'Transitive (object: the ball)',
          hint: 'Ask “kicked WHAT?”',
          explain: '“The ball” receives the action, so “kicked” is transitive.',
        },
        {
          id: 'vl-2',
          tab: 'Intransitive',
          stem: '🕊️ “Birds fly.” — Is “fly” transitive or intransitive?',
          options: ['Transitive', 'Intransitive (no object)'],
          answer: 'Intransitive (no object)',
          hint: 'Does the sentence need any object after “fly”?',
          explain: 'No object is needed — “fly” is intransitive.',
        },
        {
          id: 'vl-3',
          tab: 'Fix Mistake',
          stem: 'Correct this mistake: “She play football every Sunday.”',
          options: ['She plays football every Sunday.', 'She playing football every Sunday.'],
          answer: 'She plays football every Sunday.',
          hint: 'Singular subject “She” takes verb + -s in simple present.',
          explain: '“She” agrees with “plays”.',
        },
        {
          id: 'vl-4',
          tab: 'Have / Do',
          stem: 'Pick the agreeing verb: “They ___ their homework on time.”',
          options: ['does', 'do'],
          answer: 'do',
          hint: '“They” is plural.',
          explain: 'Plural subject “They” takes “do”.',
        },
      ]}
    />
  );
}

/* 4. ADJECTIVE LAB: Adjective Challenge */
function AdjectiveLab() {
  return (
    <div>
      <SceneImage src="./assets/compare-scene.jpg" alt="Three trophies illustrating comparison degrees" className="scene-banner" />
      <div style={{ marginTop: 12 }}>
        <InteractiveLab
          prompt="Adjective Challenge: Compare objects and arrange adjectives in order!"
          items={[
            {
              id: 'al-1',
              tab: 'Comparative',
              stem: 'A car is ___ than a bicycle.',
              options: ['more faster', 'faster', 'fastest'],
              answer: 'faster',
              hint: 'Short adjective comparing 2 items — never use “more” with “-er”.',
              explain: 'Use “faster than” for comparing two objects.',
            },
            {
              id: 'al-2',
              tab: 'Superlative',
              stem: 'Riya is the ___ girl in the entire class.',
              options: ['tall', 'taller', 'tallest'],
              answer: 'tallest',
              hint: 'Comparing one person with a group of 3 or more needs “the” + -est.',
              explain: 'Use “the tallest” (superlative).',
            },
            {
              id: 'al-3',
              tab: 'Order 1',
              stem: 'Arrange: Red / beautiful / ball',
              options: ['A red beautiful ball', 'A beautiful red ball'],
              answer: 'A beautiful red ball',
              hint: 'Opinion comes before Colour.',
              explain: 'Opinion (beautiful) → Colour (red) → Noun (ball).',
            },
            {
              id: 'al-4',
              tab: 'Order 2',
              stem: 'Arrange: Small / old / round / table',
              options: ['A small old round table', 'A round old small table'],
              answer: 'A small old round table',
              hint: 'Follow Size → Age → Shape.',
              explain: 'Size (small) → Age (old) → Shape (round) → Noun (table).',
            },
          ]}
        />
      </div>
    </div>
  );
}

/* 5. ADVERB LAB: Daily Routine Challenge (Frequency Timeline) */
function AdverbLab() {
  const routineOptions = ['always', 'usually', 'sometimes', 'rarely', 'never'];
  const timeline = [
    { id: 'dr-1', time: '7:00 AM', icon: '🪥', label: 'Morning', stem: 'I ___ brush my teeth before breakfast.', ideal: 'always', explain: 'Brushing teeth every morning is a 100% habit — “always”!' },
    { id: 'dr-2', time: '8:00 AM', icon: '🚌', label: 'School', stem: 'I ___ take the school bus on weekdays.', ideal: 'usually', explain: 'Most days (around 80–90%) is “usually”!' },
    { id: 'dr-3', time: '4:30 PM', icon: '📚', label: 'Afternoon', stem: 'I ___ practise cricket with my friends.', ideal: 'sometimes', explain: 'A few times a week is “sometimes”!' },
    { id: 'dr-4', time: '7:30 PM', icon: '🍔', label: 'Evening', stem: 'I ___ eat fast food on a school night.', ideal: 'rarely', explain: 'Very few times is “rarely”!' },
    { id: 'dr-5', time: '9:00 PM', icon: '🤥', label: 'Honesty', stem: 'I ___ tell lies to my parents or teacher.', ideal: 'never', explain: 'Not even once (0%) is “never”!' },
  ];
  const [picks, setPicks] = useState({});
  const doneCount = Object.keys(picks).length;

  return (
    <div>
      <p className="small-label">
        <strong>Daily Routine Challenge:</strong> Pick <strong>always</strong>, <strong>usually</strong>, <strong>sometimes</strong>, <strong>rarely</strong> or <strong>never</strong> for each timeline step ({doneCount}/{timeline.length} completed).
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, margin: '10px 0' }}>
        {timeline.map((step) => {
          const chosen = picks[step.id];
          const sentence = chosen ? step.stem.replace('___', chosen) : step.stem;
          return (
            <div
              key={step.id}
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                background: chosen ? '#f0fdf4' : '#ffffff',
                border: `1.5px solid ${chosen ? '#86efac' : '#e2e0ef'}`,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--teal)' }}>
                  {step.icon} {step.time} · {step.label}
                </span>
                {chosen ? <span className="exam-tag is-teal">✓ {chosen}</span> : null}
              </div>
              <div style={{ fontWeight: 800, fontSize: 15.5, marginBottom: 8 }}>{sentence}</div>
              <div className="lab-pill-row" style={{ margin: 0 }}>
                {routineOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`lab-chip ${chosen === opt ? 'is-active' : ''}`}
                    style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }}
                    onClick={() => setPicks((prev) => ({ ...prev, [step.id]: opt }))}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {chosen ? (
                <p className="small-label" style={{ margin: '6px 0 0', color: 'var(--color-success)' }}>
                  {chosen === step.ideal ? `✓ Great fit! ${step.explain}` : `✓ Saved! Tip: Many students pick “${step.ideal}” here — ${step.explain}`}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {doneCount > 0 ? (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setPicks({})}>
          Reset Timeline
        </button>
      ) : null}
    </div>
  );
}

/* 6. ARTICLES LAB: Article Detective (A, AN, THE, or NO ARTICLE) */
function ArticlesLab() {
  return (
    <InteractiveLab
      prompt="Article Detective: Look at each picture clue and select A, AN, THE or NO ARTICLE!"
      items={[
        {
          id: 'art-1',
          tab: '🎓 University',
          stem: '🎓 My cousin hopes to study at ___ university.',
          options: ['A', 'AN', 'THE', 'NO ARTICLE'],
          answer: 'A',
          hint: 'Say “university” aloud — it begins with a “yu” consonant sound.',
          explain: 'Choose by starting SOUND, not letter: “university” starts with /juː/, so use A.',
        },
        {
          id: 'art-2',
          tab: '⏳ Hour',
          stem: '⏳ Please wait here for ___ hour.',
          options: ['A', 'AN', 'THE', 'NO ARTICLE'],
          answer: 'AN',
          hint: 'The letter “h” in “hour” is silent.',
          explain: '“Hour” starts with a vowel sound, so use AN.',
        },
        {
          id: 'art-3',
          tab: '☀️ Sun',
          stem: '☀️ ___ sun rises in the east every morning.',
          options: ['A', 'AN', 'THE', 'NO ARTICLE'],
          answer: 'THE',
          hint: 'There is only one sun in our sky.',
          explain: 'Use THE for unique things like the sun, the moon, and the Earth.',
        },
        {
          id: 'art-4',
          tab: '💧 Water',
          stem: '💧 ___ water is important for all living things.',
          options: ['A', 'AN', 'THE', 'NO ARTICLE'],
          answer: 'NO ARTICLE',
          hint: 'Water is an uncountable noun spoken about in general.',
          explain: 'Use NO ARTICLE (Zero Article) for general uncountable nouns.',
        },
        {
          id: 'art-5',
          tab: '🐦 2nd Mention',
          stem: '🐦 I saw a bird. ___ bird was sitting on a tree.',
          options: ['A', 'AN', 'THE', 'NO ARTICLE'],
          answer: 'THE',
          hint: 'This is the second time we mention the same bird.',
          explain: 'Use THE when referring to the same specific noun a second time.',
        },
      ]}
    />
  );
}

/* 7. PREPOSITION LAB: Preposition Map (Cutaway Room + Confusing Pairs) */
function PrepositionLab() {
  const spots = [
    { id: 'on', label: 'on the desk', x: 50, y: 58, note: 'Resting ON a flat surface.' },
    { id: 'under', label: 'under the desk', x: 49, y: 79, note: 'Directly UNDER the table top.' },
    { id: 'between', label: 'between shelf & desk', x: 27, y: 69, note: 'BETWEEN two objects.' },
    { id: 'among', label: 'among the cushions', x: 83, y: 61, note: 'AMONG a group of three or more.' },
    { id: 'in-front', label: 'in front of the chair', x: 64, y: 77, note: 'Prepositional phrase of place.' },
  ];
  const [active, setActive] = useState(spots[0]);
  return (
    <div>
      <p className="small-label"><strong>Preposition Map:</strong> 1. Tap a prepositional phrase to place the marker inside the room:</p>
      <div className="preposition-stage">
        <SceneImage src="./assets/prepositions-scene.jpg" alt="Study room with bookshelf, box, desk, chair and sofa" />
        <div className="prep-marker" style={{ left: `${active.x}%`, top: `${active.y}%` }} aria-hidden="true">●</div>
      </div>
      <div className="lab-pill-row" style={{ marginTop: 10 }}>
        {spots.map((s) => (
          <button key={s.id} type="button" className={`lab-chip ${active.id === s.id ? 'is-active' : ''}`} onClick={() => setActive(s)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="lab-sentence" style={{ fontSize: 15.5, marginBottom: 12 }}>
        The marker is <strong>{active.label}</strong> — <span className="small-label">{active.note}</span>
      </div>

      <InteractiveLab
        prompt="2. Now pick the right confusing preposition for each sentence:"
        items={[
          {
            id: 'pr-1',
            tab: 'IN / ON / AT',
            stem: 'My birthday party is ___ Sunday morning.',
            options: ['in', 'on', 'at'],
            answer: 'on',
            hint: 'Days and dates always use the middle of the pyramid.',
            explain: 'Use ON for days and dates (on Sunday, on 25 December).',
          },
          {
            id: 'pr-2',
            tab: 'Since vs For',
            stem: 'I have lived in Pune ___ 2020.',
            options: ['for', 'since', 'between'],
            answer: 'since',
            hint: '2020 is the exact starting point of time.',
            explain: 'Use SINCE for starting points and FOR for durations.',
          },
          {
            id: 'pr-3',
            tab: 'In vs Into',
            stem: 'The boy put the ball ___ the box.',
            options: ['in', 'into', 'by'],
            answer: 'into',
            hint: 'There is movement from outside to inside.',
            explain: 'INTO shows movement going inside; IN shows it is already inside.',
          },
          {
            id: 'pr-4',
            tab: 'By vs With',
            stem: 'She cut the paper ___ scissors.',
            options: ['by', 'with', 'among'],
            answer: 'with',
            hint: 'Scissors are the tool used for the action.',
            explain: 'Use WITH for tools and BY for the person doing the action.',
          },
        ]}
      />
    </div>
  );
}

/* 8. CONJUNCTION LAB: Sentence Connector Challenge */
function ConjunctionLab() {
  return (
    <InteractiveLab
      prompt="Sentence Connector Challenge: Pick the best conjunction to join each pair of sentences!"
      items={[
        {
          id: 'cj-1',
          tab: 'Contrast',
          stem: '“It was raining.” + “We went outside.” → Choose the joining word:',
          options: ['and', 'but', 'or'],
          answer: 'but',
          hint: 'These two ideas are opposites / surprising together.',
          explain: '“It was raining, but we went outside.” — BUT shows contrast.',
        },
        {
          id: 'cj-2',
          tab: 'Either… Or',
          stem: '“You can take tea.” + “You can take coffee.” → “You can take ___ tea ___ coffee.”',
          options: ['either … or', 'neither … nor', 'both … and'],
          answer: 'either … or',
          hint: 'Pick one choice from two options.',
          explain: 'Use EITHER… OR to show a choice between two alternatives.',
        },
        {
          id: 'cj-3',
          tab: 'Neither… Nor',
          stem: '“Rahul does not like tea.” + “Aman does not like tea.” → “___ Rahul ___ Aman likes tea.”',
          options: ['Either … or', 'Neither … nor', 'Both … and'],
          answer: 'Neither … nor',
          hint: 'Both choices are NOT true.',
          explain: 'NEITHER… NOR means not this one and not that one.',
        },
        {
          id: 'cj-4',
          tab: 'Both… And',
          stem: '“Rahul likes cricket.” + “Aman likes cricket.” → “___ Rahul ___ Aman like cricket.”',
          options: ['Either … or', 'Neither … nor', 'Both … and'],
          answer: 'Both … and',
          hint: 'Both statements are true together.',
          explain: 'BOTH… AND joins two true things together.',
        },
        {
          id: 'cj-5',
          tab: 'Although Trap',
          stem: 'Choose the correct joined sentence:',
          options: [
            'Although it was raining, we played.',
            'Although it was raining, but we played.',
          ],
          answer: 'Although it was raining, we played.',
          hint: 'Do NOT use “but” together with “although”.',
          explain: 'One contrast word (“Although”) is all you need.',
        },
      ]}
    />
  );
}

/* 9. TENSES LAB: Tense Timeline Challenge */
function TensesLab() {
  return (
    <InteractiveLab
      prompt="Tense Timeline Challenge: Choose the correct continuous or perfect tense!"
      items={[
        {
          id: 'tn-1',
          tab: 'NOW (Cont.)',
          stem: '⏰ Right now, I ___ reading an exciting storybook.',
          options: ['am', 'was', 'had'],
          answer: 'am',
          hint: '“Right now” means Present Continuous with “I”.',
          explain: 'Present Continuous: I + am + verb-ing.',
        },
        {
          id: 'tn-2',
          tab: 'Yesterday (Cont.)',
          stem: '📅 Yesterday at 5 PM, they ___ playing football.',
          options: ['are', 'were', 'was'],
          answer: 'were',
          hint: 'Past time + plural subject “they”.',
          explain: 'Past Continuous: They + were + verb-ing.',
        },
        {
          id: 'tn-3',
          tab: 'Present Perfect',
          stem: '✅ She ___ already finished her homework.',
          options: ['has', 'have', 'was'],
          answer: 'has',
          hint: 'Completed action linked to now with singular “She”.',
          explain: 'Present Perfect: She + has + V3 (“finished”).',
        },
        {
          id: 'tn-4',
          tab: 'Past Perfect',
          stem: '⏪ I ___ eaten dinner before my friend arrived.',
          options: ['have', 'had', 'am'],
          answer: 'had',
          hint: 'One past action completed BEFORE another past action.',
          explain: 'Past Perfect: Subject + had + V3 (“eaten”).',
        },
      ]}
    />
  );
}

/* 10. SENTENCES LAB: Sentence Builder (Simple, Compound & Complex) */
function SentencesLab() {
  const puzzles = [
    {
      id: 'sb-1',
      label: 'Simple',
      words: ['apples.', 'Riya', 'fresh', 'eats'],
      target: ['Riya', 'eats', 'fresh', 'apples.'],
      hint: 'Start with Subject (“Riya”) + Verb (“eats”) + Object.',
    },
    {
      id: 'sb-2',
      label: 'Compound',
      words: ['reads.', 'and', 'Rahul', 'plays,', 'Riya'],
      target: ['Riya', 'plays,', 'and', 'Rahul', 'reads.'],
      hint: 'Join two complete ideas with “and”.',
    },
    {
      id: 'sb-3',
      label: 'Complex',
      words: ['home', 'because', 'rained.', 'stayed', 'it', 'I'],
      target: ['I', 'stayed', 'home', 'because', 'it', 'rained.'],
      hint: 'Main idea first, then “because it rained.”',
    },
  ];
  const [idx, setIdx] = useState(0);
  const [built, setBuilt] = useState([]);
  const p = puzzles[idx];
  const displayBuilt = built.map((tok) => tok.split(':')[1]).join(' ');
  const isDone = displayBuilt === p.target.join(' ');

  const tapWord = (w, i) => {
    const key = `${i}:${w}`;
    if (built.includes(key)) return;
    setBuilt((prev) => [...prev, key]);
  };

  return (
    <div>
      <p className="small-label"><strong>Sentence Builder:</strong> Tap word cards to build a Simple, Compound, and Complex sentence!</p>
      <div className="lab-pill-row">
        {puzzles.map((pz, i) => (
          <button
            key={pz.id}
            type="button"
            className={`lab-chip ${i === idx ? 'is-active' : ''}`}
            onClick={() => { setIdx(i); setBuilt([]); }}
          >
            {pz.label}
          </button>
        ))}
      </div>
      <div className="lab-pill-row">
        {p.words.map((w, i) => {
          const used = built.includes(`${i}:${w}`);
          return (
            <button
              key={`${idx}-${i}-${w}`}
              type="button"
              disabled={used}
              className={`lab-chip ${used ? '' : 'is-active'}`}
              style={{ opacity: used ? 0.35 : 1 }}
              onClick={() => tapWord(w, i)}
            >
              {w}
            </button>
          );
        })}
      </div>
      <div className="lab-sentence" style={{ borderColor: isDone ? 'var(--color-success)' : undefined }}>
        {displayBuilt || 'Tap the words above in order…'}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setBuilt([])}>Reset</button>
        {built.length === p.target.length ? (
          <span className="small-label" style={{ color: isDone ? 'var(--color-success)' : '#b45309' }}>
            {isDone ? `✓ Great! You built a ${p.label} sentence!` : `Hint: ${p.hint}`}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* 11. SUBJECT & PREDICATE LAB: Sentence Detective */
function SubjectPredicateLab() {
  return (
    <InteractiveLab
      prompt="Sentence Detective: Spot the SIMPLE and COMPLETE subject or predicate!"
      items={[
        {
          id: 'sp-1',
          tab: 'Simple Subject',
          stem: '“The little brown dog is sleeping.” — Simple Subject:',
          options: ['The little brown dog', 'dog', 'is sleeping'],
          answer: 'dog',
          hint: 'Drop describing words to keep only the main noun.',
          explain: '“dog” is the simple subject; “The little brown dog” is the complete subject.',
        },
        {
          id: 'sp-2',
          tab: 'Complete Subject',
          stem: '“My beautiful sister sings softly.” — Complete Subject:',
          options: ['sister', 'My beautiful sister', 'sings softly'],
          answer: 'My beautiful sister',
          hint: 'Include the main noun AND all words describing it.',
          explain: '“My beautiful sister” is the complete subject.',
        },
        {
          id: 'sp-3',
          tab: 'Simple Predicate',
          stem: '“The birds are flying in the sky.” — Simple Predicate:',
          options: ['are flying', 'are flying in the sky', 'The birds'],
          answer: 'are flying',
          hint: 'Keep the helping verb and main verb together.',
          explain: '“are flying” is the simple predicate (verb phrase).',
        },
        {
          id: 'sp-4',
          tab: 'Complete Predicate',
          stem: '“My father drives a blue car.” — Complete Predicate:',
          options: ['drives', 'drives a blue car', 'My father'],
          answer: 'drives a blue car',
          hint: 'Include the verb AND everything that follows it about the subject.',
          explain: '“drives a blue car” is the complete predicate.',
        },
      ]}
    />
  );
}

/* 12. PUNCTUATION & WRITING LAB: Grammar Editor */
function PunctuationLab() {
  const [showFixed, setShowFixed] = useState(false);
  return (
    <div>
      <p className="small-label">
        <strong>Grammar Editor:</strong> Spot missing capitals, full stops, and commas in this paragraph, then test yourself!
      </p>
      <div className="wr-grid" style={{ marginBottom: 10 }}>
        <div className="wr-card is-wrong" style={{ padding: '10px 12px' }}>
          <div className="wr-label">Needs Editing</div>
          <div className="wr-text" style={{ fontSize: 15 }}>
            last sunday i went to the park with my brother we played football and ate ice cream it was a wonderful day
          </div>
        </div>
        <div className={`wr-card ${showFixed ? 'is-right' : ''}`} style={{ padding: '10px 12px', background: showFixed ? undefined : '#f8fafc', borderColor: showFixed ? undefined : '#cbd5e1' }}>
          <div className="wr-label">{showFixed ? '✓ Corrected Paragraph' : 'Corrected Version'}</div>
          <div className="wr-text" style={{ fontSize: 15 }}>
            {showFixed
              ? 'Last Sunday, I went to the park with my brother. We played football and ate ice cream. It was a wonderful day.'
              : 'Tap “Reveal Corrected Paragraph” below after you check the fixes.'}
          </div>
        </div>
      </div>
      <div style={{ marginBottom: 12 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowFixed((s) => !s)}>
          {showFixed ? 'Hide Corrected Paragraph' : 'Reveal Corrected Paragraph'}
        </button>
      </div>

      <InteractiveLab
        prompt="Now choose the correctly punctuated line for each item:"
        items={[
          {
            id: 'pu-1',
            tab: 'Direct Speech',
            stem: 'Pick the correct dialogue punctuation:',
            options: ['Riya said, “I am happy.”', 'Riya said “I am happy”', 'riya said, “i am happy.”'],
            answer: 'Riya said, “I am happy.”',
            hint: 'Use a comma before quotes, capital letters, and the full stop inside “ ”.',
            explain: 'Comma, capitals, and end punctuation inside the quotes are all right.',
          },
          {
            id: 'pu-2',
            tab: 'Its vs It’s',
            stem: 'Choose the right word: “___ a sunny day today!”',
            options: ['Its', 'It’s'],
            answer: 'It’s',
            hint: 'Can you replace it with “It is”?',
            explain: '“It’s” is the short form (contraction) of “It is”.',
          },
          {
            id: 'pu-3',
            tab: 'New Speaker',
            stem: 'When a different person starts speaking in a dialogue, you should:',
            options: ['stay on the same line', 'start a new line', 'remove quotation marks'],
            answer: 'start a new line',
            hint: 'Think how storybooks make conversations easy to read.',
            explain: 'Starting a new line for each new speaker keeps dialogue clear.',
          },
        ]}
      />
    </div>
  );
}

export function GrammarLab({ type }) {
  switch (type) {
    case 'noun': return <NounLab />;
    case 'pronoun': return <PronounLab />;
    case 'verb': return <VerbLab />;
    case 'adjective': return <AdjectiveLab />;
    case 'adverb': return <AdverbLab />;
    case 'articles': return <ArticlesLab />;
    case 'preposition': return <PrepositionLab />;
    case 'conjunction': return <ConjunctionLab />;
    case 'tenses': return <TensesLab />;
    case 'sentences': return <SentencesLab />;
    case 'subject-predicate': return <SubjectPredicateLab />;
    case 'punctuation': return <PunctuationLab />;
    default: return null;
  }
}
