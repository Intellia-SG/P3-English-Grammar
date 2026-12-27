// Primary 3 English Grammar — Lessons 7 to 12 (Class 5 friendly, practical usage)
export const LESSONS_PART_2 = [
  {
    id: 'preposition',
    number: 7,
    phase: 'Part 3 · Connecting Words',
    title: 'Preposition',
    subtitle: 'Prepositional Phrases & Common Confusing Prepositions',
    image: './assets/prepositions-scene.jpg',
    labType: 'preposition',
    intro:
      'Prepositions link nouns to other words to show place, time and direction. In this lesson, build complete prepositional phrases and master commonly confused pairs like between/among, since/for and beside/besides.',
    definition:
      'A prepositional phrase begins with a preposition and ends with a noun or pronoun, adding exact detail to a sentence.',
    objectives: [
      'Recognise and build prepositional phrases that tell where, when or which one.',
      'Choose accurately between confusing pairs: between/among, beside/besides, since/for.',
      'Use movement prepositions like through, across and along properly.',
    ],
    sections: [
      {
        code: '7.1',
        title: 'Prepositional Phrases',
        visualId: 'prep-place-time',
        concept:
          'A prepositional phrase is a group of words starting with a preposition and ending with a noun (the object of the preposition). It acts like a helper that describes where, when or which item you mean.',
        howToUse: [
          { name: 'Formula', desc: 'Preposition + (describing words) + Noun/Pronoun → “under the wooden bench”.' },
          { name: 'Telling WHICH ONE', desc: '“The boy with the red cap smiled.” (“with the red cap” describes “boy”).' },
          { name: 'Telling WHERE / WHEN', desc: '“We met at the library gate before noon.”' },
        ],
        examples: [
          { before: 'The kitten curled up ', clue: 'under the warm woollen blanket', after: '.' },
          { before: 'The girl ', clue: 'in the yellow raincoat', after: ' carried a violin.' },
          { before: 'Put the art brushes ', clue: 'inside the blue plastic box', after: '.' },
          { before: 'We cheered loudly ', clue: 'throughout the exciting relay race', after: '.' },
        ],
        remember: 'Every prepositional phrase starts with a preposition and ends with a noun or pronoun — never a verb!',
      },
      {
        code: '7.2',
        title: 'Common Confusing Prepositions',
        visualId: 'prep-direction',
        concept:
          'Several prepositions look or sound similar, yet have very different meanings. Paying attention to the number of items, time type or path shape prevents common exam mistakes.',
        howToUse: [
          { name: 'Between vs Among', desc: 'between = 2 items (“between Sam and me”) · among = 3+ items (“among the crowd”).' },
          { name: 'Beside vs Besides', desc: 'beside = next to (“sit beside me”) · besides = in addition to (“Besides maths, I like art”).' },
          { name: 'Since vs For', desc: 'since = exact starting point (“since 2022”) · for = total length of time (“for three hours”).' },
          { name: 'Through vs Across', desc: 'through = inside a 3D space (tunnel, forest) · across = over a flat surface (road, bridge).' },
        ],
        examples: [
          { before: 'Mrs Rao divided the stickers ', clue: 'among', after: ' all twenty-four pupils.' },
          { before: 'Our neighbour has owned that bakery ', clue: 'for', after: ' ten years.' },
          { before: 'Mr Tan has taught here ', clue: 'since', after: ' January 2021.' },
          { before: 'The express train zoomed ', clue: 'through', after: ' the mountain tunnel.' },
        ],
        remember: 'Between (2) vs Among (3+) · Since (start point) vs For (how long) · Beside (next to) vs Besides (plus).',
      },
    ],
    mistakes: [
      { wrong: 'I have lived in this flat since five years.', right: 'I have lived in this flat for five years.', why: '“Five years” is a duration of time, so use “for”.' },
      { wrong: 'Share the biscuits between the five friends.', right: 'Share the biscuits among the five friends.', why: 'Use “among” when sharing with three or more people.' },
      { wrong: 'Beside swimming, Noah also enjoys cycling.', right: 'Besides swimming, Noah also enjoys cycling.', why: 'Use “besides” (with -s) to mean “in addition to”.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-prep-1',
        question: 'Identify the prepositional phrase in: "The red kite soared above the tall trees."',
        options: ['The red kite', 'soared above', 'above the tall trees'],
        answer: 'above the tall trees',
        hint: 'Look for the preposition + its noun.',
        explanation: '“Above” is the preposition and “the tall trees” completes the phrase.',
      },
      {
        id: 'p3-lc-prep-2',
        question: 'Choose the right word: "Grandpa has waited at the station ___ 8 o’clock."',
        options: ['for', 'since', 'between'],
        answer: 'since',
        hint: '“8 o’clock” is a starting point in time.',
        explanation: 'Use “since” with an exact starting point in time.',
      },
    ],
    summary: [
      'A prepositional phrase = Preposition + Noun/Pronoun (telling where, when or which one).',
      'Use between (2) vs among (3+); beside (next to) vs besides (in addition to).',
      'Use since (start point) vs for (duration); through (inside 3D) vs across (flat surface).',
    ],
    audioText:
      'Lesson Seven: Preposition Advanced. Build prepositional phrases cleanly, and master confusing pairs like between versus among, beside versus besides, since versus for, and through versus across.',
  },
  {
    id: 'conjunction',
    number: 8,
    phase: 'Part 3 · Connecting Words',
    title: 'Conjunction',
    subtitle: 'Joining Sentences & Either/Or, Neither/Nor and Although',
    image: './assets/hero-grammar.jpg',
    labType: 'conjunction',
    intro:
      'Primary 3 writers connect ideas smoothly using paired conjunctions and contrast words — while avoiding the classic “Although… but” mistake.',
    definition:
      'Conjunctions link clauses to show contrast, cause or choice; paired conjunctions join two balanced options neatly.',
    objectives: [
      'Join two ideas cleanly with coordinating and subordinating conjunctions.',
      'Use “either… or”, “neither… nor” and “although” accurately.',
      'Avoid using double connectors like “Although… but…” together.',
    ],
    sections: [
      {
        code: '8.1',
        title: 'Joining Sentences',
        visualId: 'conj-basic',
        concept:
          'Instead of writing short, choppy sentences, conjunctions join related ideas into one smooth sentence. Choose the connector that matches the relationship: time (when, while, until), reason (because) or condition (if, unless).',
        howToUse: [
          { name: 'Time Connectors', desc: '“While Mum cooked, Dad set the table.” · “Wait here until the bus stops.”' },
          { name: 'Condition (if / unless)', desc: '“Unless” means “if not” — “You will miss the train unless you hurry.”' },
          { name: 'Comma Rule', desc: 'Put a comma after an opening clause (“If it rains, we will read.”). No comma needed in the middle.' },
        ],
        examples: [
          { before: 'Take an umbrella ', clue: 'unless', after: ' you want to get wet in the drizzle.' },
          { before: 'Stay in your seat ', clue: 'until', after: ' the coach gives the signal.' },
          { before: 'Priya sketched flowers ', clue: 'while', after: ' her brother read a comic.' },
          { before: 'If we finish early', clue: ',', after: ' we can play a board game.' },
        ],
        remember: '“Unless” already means “if not” — never add “not” again after “unless”!',
      },
      {
        code: '8.2',
        title: 'Either/Or, Neither/Nor and Although',
        visualId: 'conj-why-so',
        concept:
          '“Either… or” offers a choice between two options, while “neither… nor” says NO to both options. “Although” joins two surprising or contrasting ideas — and always works alone without “but”.',
        howToUse: [
          { name: 'Either… or (One of Two)', desc: '“You may pick either mango juice or iced tea.”' },
          { name: 'Neither… nor (Not Both)', desc: '“Neither Ben nor Ravi forgot his homework.” (No “not” needed!).' },
          { name: 'Although (Contrast)', desc: '“Although it rained, the picnic was fun.” (NEVER add “but”!).' },
        ],
        examples: [
          { before: 'We can ', clue: 'either', after: ' visit the zoo ', clue2: 'or' },
          { before: '', clue: 'Neither', after: ' the cat nor the puppy touched the cake.' },
          { before: '', clue: 'Although', after: ' the climb was steep, every scout reached the top.' },
          { before: 'Although he felt sleepy', clue: ',', after: ' Amir finished reading the chapter.' },
        ].map((ex) =>
          ex.clue2
            ? { before: ex.before, clue: `${ex.clue} visit the zoo ${ex.clue2}`, after: ' cycle at the park.' }
            : ex
        ),
        remember: 'Pair “either” with “or” and “neither” with “nor”. Never use “although” + “but” together!',
      },
    ],
    mistakes: [
      { wrong: 'Although it was cold, but we went swimming.', right: 'Although it was cold, we went swimming.', why: 'One connector is enough — never pair “although” and “but”.' },
      { wrong: 'Neither Siti or Mei brought a ruler.', right: 'Neither Siti nor Mei brought a ruler.', why: '“Neither” always pairs with “nor”, never “or”.' },
      { wrong: 'Unless you don’t study, you won’t pass.', right: 'Unless you study, you won’t pass.', why: '“Unless” already means “if you do not”, so avoid a double negative.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-conj-1',
        question: 'Complete the pair: "___ my cousin nor my brother likes spicy noodles."',
        options: ['Either', 'Neither', 'Although'],
        answer: 'Neither',
        hint: 'Look at the partner word “nor” later in the sentence.',
        explanation: '“Neither” always pairs with “nor” to mean not either one.',
      },
      {
        id: 'p3-lc-conj-2',
        question: 'Which sentence is grammatically correct?',
        options: ['Although he ran fast, but he missed the bus.', 'Although he ran fast, he missed the bus.', 'Because he ran fast, so he caught the bus.'],
        answer: 'Although he ran fast, he missed the bus.',
        hint: 'Never use two connectors for one pair of clauses.',
        explanation: '“Although” works by itself without “but”.',
      },
    ],
    summary: [
      'Use while, until and unless (= if not) to link time and conditions smoothly.',
      'Pair “either… or” for choices and “neither… nor” to reject both.',
      'Use “although” alone for contrast — never write “Although… but…”.',
    ],
    audioText:
      'Lesson Eight: Conjunction Advanced. Join sentences smoothly with until, while and unless, pair either with or and neither with nor, and use although without adding but.',
  },
  {
    id: 'tenses',
    number: 9,
    phase: 'Part 4 · Sentence Mastery',
    title: 'Tenses',
    subtitle: 'Present & Past Continuous and Present & Past Perfect (Basic)',
    image: './assets/park-scene.jpg',
    labType: 'tenses',
    intro:
      'Verb tenses show when an action happens — past, present or future. In this lesson, learn Continuous tenses (actions in progress) and basic Perfect tenses (completed actions with clear results).',
    definition:
      'Continuous tenses show an ongoing action (-ing), while Perfect tenses use has/have/had + past participle to show completed actions.',
    objectives: [
      'Use Present Continuous (is/am/are + -ing) and Past Continuous (was/were + -ing) accurately.',
      'Form basic Present Perfect (has/have + past participle) with clues like already, just and yet.',
      'Understand basic Past Perfect (had + past participle) for an earlier past event.',
    ],
    sections: [
      {
        code: '9.1',
        title: 'Present and Past Continuous Tense',
        visualId: 'tenses-three',
        concept:
          'Continuous tenses show actions that are in progress rather than finished. Use Present Continuous for actions happening right now, and Past Continuous for a longer past action interrupted by a short event.',
        howToUse: [
          { name: 'Present Continuous', desc: 'is / am / are + V-ing — Clues: now, Look!, Listen!, at the moment.' },
          { name: 'Past Continuous', desc: 'was / were + V-ing — Clues: while, at 5 p.m. yesterday.' },
          { name: 'Interrupted Action Pattern', desc: '“While I was reading (long), the doorbell rang (short).”' },
        ],
        examples: [
          { before: 'Look! The ducklings ', clue: 'are paddling', after: ' across the pond now.' },
          { before: 'While Maya ', clue: 'was watering', after: ' the ferns, it started to drizzle.' },
          { before: 'At 8 p.m. last night, we ', clue: 'were watching', after: ' a nature film.' },
          { before: 'Listen! Someone ', clue: 'is knocking', after: ' on the classroom door.' },
        ],
        remember: 'Long ongoing action = is/am/are or was/were + -ing. Short interruption = Simple Past!',
      },
      {
        code: '9.2',
        title: 'Present and Past Perfect Tense (Basic)',
        visualId: 'tenses-patterns',
        concept:
          'Present Perfect links a completed action to right now using has/have + past participle. Past Perfect shows which of TWO past actions happened FIRST using had + past participle.',
        howToUse: [
          { name: 'Present Perfect (has / have + V3)', desc: '“She has already finished.” · “Have you eaten yet?” · Clues: already, just, yet, never.' },
          { name: 'Past Perfect (had + V3)', desc: 'Earlier past event: “When we arrived, the bus had already left.”' },
          { name: 'Common V3 Forms', desc: 'eat → eaten · write → written · finish → finished · leave → left · see → seen.' },
        ],
        examples: [
          { before: 'Ravi ', clue: 'has already packed', after: ' his excursion backpack.' },
          { before: 'We ', clue: 'have just watered', after: ' all the classroom plants.' },
          { before: 'By the time Sam reached the hall, the concert ', clue: 'had started', after: '.' },
          { before: 'Have you ', clue: 'seen', after: ' my green library folder anywhere?' },
        ],
        remember: 'Present Perfect = has/have + V3 (already, just, yet). Past Perfect = had + V3 (happened FIRST in the past)!',
      },
    ],
    mistakes: [
      { wrong: 'While he walked home, he was dropping his key.', right: 'While he was walking home, he dropped his key.', why: 'The longer background action takes Past Continuous; the sudden drop takes Simple Past.' },
      { wrong: 'She has already ate her lunch.', right: 'She has already eaten her lunch.', why: 'After has/have/had, always use the past participle (eaten), not simple past (ate).' },
      { wrong: 'I am study English every evening.', right: 'I study English every evening.', why: 'Habits (“every evening”) take Simple Present, not “am + verb”.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-ten-1',
        question: 'Complete: "While the pupils ___ the banner, the principal walked in."',
        options: ['painted', 'were painting', 'are painting'],
        answer: 'were painting',
        hint: '“While” marks an ongoing action in the past.',
        explanation: 'Use Past Continuous (“were painting”) for the ongoing background action.',
      },
      {
        id: 'p3-lc-ten-2',
        question: 'Fill in the blank: "Maya has ___ her science essay neatly."',
        options: ['wrote', 'written', 'writing'],
        answer: 'written',
        hint: 'After “has”, use the past participle (V3) of “write”.',
        explanation: 'Present Perfect uses “has + V3”: “has written”.',
      },
    ],
    summary: [
      'Present/Past Continuous = is/am/are or was/were + V-ing for ongoing actions.',
      'Present Perfect = has/have + V3 (already, just, yet); Past Perfect = had + V3 (earlier past event).',
      'Always use V3 (eaten, written, seen) after has, have and had.',
    ],
    audioText:
      'Lesson Nine: Tenses Advanced. Use Present and Past Continuous for actions in progress, and build basic Present and Past Perfect sentences using has, have or had plus the past participle.',
  },
  {
    id: 'sentences',
    number: 10,
    phase: 'Part 4 · Sentence Mastery',
    title: 'Sentence Building',
    subtitle: 'Simple, Compound and Complex Sentences & Rearrangement',
    image: './assets/classroom-scene.jpg',
    labType: 'sentences',
    intro:
      'Good writing mixes short punchy sentences with joined sentences. Learn the difference between simple, compound and complex sentences, and practise arranging jumbled words into clear sense.',
    definition:
      'Sentence building combines clauses accurately using coordinating or subordinating words and puts words in logical English order.',
    objectives: [
      'Distinguish simple, compound and complex sentences.',
      'Use commas and connectors properly when joining clauses.',
      'Rearrange jumbled words and phrases into clear, grammatical sentences.',
    ],
    sections: [
      {
        code: '10.1',
        title: 'Simple, Compound and Complex Sentences',
        visualId: 'sent-types',
        concept:
          'A simple sentence has ONE independent clause (subject + verb). A compound sentence joins TWO equal clauses with a comma + FANBOYS (and, but, or, so, yet). A complex sentence joins one main clause with one dependent clause (because, although, when, if).',
        howToUse: [
          { name: 'Simple (1 Main Idea)', desc: '“The brown puppy chased the ball.”' },
          { name: 'Compound (2 Equal Ideas)', desc: '“It rained heavily, so we stayed indoors.”' },
          { name: 'Complex (Main + Helper Clause)', desc: '“We stayed indoors because it rained heavily.”' },
        ],
        examples: [
          { before: 'Simple: ', clue: 'The choir sang', after: ' two cheerful folk songs.' },
          { before: 'Compound: ', clue: 'Ben trained daily, yet', after: ' his cousin won the race.' },
          { before: 'Complex: ', clue: 'When the bell rang,', after: ' everyone lined up quietly.' },
          { before: 'Complex: ', clue: 'Although the bag was heavy,', after: ' Priya carried it alone.' },
        ],
        remember: 'Compound = Clause + , + and/but/or/so/yet + Clause. Complex = Main Clause + because/although/when/if Clause.',
      },
      {
        code: '10.2',
        title: 'Sentence Rearrangement',
        visualId: 'sent-order',
        concept:
          'When rearranging jumbled words, always build from the core: Subject (who) → Verb (action) → Object (what) → Place/Time. Check the capital letter at the start and the punctuation mark at the end.',
        howToUse: [
          { name: 'Step 1: Find Subject + Verb', desc: 'Spot who is doing the action and match the verb.' },
          { name: 'Step 2: Add Object / Details', desc: 'Place what receives the action next, then manner/place/time.' },
          { name: 'Step 3: Check Capital & End Mark', desc: 'Questions flip helper verb first (“Did Tom…”); statements start with subject.' },
        ],
        examples: [
          { before: 'Jumbled: library / the / silently / in / pupils / read → ', clue: 'The pupils read silently in the library.', after: '' },
          { before: 'Jumbled: baked / Sunday / cookies / Mum / on → ', clue: 'Mum baked cookies on Sunday.', after: '' },
          { before: 'Jumbled: umbrella / brought / you / an / have / ? → ', clue: 'Have you brought an umbrella?', after: '' },
        ],
        remember: 'Follow the golden order: Who (Subject) → Action (Verb) → What (Object) → Where / When.',
      },
    ],
    mistakes: [
      { wrong: 'The whistle blew, everyone stopped.', right: 'The whistle blew, so everyone stopped.', why: 'Never join two complete sentences with only a comma (comma splice).' },
      { wrong: 'Because the gate was locked.', right: 'We waited outside because the gate was locked.', why: 'A dependent clause alone is a fragment, not a complete sentence.' },
      { wrong: 'In the park happily played the children.', right: 'The children played happily in the park.', why: 'Standard English places Subject → Verb → Manner → Place.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-sent-1',
        question: 'Which sentence is a COMPLEX sentence?',
        options: ['The bus arrived early.', 'The bus arrived early, so we waited.', 'When the bus arrived, we boarded quickly.'],
        answer: 'When the bus arrived, we boarded quickly.',
        hint: 'A complex sentence uses a subordinator like when, because, if or although.',
        explanation: '“When the bus arrived” (dependent) + “we boarded quickly” (main) forms a complex sentence.',
      },
      {
        id: 'p3-lc-sent-2',
        question: 'Arrange cleanly: "always / neatly / her / Siti / packs / desk"',
        options: ['Siti neatly packs always her desk.', 'Siti always packs her desk neatly.', 'Her desk packs Siti always neatly.'],
        answer: 'Siti always packs her desk neatly.',
        hint: 'Subject → Frequency → Verb → Object → Manner.',
        explanation: '“Siti always packs her desk neatly.” follows natural English word order.',
      },
    ],
    summary: [
      'Simple = 1 clause; Compound = 2 equal clauses joined by comma + FANBOYS; Complex = main + dependent clause.',
      'Never mash two sentences with just a comma; never leave a “because/when” clause standing alone.',
      'Rearrange words in order: Subject → Verb → Object → Manner/Place/Time.',
    ],
    audioText:
      'Lesson Ten: Sentence Building. Compare simple, compound and complex sentences, avoid fragments and comma splices, and rearrange jumbled words in natural Subject Verb Object order.',
  },
  {
    id: 'subject-predicate',
    number: 11,
    phase: 'Part 4 · Sentence Mastery',
    title: 'Subject and Predicate',
    subtitle: 'Simple & Complete Subject and Simple & Complete Predicate',
    image: './assets/picnic-scene.jpg',
    labType: 'subject-predicate',
    intro:
      'Every complete sentence splits into two parts: a Subject (who or what it is about) and a Predicate (what it does or is). In this lesson, learn to spot both the simple and complete subject and predicate in any sentence.',
    definition:
      'The complete subject/predicate includes all describing words, while the simple subject/predicate is just the core noun or verb.',
    objectives: [
      'Separate the simple subject from the complete subject in longer sentences.',
      'Separate the simple predicate (main verb + helpers) from the complete predicate.',
      'Locate the true subject in questions and “There is/are…” sentences.',
    ],
    sections: [
      {
        code: '11.1',
        title: 'Simple and Complete Subject',
        visualId: 'sp-split',
        concept:
          'The Complete Subject is ALL the words that tell who or what the sentence is about. The Simple Subject is ONLY the main noun or pronoun inside that group, without its describing words.',
        howToUse: [
          { name: 'Complete Subject', desc: '“The cheerful girl in the blue uniform” | won the spelling bee.' },
          { name: 'Simple Subject', desc: 'Just the key noun: “girl” (drop “The cheerful” and “in the blue uniform”).' },
          { name: 'Tricky Inverted Starters', desc: 'In “There are three owls…” or “Did Omar win?”, the simple subjects are “owls” and “Omar”.' },
        ],
        examples: [
          { before: 'Complete: ', clue: 'Several eager tourists', after: ' visited the botanical garden. (Simple = tourists)' },
          { before: 'Complete: ', clue: 'My grandfather’s old pocket watch', after: ' still ticks. (Simple = watch)' },
          { before: 'Question: Have ', clue: 'the pupils', after: ' finished assembly? (Simple = pupils)' },
          { before: 'There are ', clue: 'five red lanterns', after: ' above the gate. (Simple = lanterns)' },
        ],
        remember: 'Drop all adjectives and “of/in/with” phrases to find the ONE main noun — that is the simple subject!',
      },
      {
        code: '11.2',
        title: 'Simple and Complete Predicate',
        visualId: 'sp-predicate',
        concept:
          'The Complete Predicate includes the verb PLUS every word that finishes what the subject does or is. The Simple Predicate is ONLY the verb (including any helping verbs like is, has, can or will).',
        howToUse: [
          { name: 'Complete Predicate', desc: 'The eagle | “soared silently above the rocky cliffs”.' },
          { name: 'Simple Predicate (1 word)', desc: 'Just the verb: “soared”.' },
          { name: 'Simple Predicate (Verb Team)', desc: 'Keep helping + main verb together: “has been reading” or “will arrive”.' },
        ],
        examples: [
          { before: 'The friendly puppy ', clue: 'wagged its fluffy tail', after: '. (Simple = wagged)' },
          { before: 'Our school choir ', clue: 'will perform on Friday', after: '. (Simple = will perform)' },
          { before: 'Mrs Tan ', clue: 'has graded all the essays', after: '. (Simple = has graded)' },
          { before: 'Two tall giraffes ', clue: 'munched green leaves', after: '. (Simple = munched)' },
        ],
        remember: 'Simple Predicate = ONLY the verb (plus helpers like is, will, has). Complete Predicate = verb + the rest!',
      },
    ],
    mistakes: [
      { wrong: 'Calling “The tall” the simple subject in “The tall boy ran.”', right: 'Simple subject = “boy”; complete subject = “The tall boy”.', why: 'Articles and adjectives belong to the complete subject, never the simple subject.' },
      { wrong: 'Saying “There” is the subject in “There are two frogs.”', right: 'The true subject is “two frogs” (simple: frogs).', why: '“There” is only an intro word — ask WHAT are there?' },
      { wrong: 'Leaving out the helper: saying “arrive” instead of “will arrive” is the simple predicate.', right: 'Simple predicate = “will arrive”.', why: 'Helping verbs are part of the simple predicate verb team.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-sp-1',
        question: 'What is the SIMPLE subject in: "A flock of noisy parrots flew past the window."?',
        options: ['A flock of noisy parrots', 'flock', 'parrots'],
        answer: 'flock',
        hint: 'Drop “of noisy parrots” — what is the core noun before “flew”?',
        explanation: '“Flock” is the simple subject (the main noun that “of noisy parrots” describes).',
      },
      {
        id: 'p3-lc-sp-2',
        question: 'What is the SIMPLE predicate in: "Mei has finished her colourful poster."?',
        options: ['has finished', 'finished her colourful poster', 'poster'],
        answer: 'has finished',
        hint: 'Keep the helping verb and main verb together.',
        explanation: '“Has finished” is the complete verb team (simple predicate).',
      },
    ],
    summary: [
      'Complete Subject = all words telling who/what; Simple Subject = just the core noun/pronoun.',
      'Complete Predicate = verb + rest of action; Simple Predicate = just the verb (+ helping verbs).',
      'Flip questions and skip “There” to locate the true subject.',
    ],
    audioText:
      'Lesson Eleven: Subject and Predicate Advanced. Separate simple subjects and simple predicates from complete subjects and predicates, keep helping verbs with the simple predicate, and spot hidden subjects in questions.',
  },
  {
    id: 'punctuation',
    number: 12,
    phase: 'Part 4 · Sentence Mastery',
    title: 'Punctuation and Writing',
    subtitle: 'Apostrophe, Quotation Marks, Commas & Dialogue/Paragraph Fixes',
    image: './assets/hero-grammar.jpg',
    labType: 'punctuation',
    intro:
      'Accurate punctuation makes dialogue come alive and turns messy paragraphs into clear, readable stories. Let us bring apostrophes, commas and speech marks together in real writing!',
    definition:
      'Punctuation organises dialogue and paragraphs cleanly using apostrophes, commas, quotation marks and new-speaker line breaks.',
    objectives: [
      'Use apostrophes for contractions (it’s, don’t, won’t) and possession (girl’s, boys’).',
      'Punctuate direct speech accurately with quotation marks (“ ”), commas and end marks.',
      'Edit dialogue and short paragraphs for missing capitals, commas and speaker breaks.',
    ],
    sections: [
      {
        code: '12.1',
        title: 'Apostrophe, Quotation Marks and Commas',
        visualId: 'punct-cap-dot',
        concept:
          'Apostrophes show missing letters (contractions) or ownership. Commas separate items in a list, opening phrases and names in direct address. Quotation marks wrap the exact words someone speaks aloud.',
        howToUse: [
          { name: 'Apostrophes', desc: 'Contraction: it’s (it is), don’t (do not). Possession: Maya’s pen, girls’ bags.' },
          { name: 'Commas', desc: 'Lists (“pears, plums and figs”), intro (“After lunch,”), direct address (“Sam, wait!”).' },
          { name: 'Quotation Marks (“ ”)', desc: 'Wrap spoken words only; keep . , ? ! INSIDE the closing marks!' },
        ],
        examples: [
          { before: '“Where is my blue umbrella', clue: '?”', after: ' asked Grandfather.' },
          { before: 'After the heavy storm', clue: ',', after: ' a bright rainbow appeared.' },
          { before: '“', clue: 'It’s', after: ' time to pack the ', clue2: 'children’s' },
        ].map((ex) =>
          ex.clue2
            ? { before: ex.before, clue: ex.clue, after: ` time to pack the ${ex.clue2} bags!” called Dad.` }
            : ex
        ),
        remember: 'In direct speech: Comma before quotes → Capital first spoken word → Put . ? ! INSIDE “ ”!',
      },
      {
        code: '12.2',
        title: 'Dialogue Writing and Paragraph Correction',
        visualId: 'punct-marks',
        concept:
          'In dialogue writing, start a NEW line whenever a different speaker begins talking. When editing a paragraph, check four things in order: capitals, end marks, commas/apostrophes and matching verb tenses.',
        howToUse: [
          { name: 'New Speaker = New Line', desc: 'Every change of speaker starts cleanly on its own line.' },
          { name: 'Split Dialogue', desc: '“Watch out,” warned Mei, “the floor is wet!”' },
          { name: '4-Step Paragraph Check', desc: '1. Capitals · 2. Full stops / ? / ! · 3. Commas & apostrophes · 4. Consistent tense.' },
        ],
        examples: [
          { before: 'Speaker 1: ', clue: '“Have you fed the rabbits?”', after: ' asked Uncle Lim.' },
          { before: 'Speaker 2 (new line): ', clue: '“Yes, I gave them carrots,”', after: ' replied Amir.' },
          { before: 'Edited paragraph: On ', clue: 'Monday, Ben', after: ' found ', clue2: 'Siti’s' },
        ].map((ex) =>
          ex.clue2
            ? { before: ex.before, clue: ex.clue, after: ` found ${ex.clue2} missing notebook.` }
            : ex
        ),
        remember: 'New speaker → new line! Proofread paragraphs in 4 passes: Capitals → End marks → Commas/Apostrophes → Tenses.',
      },
    ],
    mistakes: [
      { wrong: '“Hurry up” shouted Amir.', right: '“Hurry up!” shouted Amir.', why: 'Keep the exclamation mark (or comma) INSIDE the closing quotation marks.' },
      { wrong: 'Let’s eat Grandma!', right: 'Let’s eat, Grandma!', why: 'Always place a comma before a name in direct address.' },
      { wrong: 'Its raining outside, so pack you’re coat.', right: 'It’s raining outside, so pack your coat.', why: '“It’s” = it is; “your” shows ownership (you’re = you are).' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-punc-1',
        question: 'Which dialogue line is punctuated correctly?',
        options: ['Siti asked “Can we start now”?', 'Siti asked, “Can we start now?”', 'Siti asked, “can we start now?”'],
        answer: 'Siti asked, “Can we start now?”',
        hint: 'Check: comma before opening mark, capital C, and “?” inside the closing mark.',
        explanation: 'Use a comma before quotes, capitalise “Can”, and place “?” inside “ ”.',
      },
      {
        id: 'p3-lc-punc-2',
        question: 'Find the mistake in this paragraph line: "On friday, maya visited the science centre."',
        options: ['Missing apostrophe in science', '“friday” and “maya” need capital letters', 'Should end with a question mark'],
        answer: '“friday” and “maya” need capital letters',
        hint: 'Days of the week and people’s names are proper nouns.',
        explanation: 'Proper nouns (“Friday” and “Maya”) always begin with capital letters.',
      },
    ],
    summary: [
      'Use apostrophes for contractions (it’s, don’t) and possession (girl’s, boys’, children’s).',
      'In direct speech: comma before quote, capital first word, and . , ? ! inside “ ”.',
      'Start a new line for each new speaker and proofread paragraphs step by step.',
    ],
    audioText:
      'Lesson Twelve: Punctuation and Writing. Master apostrophes, commas and quotation marks, start a new line for each new speaker in dialogue, and proofread paragraphs cleanly.',
  },
];
