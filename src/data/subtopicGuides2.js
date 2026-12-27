// Beginner-to-full-understanding progressive teaching guides (Lessons 7–12, 2 subtopics each)
export const SUBTOPIC_GUIDES_2 = {
  preposition: [
    {
      intro: 'A preposition rarely works alone! It teams up with a noun to create a prepositional phrase that adds exact place, time or description to a sentence.',
      basic: 'In “The cat slept under the warm blanket”, the words “under the warm blanket” work together as one team to tell WHERE the cat slept.',
      howItWorks: 'Every prepositional phrase begins with a preposition (in, on, under, with, before) and ends with a noun or pronoun (the object of the preposition).',
      rules: [
        'Formula: Preposition + (describing words) + Noun/Pronoun.',
        'A prepositional phrase NEVER contains a subject + main verb (it is NOT a complete sentence).',
        'It can describe a noun (“the girl WITH the red hat”) OR a verb (“arrived BEFORE noon”).',
      ],
      types: [
        { name: 'Where (Place Phrase)', desc: 'Shows location.', ex: 'inside the blue box · on the desk' },
        { name: 'When (Time Phrase)', desc: 'Shows timing.', ex: 'after the bell · during the storm' },
        { name: 'Which One (Describing)', desc: 'Identifies a noun.', ex: 'the boy in the yellow cap' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Put your cup ', clue: 'on the wooden table', after: '.' },
        { level: 'Easy', before: 'The puppy hid ', clue: 'under the soft sofa', after: '.' },
        { level: 'Medium', before: 'The girl ', clue: 'with the blue ribbon', after: ' won first prize.' },
        { level: 'Medium', before: 'We finished our posters ', clue: 'before the afternoon bell', after: '.' },
        { level: 'Challenge', before: 'All the pupils waited ', clue: 'inside the air-conditioned hall', after: '.' },
        { level: 'Challenge', before: 'The kite floated ', clue: 'above the tall coconut trees', after: '.' },
      ],
      realLife: [
        { setting: 'Giving Directions', line: '“Walk past the red postbox and wait beside the library gate.”' },
        { setting: 'Describing a Photo', line: '“That is my cousin in the striped green shirt!”' },
      ],
      confusion: {
        title: 'Preposition vs Full Phrase',
        note: '“Above” alone is just the preposition. “Above the tall coconut trees” is the FULL prepositional phrase.',
      },
      visualCaption: 'See the simple equation: Preposition + Object (Noun) = Complete Prepositional Phrase.',
    },
    {
      intro: 'Some prepositions sound almost identical or have overlapping meanings — like between/among, since/for, beside/besides and through/across. Learning their exact contrast solves most exam traps.',
      basic: 'Share a sandwich BETWEEN 2 friends, or share stickers AMONG 20 classmates. Wait FOR 2 hours (length), or wait SINCE 2 p.m. (start time).',
      howItWorks: 'Check three quick clues: COUNT the items (2 vs 3+), check the TIME (start vs duration), and picture the SHAPE (inside 3D space vs flat surface).',
      rules: [
        'between = 2 items · among = 3 or more items.',
        'since = exact starting point (since Monday, since 2020) · for = duration (for 3 hours, for 5 years).',
        'beside = next to · besides = in addition to.',
        'through = inside a 3D space (tunnel, forest) · across = from one side to the other over a surface (road, bridge).',
      ],
      types: [
        { name: 'between / among', desc: 'Count the people or objects.', ex: 'between twins · among the crowd' },
        { name: 'since / for', desc: 'Start point vs total duration.', ex: 'since 2019 · for six years' },
        { name: 'beside / besides', desc: 'Location vs extra addition.', ex: 'sat beside me · besides art, I read' },
        { name: 'through / across', desc: '3D enclosed vs flat surface.', ex: 'through the tunnel · across the road' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Sit right ', clue: 'beside', after: ' your partner during group work.' },
        { level: 'Easy', before: 'Share the apple slices ', clue: 'between', after: ' the two sisters.' },
        { level: 'Medium', before: 'The kitten hid ', clue: 'among', after: ' the colourful pillows.' },
        { level: 'Medium', before: 'We have lived in this flat ', clue: 'for', after: ' eight years.' },
        { level: 'Challenge', before: 'Mr Tan has coached swimming ', clue: 'since', after: ' January 2018.' },
        { level: 'Challenge', before: '', clue: 'Besides', after: ' cycling, Amir also loves hiking ', clue2: 'through' },
      ].map((ex) =>
        ex.clue2 ? { level: ex.level, before: ex.before, clue: `${ex.clue} cycling, Amir also loves hiking ${ex.clue2}`, after: ' the forest trail.' } : ex
      ),
      realLife: [
        { setting: 'Talking About Hobbies', line: '“Besides playing chess, I have studied piano since 2021.”' },
        { setting: 'On a Road Trip', line: '“Our train zoomed through the tunnel and crossed across the wide bridge.”' },
      ],
      confusion: {
        title: '“Since” vs “For”',
        note: 'Never write *since five years! Ask: can I point to a clock/calendar start? Yes → since. Does it tell how long? Yes → for.',
      },
      visualCaption: 'Compare the four classic pairs side by side: count (between/among), meaning (beside/besides), time (since/for), and path (through/across).',
    },
  ],

  conjunction: [
    {
      intro: 'Conjunctions act like bridges joining short, choppy sentences into smooth, natural writing. They tell HOW two ideas relate: time, condition, reason or contrast.',
      basic: 'Instead of “Wait here. The bus stops.”, join them: “Wait here until the bus stops.”',
      howItWorks: 'Time connectors (while, until, before, after) order events. Condition connectors (if, unless) explain what must happen first.',
      rules: [
        'Use “while” for two ongoing actions happening at the same time.',
        'Use “until” to show a time limit (“up to the moment when”).',
        'Use “unless” to mean “if… not” — never add “not” again after “unless”!',
        'Put a comma after an opening clause: “If it rains, we will read indoors.” (No comma needed when it comes in the middle.)',
      ],
      types: [
        { name: 'while', desc: 'Two simultaneous actions.', ex: 'Mum cooked while Dad washed dishes.' },
        { name: 'until', desc: 'Up to a stopping point.', ex: 'Stay inside until the rain clears.' },
        { name: 'if / unless', desc: 'Conditions (“unless” = if not).', ex: 'Hurry unless you want to be late.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Wash your hands ', clue: 'before', after: ' dinner.' },
        { level: 'Easy', before: 'Wait on the pavement ', clue: 'until', after: ' the green man shines.' },
        { level: 'Medium', before: 'Priya sketched flowers ', clue: 'while', after: ' her brother practised piano.' },
        { level: 'Medium', before: 'Take a raincoat ', clue: 'unless', after: ' you want to get soaked.' },
        { level: 'Challenge', before: 'If we finish tidying early', clue: ',', after: ' we can play a card game.' },
        { level: 'Challenge', before: 'Plants will droop ', clue: 'unless', after: ' someone waters them regularly.' },
      ],
      realLife: [
        { setting: 'Safety Advice', line: '“Stay seated until the school bus comes to a complete stop.”' },
        { setting: 'At Home', line: '“I tidied my bookshelf while my sister watered the ferns.”' },
      ],
      confusion: {
        title: '“Unless” Already Contains “Not”!',
        note: 'Write “Unless you hurry, you will miss the bus.” NEVER write *Unless you don’t hurry…',
      },
      visualCaption: 'Notice what each connector signals: WHILE (same time), UNTIL (time limit), UNLESS (if not).',
    },
    {
      intro: 'Some conjunctions work in PAIRS (either… or, neither… nor), while “although” links surprising contrasts — and always works alone without “but”.',
      basic: 'Pick ONE of two: “either tea or juice”. Say NO to both: “neither Ben nor Sam”. Show surprise: “Although it rained, we smiled.”',
      howItWorks: 'Always keep paired words matched correctly and never use two contrast/reason words together for the same pair of clauses.',
      rules: [
        'Pair “either” ONLY with “or” (choice between two options).',
        'Pair “neither” ONLY with “nor” (negative for both — no extra “not” needed!).',
        'Use “although” to connect surprising contrast — NEVER pair it with “but” (*Although… but ❌).',
        'Place a comma after an opening “Although…” clause.',
      ],
      types: [
        { name: 'either … or', desc: 'Positive choice (1 of 2).', ex: 'You may choose either red or blue.' },
        { name: 'neither … nor', desc: 'Negative (not both).', ex: 'Neither Siti nor Mei forgot.' },
        { name: 'although', desc: 'Contrast (works alone!).', ex: 'Although it was steep, we climbed.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'We can ', clue: 'either walk or cycle', after: ' to the park.' },
        { level: 'Easy', before: '', clue: 'Neither the cat nor', after: ' the dog touched the cake.' },
        { level: 'Medium', before: '', clue: 'Although', after: ' it was chilly, the swimmers stayed cheerful.' },
        { level: 'Medium', before: 'You may bring ', clue: 'either a cap or a sunhat', after: '.' },
        { level: 'Challenge', before: 'Neither the coach ', clue: 'nor', after: ' the captain blamed anyone.' },
        { level: 'Challenge', before: 'Although he felt sleepy', clue: ',', after: ' Amir finished reading the chapter.' },
      ],
      realLife: [
        { setting: 'Ordering Food', line: '“Neither my brother nor I ordered spicy noodles — we picked either rice or soup.”' },
        { setting: 'After a Match', line: '“Although we felt tired, we cheered loudly for the winners.”' },
      ],
      confusion: {
        title: 'Never Double Up Connectors!',
        note: 'Pick ONE bridge: “Although it rained, we hiked.” OR “It rained, but we hiked.” NEVER put both “although” and “but” in one sentence!',
      },
      visualCaption: 'Check the exact pairs: EITHER pairs with OR · NEITHER pairs with NOR · ALTHOUGH stands alone without BUT.',
    },
  ],

  tenses: [
    {
      intro: 'Continuous tenses describe actions that are happening RIGHT NOW or were in progress in the past — just like watching a live video clip instead of a snapshot.',
      basic: 'Compare “Maya reads daily” (habit) with “Look! Maya is reading now” (happening right now!).',
      howItWorks: 'Always build Continuous tenses with TWO parts: a “be” helping verb (am/is/are for present, was/were for past) + the main verb ending in -ing.',
      rules: [
        'Present Continuous (am / is / are + V-ing): signals are now, right now, Look!, Listen!, at the moment.',
        'Past Continuous (was / were + V-ing): signals are while, as, at 8 p.m. yesterday.',
        'Interrupted Action: longer background action = Past Continuous (was/were + -ing); sudden short event = Simple Past (V-ed/V2).',
        'Do NOT use continuous form for everyday habits (*I am play daily ❌).',
      ],
      types: [
        { name: 'Present Continuous', desc: 'Happening right this second.', ex: 'The ducklings are paddling now.' },
        { name: 'Past Continuous (Single)', desc: 'Ongoing at an exact past time.', ex: 'At 7 p.m., Dev was studying.' },
        { name: 'Interrupted Action', desc: 'While + long (-ing) + short (V2).', ex: 'While I was reading, the bell rang.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Listen! The birds ', clue: 'are singing', after: ' in the garden.' },
        { level: 'Easy', before: 'I ', clue: 'am drawing', after: ' a bright rainbow right now.' },
        { level: 'Medium', before: 'At 6 p.m. yesterday, Sam ', clue: 'was washing', after: ' his bike.' },
        { level: 'Medium', before: 'While Maya ', clue: 'was watering', after: ' the ferns, it began to drizzle.' },
        { level: 'Challenge', before: 'As the pupils ', clue: 'were decorating', after: ' the hall, the lights flickered.' },
        { level: 'Challenge', before: 'We ', clue: 'were eating lunch', after: ' when the fire drill alarm rang.' },
      ],
      realLife: [
        { setting: 'Calling Home', line: '“Mum, look! It is pouring heavily right now.”' },
        { setting: 'Telling a Story', line: '“While I was walking past the bakery, I met my best friend!”' },
      ],
      confusion: {
        title: '“While” + Was/Were + -ing!',
        note: 'When two actions happen where one interrupts the other, the LONGER ongoing action gets “was/were + -ing”, and the SHORT interruption gets Simple Past.',
      },
      visualCaption: 'Compare the two live-action tenses: Present Continuous happens NOW; Past Continuous was IN PROGRESS in the past.',
    },
    {
      intro: 'Perfect tenses help us talk about COMPLETED actions clearly. Present Perfect connects a finished action to right now; Past Perfect shows which of TWO past actions happened first.',
      basic: '“I have finished my homework!” means it is DONE now (ready to show). “When we arrived, the bus had left” means the bus left FIRST.',
      howItWorks: 'Always build Perfect tenses with have/has/had + the Past Participle (V3 form like eaten, written, seen, finished).',
      rules: [
        'Present Perfect = has (he/she/it) or have (I/you/we/they) + V3.',
        'Signal words for Present Perfect: already, just, yet, never, ever.',
        'Past Perfect = had + V3 (for ALL subjects) — marks the EARLIER of two past actions.',
        'NEVER use Simple Past (V2) after has/have/had (*has ate ❌ → has eaten ✓; *have saw ❌ → have seen ✓).',
      ],
      types: [
        { name: 'Present Perfect (has/have)', desc: 'Completed with a result NOW.', ex: 'She has just baked muffins.' },
        { name: 'Questions with “yet”', desc: 'Ask if something is done yet.', ex: 'Have you returned the books yet?' },
        { name: 'Past Perfect (had)', desc: 'Event #1 before Event #2 in past.', ex: 'The show had started when we arrived.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'I ', clue: 'have finished', after: ' my spelling worksheet.' },
        { level: 'Easy', before: 'Mei ', clue: 'has just watered', after: ' the potted plants.' },
        { level: 'Medium', before: 'Ravi ', clue: 'has already packed', after: ' his excursion bag.' },
        { level: 'Medium', before: 'Have you ', clue: 'seen', after: ' my green library folder?' },
        { level: 'Challenge', before: 'Before the bell rang, Amir ', clue: 'had completed', after: ' his sketch.' },
        { level: 'Challenge', before: 'By the time we reached the pier, the ferry ', clue: 'had sailed', after: ' away.' },
      ],
      realLife: [
        { setting: 'After School', line: '“Have you eaten lunch yet? I have already packed my sports gear.”' },
        { setting: 'Recounting a Trip', line: '“When we arrived at the hall, the concert had already started.”' },
      ],
      confusion: {
        title: 'Past Participle (V3) vs Simple Past (V2)',
        note: 'Always check the V3 list after has/have/had: eat → ate → eaten · write → wrote → written · see → saw → seen · go → went → gone.',
      },
      visualCaption: 'Spot the exact formulas: Present Perfect = has/have + V3 (linked to now); Past Perfect = had + V3 (happened FIRST).',
    },
  ],

  sentences: [
    {
      intro: 'Strong writers mix short and long sentences so stories flow smoothly. There are three main sentence structures: Simple, Compound and Complex.',
      basic: 'A Simple sentence holds 1 idea. A Compound sentence joins 2 equal ideas with “, and/but/so/yet”. A Complex sentence joins 1 main idea with 1 helper idea (because, when, although).',
      howItWorks: 'Count the subject + verb clauses and look at the connector between them to identify the exact sentence structure instantly.',
      rules: [
        'Simple = 1 independent clause (“The choir sang cheerfully.”).',
        'Compound = 2 independent clauses joined by a comma + FANBOYS (for, and, nor, but, or, yet, so).',
        'Complex = 1 main clause + 1 dependent clause starting with because, when, although, if or unless.',
        'Avoid comma splices (*The bell rang, everyone left ❌) and fragments (*Because it rained ❌).',
      ],
      types: [
        { name: 'Simple (1 idea)', desc: 'Stands cleanly on its own.', ex: 'The stars twinkled brightly.' },
        { name: 'Compound (2 equal)', desc: 'Both halves can stand alone.', ex: 'It rained, so we stayed indoors.' },
        { name: 'Complex (Main + Sub)', desc: 'One half depends on the other.', ex: 'When it rained, we stayed indoors.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Simple: ', clue: 'The brown puppy chased', after: ' the ball.' },
        { level: 'Easy', before: 'Compound: ', clue: 'Ben ran fast, so', after: ' he caught the bus.' },
        { level: 'Medium', before: 'Complex: ', clue: 'Because it started raining,', after: ' we opened our umbrellas.' },
        { level: 'Medium', before: 'Compound: ', clue: 'Noah studied hard, yet', after: ' he felt nervous.' },
        { level: 'Challenge', before: 'Complex: ', clue: 'Although the bag was heavy,', after: ' Priya carried it alone.' },
        { level: 'Challenge', before: 'Fixed run-on: The whistle blew', clue: ', so', after: ' everyone froze immediately.' },
      ],
      realLife: [
        { setting: 'Writing a Story', line: '“Mix one simple sentence with a compound or complex sentence for exciting rhythm!”' },
        { setting: 'Explaining Reasons', line: '“When the timer beeped, we lifted the golden muffins out carefully.”' },
      ],
      confusion: {
        title: 'Compound vs Complex',
        note: 'Split at the connector: if BOTH halves make full sentences alone → Compound (joined by and/but/or/so/yet). If one half needs the other (“Because it rained.”) → Complex!',
      },
      visualCaption: 'Compare all three structures: 1 clause = Simple · 2 equal clauses = Compound · Main + dependent clause = Complex.',
    },
    {
      intro: 'Sentence rearrangement turns mixed-up words into crystal-clear English. Think of arranging puzzle pieces in a predictable pattern every single time.',
      basic: 'Always find WHO is doing the action first (Subject), then WHAT they do (Verb), then the rest!',
      howItWorks: 'Statements follow Subject → Verb → Object → Manner/Place/Time. Questions flip the helping verb (is, are, do, did, have) right in front of the subject.',
      rules: [
        'Statements: Subject (Who) → Verb (Action) → Object (What) → Manner (How) → Place (Where) → Time (When).',
        'Yes/No Questions: Helping Verb → Subject → Main Verb → Rest + ? (“Have you brought an umbrella?”).',
        'WH Questions: WH-word → Helping Verb → Subject → Main Verb + ? (“Where did you put my bag?”).',
        'Always double-check the capital letter at the start and the end mark (. / ? / !).',
      ],
      types: [
        { name: 'Statement Order', desc: 'S → V → O → M/P/T.', ex: 'Mei wakes early every morning.' },
        { name: 'Yes/No Question', desc: 'Helper → S → V.', ex: 'Have you found your keys?' },
        { name: 'WH Question', desc: 'WH → Helper → S → V.', ex: 'Where did you put my bag?' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'park / walked / we / the / to → ', clue: 'We walked to the park.', after: '' },
        { level: 'Easy', before: 'baked / Mum / cookies / Sunday / on → ', clue: 'Mum baked cookies on Sunday.', after: '' },
        { level: 'Medium', before: 'early / morning / wakes / Mei / every → ', clue: 'Mei wakes early every morning.', after: '' },
        { level: 'Medium', before: 'always / neatly / her / Siti / packs / desk → ', clue: 'Siti always packs her desk neatly.', after: '' },
        { level: 'Challenge', before: 'umbrella / an / brought / have / you / ? → ', clue: 'Have you brought an umbrella?', after: '' },
        { level: 'Challenge', before: 'did / where / put / bag / my / you / ? → ', clue: 'Where did you put my bag?', after: '' },
      ],
      realLife: [
        { setting: 'Checking Your Draft', line: '“Always read your rearranged sentence aloud — your ear spots awkward order right away!”' },
        { setting: 'Exam Strategy', line: '“Tick off each jumbled word as you use it so no word is left out.”' },
      ],
      confusion: {
        title: 'Question Order vs Statement Order',
        note: 'Never write *Where you did put my bag? Swap the helper and subject: “Where did you put my bag?”.',
      },
      visualCaption: 'Follow the 4-tile track for statements: 1. Subject → 2. Verb → 3. Manner → 4. Place/Time.',
    },
  ],

  'subject-predicate': [
    {
      intro: 'Every complete sentence tells us WHO or WHAT it is about — that is the Subject. Now we learn to separate the FULL subject phrase from its ONE main noun.',
      basic: 'In “The sleepy ginger cat curled up”, ALL four words form the Complete Subject, while the single word “cat” is the Simple Subject.',
      howItWorks: 'To locate the simple subject quickly, strip away articles (a, an, the), adjectives (sleepy, ginger) and phrases starting with “of/in/with”. Whatever core noun remains is the simple subject!',
      rules: [
        'Complete Subject = the main noun/pronoun PLUS every word describing it.',
        'Simple Subject = ONLY the single core noun or pronoun (or compound nouns joined by and).',
        'In “There is/are…” sentences, skip “There” and ask WHAT is/are there!',
        'In questions, flip the sentence into a statement to spot the subject easily.',
      ],
      types: [
        { name: 'Complete Subject', desc: 'Entire naming group before verb.', ex: 'My grandfather’s old watch' },
        { name: 'Simple Subject', desc: 'One main noun only.', ex: 'watch' },
        { name: 'Inverted Subject', desc: 'Found after the verb.', ex: 'There are six apples. → apples' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Complete: ', clue: 'The small white rabbit', after: ' hopped. (Simple: rabbit)' },
        { level: 'Easy', before: 'Complete: ', clue: 'Two tall giraffes', after: ' munched leaves. (Simple: giraffes)' },
        { level: 'Medium', before: 'Complete: ', clue: 'The cheerful girl in blue', after: ' won the medal. (Simple: girl)' },
        { level: 'Medium', before: 'Complete: ', clue: 'A box of shiny buttons', after: ' spilled. (Simple: box)' },
        { level: 'Challenge', before: 'Inverted: There are ', clue: 'five red lanterns', after: ' above the gate. (Simple: lanterns)' },
        { level: 'Challenge', before: 'Question: Have ', clue: 'the pupils', after: ' finished assembly? (Simple: pupils)' },
      ],
      realLife: [
        { setting: 'Checking Agreement', line: '“Finding the simple subject tells you instantly whether the verb takes is or are!”' },
        { setting: 'Editing Writing', line: '“In ‘A flock of birds flies’, the simple subject is flock (singular) — so flies is right.”' },
      ],
      confusion: {
        title: 'Do NOT pick a word inside an “of…” phrase!',
        note: 'In “A basket of ripe figs fell”, the simple subject is “basket” — NOT “figs”!',
      },
      visualCaption: 'Notice the difference: Complete Subject holds all describing words; Simple Subject zooms in on just the core noun.',
    },
    {
      intro: 'The Predicate tells what the subject does or is. Just like the subject, it has a FULL phrase (Complete Predicate) and a core verb team (Simple Predicate).',
      basic: 'In “Our choir will perform on Friday”, “will perform on Friday” is the Complete Predicate, and “will perform” is the Simple Predicate.',
      howItWorks: 'The Simple Predicate ALWAYS holds the main verb PLUS any helping verbs (is, are, was, has, have, will, can, must). Drop the rest of the phrase to isolate it.',
      rules: [
        'Complete Predicate = the verb PLUS every word that finishes the action or description.',
        'Simple Predicate = ONLY the verb (or helping verb + main verb team).',
        'Never leave a helping verb behind: in “has finished”, the simple predicate is “has finished”, NOT just “finished”.',
      ],
      types: [
        { name: 'Simple Predicate (1 verb)', desc: 'Single action or linking verb.', ex: 'Birds sang sweetly. → sang' },
        { name: 'Simple Predicate (Verb Team)', desc: 'Helper + main verb together.', ex: 'has painted · will leave · is jumping' },
        { name: 'Complete Predicate', desc: 'Entire action/description part.', ex: 'sang sweetly in the tree' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Birds ', clue: 'sang sweetly', after: '. (Simple: sang)' },
        { level: 'Easy', before: 'The puppy ', clue: 'wagged its fluffy tail', after: '. (Simple: wagged)' },
        { level: 'Medium', before: 'Ravi ', clue: 'read his comic silently', after: '. (Simple: read)' },
        { level: 'Medium', before: 'Our bus ', clue: 'will leave at eight', after: '. (Simple: will leave)' },
        { level: 'Challenge', before: 'The scouts ', clue: 'have pitched three tents', after: '. (Simple: have pitched)' },
        { level: 'Challenge', before: 'Mrs Tan ', clue: 'has graded all the essays', after: '. (Simple: has graded)' },
      ],
      realLife: [
        { setting: 'Checking Complete Sentences', line: '“If your sentence has no simple predicate (verb), it is only a fragment!”' },
        { setting: 'Exam Checking', line: '“Underline the verb first — everything from the verb to the end is the complete predicate.”' },
      ],
      confusion: {
        title: 'Keep Helping Verbs in the Simple Predicate!',
        note: 'In “Mei is painting a banner”, don’t drop “is”. The full simple predicate is “is painting”.',
      },
      visualCaption: 'Compare side by side: Complete Predicate holds the whole action phrase; Simple Predicate isolates just the verb team.',
    },
  ],

  punctuation: [
    {
      intro: 'Punctuation marks act like road signs for readers. Apostrophes show missing letters or ownership, commas create natural pauses, and quotation marks wrap exact spoken words.',
      basic: 'Compare “Let’s eat Grandma!” (scary!) with “Let’s eat, Grandma!” (polite!). One tiny comma changes the entire meaning!',
      howItWorks: 'Check why each mark is placed: apostrophes replace missing letters or point to owners, commas separate clauses/lists/names, and speech marks lock dialogue together.',
      rules: [
        'Apostrophe (’) for contractions (it’s = it is, won’t = will not, don’t = do not) and ownership (Maya’s, girls’, children’s).',
        'Commas (,) for 3+ item lists, after opening time phrases (“After lunch,”), and around names in direct address (“Sam, wait!”).',
        'Quotation marks (“ ”): comma before opening quote, CAPITAL first spoken word, and put . , ? ! INSIDE the closing marks!',
      ],
      types: [
        { name: 'Apostrophe (’)', desc: 'Contraction OR ownership.', ex: 'it’s · don’t · Ben’s · children’s' },
        { name: 'Comma (,)', desc: 'Pause in lists, openers & address.', ex: 'After lunch, Maya, sit here.' },
        { name: 'Quotation Marks (“ ”)', desc: 'Wrap exact spoken dialogue.', ex: 'Dad said, “Close the door.”' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'We packed pears', clue: ',', after: ' plums and milk.' },
        { level: 'Easy', before: '', clue: 'Maya,', after: ' please pass the glue stick.' },
        { level: 'Medium', before: 'After the heavy storm', clue: ',', after: ' a bright rainbow appeared.' },
        { level: 'Medium', before: '“', clue: 'It’s', after: ' time to feed the hamster inside ', clue2: 'its' },
        { level: 'Challenge', before: 'Siti asked', clue: ', “', after: 'Can we start now?”' },
        { level: 'Challenge', before: '“What a surprise', clue: '!”', after: ' cried Dev.' },
      ].map((ex) =>
        ex.clue2 ? { level: ex.level, before: ex.before, clue: ex.clue, after: ` time to feed the hamster inside ${ex.clue2} cage!”` } : ex
      ),
      realLife: [
        { setting: 'Writing Notes', line: '“We won’t miss Ben’s birthday party on Saturday!”' },
        { setting: 'Story Dialogue', line: '“Where is my blue umbrella?” asked Grandfather.' },
      ],
      confusion: {
        title: '“It’s” vs “Its”',
        note: 'Always expand “it’s” to “it is” in your head. If “it is” sounds wrong (“The cat licked it is paw”), use “its” with NO apostrophe!',
      },
      visualCaption: 'Check all three essential marks: Apostrophes for contractions/owners, Commas for pauses, and Quotes wrapping punctuation inside.',
    },
    {
      intro: 'When writing stories, conversations (dialogue) and clean paragraphs make your ideas shine. Formatting dialogue properly ensures readers always know who is speaking.',
      basic: 'Every time a DIFFERENT person starts speaking, drop down to a brand-new line!',
      howItWorks: 'Combine speaker formatting with a quick 4-step paragraph proofread: Capitals → End Marks → Commas & Apostrophes → Consistent Verb Tense.',
      rules: [
        'Rule 1 (New Speaker = New Line): Start a fresh line every time the speaker changes.',
        'Rule 2 (Split Dialogue): “Watch out,” warned Mei, “the floor is wet!”',
        'Rule 3 (Proper Nouns): Capitalise days (Friday), months (July), festivals and names (Priya).',
        'Rule 4 (Paragraph Proofread): Read once for capitals, once for . ? !, once for commas/apostrophes, and once for tense.',
      ],
      types: [
        { name: 'New Speaker Line', desc: 'Separates each character cleanly.', ex: 'Line 1: “Ready?” · Line 2: “Yes!”' },
        { name: 'Split Dialogue', desc: 'Speaker tag in the middle.', ex: '“Wait,” said Sam, “I forgot my hat!”' },
        { name: '4-Pass Edit', desc: 'Simple proofreading checklist.', ex: 'Capitals → Marks → Commas → Tense' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Speaker 1: ', clue: '“Have you fed the rabbits?”', after: ' asked Uncle Lim.' },
        { level: 'Easy', before: 'Speaker 2 (new line): ', clue: '“Yes, I gave them carrots,”', after: ' replied Amir.' },
        { level: 'Medium', before: 'Corrected day & name: On ', clue: 'Friday, Ben', after: ' visited the museum.' },
        { level: 'Medium', before: 'Corrected opener: ', clue: 'Yesterday, Priya', after: ' lost her red umbrella.' },
        { level: 'Challenge', before: 'Split dialogue: “Hurry up,” ', clue: 'called Mum,', after: ' “the bus is arriving!”' },
        { level: 'Challenge', before: 'Tense consistency: We ', clue: 'walked home and ate', after: ' warm soup.' },
      ],
      realLife: [
        { setting: 'Exam Composition', line: '“Clean dialogue breaks and zero missing capitals instantly boost your writing clarity!”' },
        { setting: 'Self-Check', line: '“Take 2 minutes after writing to run the 4-step proofread.”' },
      ],
      confusion: {
        title: 'Do NOT crowd two speakers onto one line!',
        note: 'Readers get confused when two characters speak on the same line. Give each new speaker a fresh line.',
      },
      visualCaption: 'Follow the two pillars of clean writing: New speaker on a new line, plus the 4-step paragraph proofread.',
    },
  ],
};
