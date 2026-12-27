// Primary 3 English Grammar — Lessons 1 to 6 (Class 5 friendly, practical usage)
export const LESSONS_PART_1 = [
  {
    id: 'noun',
    number: 1,
    phase: 'Part 1 · Word Builders',
    title: 'Noun',
    subtitle: 'Countable/Uncountable, Plural Exceptions & Possessive Nouns',
    image: './assets/park-scene.jpg',
    labType: 'noun',
    intro:
      'Nouns are words that name people, places, animals, things and ideas. In this lesson, learn how to count nouns accurately, spell tricky plurals and show ownership with apostrophes.',
    definition:
      'Using nouns accurately means choosing the right counting words, plural spellings and apostrophe forms.',
    objectives: [
      'Tell countable nouns apart from uncountable nouns and pair them with the right quantifiers.',
      'Spell singular and plural exceptions accurately (loaves, sheep, deer, furniture).',
      'Use apostrophes correctly to show singular and plural ownership.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Countable and Uncountable Nouns',
        visualId: 'noun-types',
        concept:
          'Countable nouns are things you can count one by one (one book, three mangoes). Uncountable nouns are substances, liquids or ideas that cannot be counted individually (water, advice, luggage). Because you cannot count them, uncountable nouns never take “a/an” or plural “-s”.',
        howToUse: [
          { name: 'With Countable Nouns', desc: 'Use a/an, numbers, many, a few or several (many pencils, a few biscuits).' },
          { name: 'With Uncountable Nouns', desc: 'Use much, a little, some or a measuring phrase (a piece of advice, two glasses of water).' },
          { name: 'Exam Watchlist', desc: 'Words like advice, luggage, furniture, news and homework are ALWAYS uncountable.' },
        ],
        examples: [
          { before: 'We packed ', clue: 'three pieces of luggage', after: ' into the car boot.' },
          { before: 'There is only ', clue: 'a little', after: ' milk left in the jug.' },
          { before: 'Our coach gave us ', clue: 'some helpful advice', after: ' before the match.' },
          { before: 'How ', clue: 'many notebooks', after: ' did you place on the shelf?' },
        ],
        remember: 'Never add “-s” or “a/an” to uncountable nouns like advice, luggage, furniture or news.',
      },
      {
        code: '1.2',
        title: 'Singular/Plural Exceptions and Possessive Nouns',
        visualId: 'noun-gender-plural',
        concept:
          'Some nouns break the usual “add -s” rule when they become plural. Nouns ending in -f/-fe often change to -ves, while a few animal nouns stay exactly the same. Possessive nouns use an apostrophe (’) to show who owns something.',
        howToUse: [
          { name: '-f / -fe → -ves', desc: 'loaf → loaves · shelf → shelves · knife → knives · wolf → wolves.' },
          { name: 'Same Singular & Plural', desc: 'one sheep → five sheep · one deer → three deer · aircraft → aircraft.' },
          { name: 'Singular Owner (’s)', desc: 'Add ’s for one owner: the girl’s umbrella, Ravi’s bicycle.' },
          { name: 'Plural Owner (s’ vs ’s)', desc: 'Ends in -s → add ’ only (boys’ lockers). Irregular plural → add ’s (children’s books).' },
        ],
        examples: [
          { before: 'Dad bought two warm ', clue: 'loaves', after: ' of bread for breakfast.' },
          { before: 'Four ', clue: 'deer', after: ' drank quietly beside the forest stream.' },
          { before: 'The ', clue: 'girls’', after: ' netball jerseys were folded neatly.' },
          { before: 'All the ', clue: 'children’s', after: ' paintings hung along the corridor.' },
        ],
        remember: 'Plural ending in -s? Put the apostrophe AFTER the s (boys’). Irregular plural? Add ’s (children’s).',
      },
    ],
    mistakes: [
      { wrong: 'She carried three heavy luggages.', right: 'She carried three heavy pieces of luggage.', why: 'Luggage is uncountable and never takes -s.' },
      { wrong: 'We spotted five sheeps in the meadow.', right: 'We spotted five sheep in the meadow.', why: 'Sheep stays the same in both singular and plural.' },
      { wrong: 'The childrens’ shoes were lined up outside.', right: 'The children’s shoes were lined up outside.', why: 'Children is already plural without -s, so add ’s.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-noun-1',
        question: 'Choose the correct phrase: "All the ___ bags were stored in the locker room." (many boys)',
        options: ['boy’s', 'boys’', 'boys’s'],
        answer: 'boys’',
        hint: 'There are many boys, and “boys” already ends with -s.',
        explanation: 'Add only an apostrophe after a plural noun ending in -s: “boys’”.',
      },
      {
        id: 'p3-lc-noun-2',
        question: 'Which sentence is grammatically correct?',
        options: ['I heard two good news today.', 'I heard a good news today.', 'I heard some good news today.'],
        answer: 'I heard some good news today.',
        hint: '“News” is an uncountable noun.',
        explanation: 'Uncountable nouns take “some” or “a piece of”, never “a” or numbers.',
      },
    ],
    summary: [
      'Countable nouns take many / a few; uncountable nouns (advice, luggage, news) take much / a little / some.',
      'Watch plural exceptions: loaves, shelves (-ves) and deer, sheep (unchanged).',
      'Possessives: girl’s (1), boys’ (many ending in -s), children’s (irregular plural).',
    ],
    audioText:
      'Lesson One: Noun Advanced. Learn how to tell countable and uncountable nouns apart, spell plural exceptions like loaves, deer and sheep, and place apostrophes accurately in singular and plural possessive nouns.',
  },
  {
    id: 'pronoun',
    number: 2,
    phase: 'Part 1 · Word Builders',
    title: 'Pronoun',
    subtitle: 'Reflexive, Interrogative & Relative Pronouns (who, which, that)',
    image: './assets/pronouns-scene.jpg',
    labType: 'pronoun',
    intro:
      'Pronouns are words like he, she, mine and themselves that replace nouns so we do not repeat names. In this lesson, learn reflexive, interrogative and relative pronouns to write smooth sentences.',
    definition:
      'Reflexive, interrogative and relative pronouns let you talk about self-actions, ask questions and connect ideas without repeating nouns.',
    objectives: [
      'Use reflexive pronouns (myself, himself, themselves) when the doer and receiver match.',
      'Choose the right interrogative pronoun (who, whom, whose, which, what) to ask questions.',
      'Join clauses cleanly using relative pronouns (who, which, that).',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Reflexive and Interrogative Pronouns',
        visualId: 'pronoun-personal',
        concept:
          'Reflexive pronouns end in -self or -selves and show that the person doing the action is also receiving it (Maya taught herself). Interrogative pronouns begin questions about people, things or ownership.',
        howToUse: [
          { name: 'Reflexive (-self / -selves)', desc: 'myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.' },
          { name: 'Who vs Whom', desc: 'Use “who” as the doer (“Who won?”). Use “whom” after a preposition (“To whom did you speak?”).' },
          { name: 'Whose vs Which vs What', desc: '“Whose” asks who owns it · “Which” picks from a small set · “What” asks openly.' },
        ],
        examples: [
          { before: 'The pupils tidied the science lab by ', clue: 'themselves', after: '.' },
          { before: 'Amir baked a chocolate muffin all by ', clue: 'himself', after: '.' },
          { before: '', clue: 'Whose', after: ' green water bottle is sitting on the bench?' },
          { before: '', clue: 'Which', after: ' of these three storybooks would you like to borrow?' },
        ],
        remember: 'Always use “himself” and “themselves” — never “hisself” or “theirselves”!',
      },
      {
        code: '2.2',
        title: 'Relative Pronouns (who, which, that)',
        visualId: 'pronoun-demo',
        concept:
          'Relative pronouns join two short sentences into one smooth sentence by linking back to a noun right before them. Picking the right word depends on whether that noun is a person, an animal or a thing.',
        howToUse: [
          { name: 'who (People)', desc: 'Use “who” after a person (“The boy who helped me is my neighbour”).' },
          { name: 'which (Animals & Things)', desc: 'Use “which” after objects or animals (“The kite which flew highest was red”).' },
          { name: 'that (People or Things)', desc: '“That” can replace “who” or “which” in everyday defining clauses.' },
        ],
        examples: [
          { before: 'The firefighter ', clue: 'who', after: ' rescued the kitten was cheered by everyone.' },
          { before: 'The library book ', clue: 'which', after: ' I borrowed yesterday has colourful maps.' },
          { before: 'This is the puppy ', clue: 'that', after: ' followed us home from the park.' },
          { before: 'The chef ', clue: 'who', after: ' baked these tarts won a gold medal.' },
        ],
        remember: 'Use “who” for people and “which” for things or animals — never write “the boy which”!',
      },
    ],
    mistakes: [
      { wrong: 'They painted the mural by theirselves.', right: 'They painted the mural by themselves.', why: '“Theirselves” is not a standard word; use “themselves”.' },
      { wrong: 'The girl which won first prize smiled brightly.', right: 'The girl who won first prize smiled brightly.', why: 'Use “who” (or “that”) for people, not “which”.' },
      { wrong: 'Who’s bicycle is parked near the gate?', right: 'Whose bicycle is parked near the gate?', why: '“Who’s” means “who is”; “whose” asks about ownership.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-pron-1',
        question: 'Fill in the blank: "No one helped Ben; he fixed the bicycle chain by ___."',
        options: ['hisself', 'himself', 'him'],
        answer: 'himself',
        hint: 'Choose the correct singular male reflexive pronoun.',
        explanation: 'The reflexive pronoun for “he/Ben” is always “himself”.',
      },
      {
        id: 'p3-lc-pron-2',
        question: 'Join cleanly: "The clock ___ hangs above the door chimes every hour."',
        options: ['who', 'which', 'whose'],
        answer: 'which',
        hint: 'A clock is an object, not a person.',
        explanation: 'Use “which” (or “that”) for things and objects.',
      },
    ],
    summary: [
      'Reflexive pronouns (-self / -selves) match the subject: himself, herself, ourselves, themselves.',
      'Interrogative pronouns ask questions: who, whom, whose, which, what.',
      'Relative pronouns join clauses: who (people), which (things/animals), that (both).',
    ],
    audioText:
      'Lesson Two: Pronoun Advanced. Practise reflexive pronouns like himself and themselves, interrogative pronouns like whose and which, and relative pronouns who, which and that to join sentences smoothly.',
  },
  {
    id: 'verb',
    number: 3,
    phase: 'Part 1 · Word Builders',
    title: 'Verb',
    subtitle: 'Transitive and Intransitive Verbs & Subject-Verb Agreement',
    image: './assets/picnic-scene.jpg',
    labType: 'verb',
    intro:
      'Some verbs pass their action onto an object, while others stand complete on their own. At the same time, every verb must match its true subject in number.',
    definition:
      'Knowing whether a verb needs an object and matching the verb to its true subject keeps sentences accurate.',
    objectives: [
      'Identify transitive verbs (with a direct object) and intransitive verbs (no object).',
      'Match singular and plural subjects with the right verb form.',
      'Spot the real subject when phrases or words like “each” or “everyone” appear.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Transitive and Intransitive Verbs',
        visualId: 'verb-action',
        concept:
          'A transitive verb needs a receiver (an object) to complete its meaning — ask “verb + WHAT?” or “verb + WHOM?”. An intransitive verb makes complete sense by itself without an object.',
        howToUse: [
          { name: 'Transitive (Has Object)', desc: '“Siti kicked the ball.” (Kicked WHAT? → the ball = object).' },
          { name: 'Intransitive (No Object)', desc: '“The baby slept peacefully.” (Slept WHAT? → nothing! “peacefully” tells how).' },
          { name: 'Same Verb, Two Ways', desc: '“He opened the gate.” (transitive) vs “The gate opened.” (intransitive).' },
        ],
        examples: [
          { before: 'Riya ', clue: 'carried the heavy basket', after: ' upstairs. (Transitive)' },
          { before: 'The hungry sparrows ', clue: 'chirped', after: ' loudly at dawn. (Intransitive)' },
          { before: 'Uncle Tan ', clue: 'repaired the broken clock', after: '. (Transitive)' },
          { before: 'Everyone ', clue: 'laughed', after: ' during the funny puppet show. (Intransitive)' },
        ],
        remember: 'Ask “Verb + WHAT / WHOM?” If a noun answers it, the verb is transitive!',
      },
      {
        code: '3.2',
        title: 'Subject-Verb Agreement',
        visualId: 'verb-helping',
        concept:
          'A singular subject takes a singular verb (often ending in -s in present tense). A plural subject takes a plural verb (no -s). Always find the main subject and ignore extra words in between.',
        howToUse: [
          { name: 'Singular vs Plural', desc: 'One duck swims. / Two ducks swim. (Only ONE -s between subject and verb!)' },
          { name: 'Each / Every / Everyone', desc: 'Words like each, every, everyone and nobody ALWAYS take a singular verb.' },
          { name: 'Ignore Middle Phrases', desc: '“The basket of ripe mangoes IS sweet.” (Main subject = basket, not mangoes!).' },
        ],
        examples: [
          { before: 'Every pupil in our class ', clue: 'brings', after: ' a reusable bottle.' },
          { before: 'The bunch of yellow bananas ', clue: 'looks', after: ' fresh and ripe.' },
          { before: 'Both Priya and Mei ', clue: 'practise', after: ' badminton after school.' },
          { before: 'Nobody in the hall ', clue: 'knows', after: ' the riddle answer yet.' },
        ],
        remember: 'Find the TRUE subject first — skip “of…” phrases and treat each / everyone as singular!',
      },
    ],
    mistakes: [
      { wrong: 'Everyone in the hall have a seat.', right: 'Everyone in the hall has a seat.', why: '“Everyone” is singular and takes the singular verb “has”.' },
      { wrong: 'The box of coloured pencils are on the desk.', right: 'The box of coloured pencils is on the desk.', why: 'The real subject is “box” (singular), not “pencils”.' },
      { wrong: 'She can plays the violin well.', right: 'She can play the violin well.', why: 'After modal helpers (can, must, will), always keep the base verb.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-verb-1',
        question: 'Which sentence has a TRANSITIVE verb?',
        options: ['The kittens slept softly.', 'Noah kicked the football.', 'The leaves fell slowly.'],
        answer: 'Noah kicked the football.',
        hint: 'Ask “Verb + WHAT?” to spot the direct object.',
        explanation: '“Kicked WHAT? → the football.” Because there is an object, “kicked” is transitive.',
      },
      {
        id: 'p3-lc-verb-2',
        question: 'Choose the agreeing verb: "Each of the runners ___ a numbered bib."',
        options: ['wear', 'wears', 'wearing'],
        answer: 'wears',
        hint: 'The subject is “Each” (one person at a time).',
        explanation: '“Each” is always singular, so the verb takes -s: “wears”.',
      },
    ],
    summary: [
      'Transitive verbs pass action to an object (“kicked the ball”); intransitive verbs need no object (“slept”).',
      'Singular subjects and words like each, every, everyone and nobody take singular verbs.',
      'Ignore “of…” phrases between the subject and the verb before choosing is/are or -s.',
    ],
    audioText:
      'Lesson Three: Verb Advanced. Tell transitive verbs with objects apart from intransitive verbs without objects, and master subject verb agreement with each, everyone and middle phrases.',
  },
  {
    id: 'adjective',
    number: 4,
    phase: 'Part 2 · Describing Words',
    title: 'Adjective',
    subtitle: 'Degrees of Comparison & Order of Adjectives',
    image: './assets/compare-scene.jpg',
    labType: 'adjective',
    intro:
      'Good descriptions do more than name colours — they compare things fairly and arrange multiple describing words in a natural sound order.',
    definition:
      'Degrees of comparison show how things measure up, while adjective order puts describing words in a smooth sequence before a noun.',
    objectives: [
      'Form positive, comparative and superlative adjectives, including irregulars.',
      'Avoid double comparatives like “more faster”.',
      'Place multiple adjectives in natural order before a noun.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Degrees of Comparison',
        visualId: 'adj-qty-num',
        concept:
          'We use the Positive degree for one thing, the Comparative degree (-er or more + than) to compare two things, and the Superlative degree (the + -est or most) for three or more things.',
        howToUse: [
          { name: 'Short Adjectives', desc: 'tall → taller → tallest · big → bigger → biggest · happy → happier → happiest.' },
          { name: 'Long Adjectives (2+ syllables)', desc: 'careful → more careful → most careful · exciting → more exciting → most exciting.' },
          { name: 'Irregulars to Know', desc: 'good → better → best · bad → worse → worst · little → less → least.' },
        ],
        examples: [
          { before: 'This hiking trail is ', clue: 'steep', after: ', but safe. (Positive)' },
          { before: 'Your paper aeroplane flew ', clue: 'farther than', after: ' mine. (Comparative)' },
          { before: 'That was the ', clue: 'most exciting', after: ' science experiment of the term! (Superlative)' },
          { before: 'Today’s traffic is ', clue: 'worse', after: ' than yesterday’s. (Irregular)' },
        ],
        remember: 'Never mix “more” with “-er” or “most” with “-est” — say “taller”, NOT “more taller”!',
      },
      {
        code: '4.2',
        title: 'Order of Adjectives',
        visualId: 'adj-quality',
        concept:
          'When two or more adjectives describe the same noun, English places them in a fixed natural order rather than any random order. Think of moving from your opinion to the physical material.',
        howToUse: [
          { name: '1. Number / Quantity', desc: 'two, three, several (“two…”).' },
          { name: '2. Opinion', desc: 'lovely, neat, cheerful, brave (“two lovely…”).' },
          { name: '3. Size & Age', desc: 'small, tall, ancient, new (“two lovely small…”).' },
          { name: '4. Colour & Material', desc: 'red, golden, wooden, cotton (“two lovely small red wooden boxes”).' },
        ],
        examples: [
          { before: 'Aunt Mei bought a ', clue: 'lovely small blue', after: ' ceramic teapot.' },
          { before: 'We sat around a ', clue: 'huge round wooden', after: ' dining table.' },
          { before: 'Priya wore ', clue: 'two shiny silver', after: ' hairpins for the recital.' },
          { before: 'He packed his snacks in an ', clue: 'old green plastic', after: ' lunchbox.' },
        ],
        remember: 'Follow the smooth chain: Number → Opinion → Size → Colour → Material + Noun.',
      },
    ],
    mistakes: [
      { wrong: 'Mount Everest is the most highest mountain.', right: 'Mount Everest is the highest mountain.', why: 'Short adjectives take -est alone; never combine “most” with “-est”.' },
      { wrong: 'My cough is badder today.', right: 'My cough is worse today.', why: '“Bad” is irregular: bad → worse → worst.' },
      { wrong: 'She carried a leather brown small bag.', right: 'She carried a small brown leather bag.', why: 'Size comes before colour, and colour comes before material.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-adj-1',
        question: 'Complete: "Of the three bridges, the middle one is the ___."',
        options: ['narrow', 'narrower', 'narrowest'],
        answer: 'narrowest',
        hint: 'Comparing three items uses “the” + the superlative.',
        explanation: 'For three or more items, use the superlative “narrowest”.',
      },
      {
        id: 'p3-lc-adj-2',
        question: 'Which phrase puts the adjectives in the natural order?',
        options: ['a wooden lovely round box', 'a lovely round wooden box', 'a round wooden lovely box'],
        answer: 'a lovely round wooden box',
        hint: 'Order: Opinion → Shape → Material.',
        explanation: 'Opinion (“lovely”) comes first, then shape (“round”), then material (“wooden”).',
      },
    ],
    summary: [
      'Compare 2 items with -er / more + than; compare 3+ items with the + -est / most.',
      'Memorise irregular degrees: good/better/best and bad/worse/worst.',
      'Follow natural adjective order: Number → Opinion → Size → Colour → Material.',
    ],
    audioText:
      'Lesson Four: Adjective Advanced. Master positive, comparative and superlative degrees including irregulars like good, better, best and bad, worse, worst, plus the natural order of adjectives.',
  },
  {
    id: 'adverb',
    number: 5,
    phase: 'Part 2 · Describing Words',
    title: 'Adverb',
    subtitle: 'Adverbs of Frequency & Position of Adverbs in Sentences',
    image: './assets/classroom-scene.jpg',
    labType: 'adverb',
    intro:
      'Adverbs describe verbs by telling how, when, where or how often an action happens. In this lesson, learn adverbs of frequency (always, often, sometimes, never) and where to place adverbs in a sentence.',
    definition:
      'Adverbs of frequency tell how often an action happens, and placing adverbs properly keeps sentences clear and natural.',
    objectives: [
      'Use adverbs of frequency (always, usually, often, sometimes, rarely, never) accurately.',
      'Place frequency adverbs before main verbs and after “be” verbs.',
      'Arrange manner, place and time adverbs cleanly at the end of a sentence.',
    ],
    sections: [
      {
        code: '5.1',
        title: 'Adverbs of Frequency (always, often, sometimes, never)',
        visualId: 'adv-manner',
        concept:
          'Adverbs of frequency answer “HOW OFTEN?” something happens. They range from 100% of the time (always) down to 0% of the time (never).',
        howToUse: [
          { name: 'Always & Usually (80–100%)', desc: '“I always brush my teeth.” · “We usually walk to school.”' },
          { name: 'Often & Sometimes (40–70%)', desc: '“Amir often reads comics.” · “Sometimes we bake muffins.”' },
          { name: 'Rarely & Never (0–15%)', desc: '“She rarely misses training.” · “Never” means 0% — avoid double negatives (*never… not).' },
        ],
        examples: [
          { before: 'Our class ', clue: 'always', after: ' greets the librarian politely.' },
          { before: 'Grandpa ', clue: 'often', after: ' waters the orchids before sunrise.' },
          { before: 'We ', clue: 'sometimes', after: ' play chess during rainy recesses.' },
          { before: 'A cheetah ', clue: 'never', after: ' forgets how to sprint swiftly.' },
        ],
        remember: 'Frequency adverbs show how often: always (100%) → usually → often → sometimes → rarely → never (0%).',
      },
      {
        code: '5.2',
        title: 'Position of Adverbs in Sentences',
        visualId: 'adv-time-place',
        concept:
          'Putting an adverb in the wrong place makes a sentence sound clumsy. Frequency adverbs sit before main verbs or after “be” verbs, while end-of-sentence adverbs follow a neat order: Manner → Place → Time.',
        howToUse: [
          { name: 'Before Main Verbs', desc: 'Subject + Frequency + Main Verb (“Siti usually finishes early.”).' },
          { name: 'After “Be” Verbs (am/is/are/was/were)', desc: '“Noah is never late.” (NOT *Noah never is late).' },
          { name: 'End Order (Manner → Place → Time)', desc: '“They sang happily (how) on stage (where) yesterday (when).”' },
        ],
        examples: [
          { before: 'Ben ', clue: 'is always', after: ' ready five minutes before assembly.' },
          { before: 'Maya ', clue: 'quietly placed', after: ' the vase on the table.' },
          { before: 'The choir sang ', clue: 'sweetly in the hall yesterday', after: '.' },
          { before: 'Do you ', clue: 'often', after: ' cycle along the park track?' },
        ],
        remember: 'Before main verb (“often visits”), after am/is/are (“is always”), and Manner → Place → Time at the end!',
      },
    ],
    mistakes: [
      { wrong: 'Noah never is late for football practice.', right: 'Noah is never late for football practice.', why: 'Place frequency adverbs AFTER linking verbs like am, is, are, was, were.' },
      { wrong: 'Always she checks her pencil case.', right: 'She always checks her pencil case.', why: '“Always” goes between the subject and the main verb.' },
      { wrong: 'He didn’t never forget his lunchbox.', right: 'He never forgot his lunchbox.', why: '“Never” is already negative — do not pair it with “didn’t”.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-adv-1',
        question: 'Which sentence places “always” in the right position?',
        options: ['The twins always are cheerful.', 'The twins are always cheerful.', 'Always the twins are cheerful.'],
        answer: 'The twins are always cheerful.',
        hint: 'Look at the verb “are” — it is a “be” verb.',
        explanation: 'Frequency adverbs sit right after am/is/are: “are always cheerful”.',
      },
      {
        id: 'p3-lc-adv-2',
        question: 'Pick the sentence with the smoothest adverb order at the end.',
        options: ['We played yesterday happily outside.', 'We played happily outside yesterday.', 'We played outside yesterday happily.'],
        answer: 'We played happily outside yesterday.',
        hint: 'Follow Manner (how) → Place (where) → Time (when).',
        explanation: '“Happily” (manner) → “outside” (place) → “yesterday” (time) sounds most natural.',
      },
    ],
    summary: [
      'Adverbs of frequency tell how often (always, usually, often, sometimes, rarely, never).',
      'Place frequency adverbs before main verbs (“often reads”) and after be-verbs (“is always”).',
      'At the end of a sentence, follow Manner → Place → Time.',
    ],
    audioText:
      'Lesson Five: Adverb Advanced. Learn adverbs of frequency from always to never, place them before main verbs and after is or are, and arrange manner, place and time adverbs cleanly.',
  },
  {
    id: 'articles',
    number: 6,
    phase: 'Part 3 · Connecting Words',
    title: 'Articles',
    subtitle: 'Articles with Special Words and Expressions & Common Exceptions',
    image: './assets/market-scene.jpg',
    labType: 'articles',
    intro:
      'Choosing “a”, “an” or “the” gets trickier when silent letters, special expressions, rivers or everyday routines appear. Let us master these Class 5 exceptions.',
    definition:
      'Articles depend on the spoken sound of the next word and on whether a noun is unique, part of a fixed expression or used generally.',
    objectives: [
      'Choose “a” or “an” by spoken sound for silent-h words and “yoo/w” words.',
      'Use “the” accurately in special expressions, superlatives and geographic names.',
      'Know common zero-article exceptions (meals, sports, languages, school subjects).',
    ],
    sections: [
      {
        code: '6.1',
        title: 'Articles with Special Words and Expressions',
        visualId: 'articles-a-an',
        concept:
          'Some words look like they start with a vowel letter (u, e, o) yet begin with a consonant sound (“yoo” or “w”), so they take “a”. Other words begin with a silent “h”, so they start with a vowel sound and take “an”. Fixed expressions also take specific articles.',
        howToUse: [
          { name: 'Silent “h” → an', desc: 'an hour · an honest boy · an heir · an honourable act.' },
          { name: '“yoo” / “w” Sound → a', desc: 'a university · a uniform · a European city · a one-dollar coin.' },
          { name: 'Fixed Expressions with “the”', desc: 'in the morning · play the piano · on the left · tell the truth.' },
          { name: 'Rivers, Oceans & Superlatives', desc: 'the Singapore River · the Pacific Ocean · the tallest building.' },
        ],
        examples: [
          { before: 'Our class waited for ', clue: 'an hour', after: ' before the museum opened.' },
          { before: 'Every pupil wore ', clue: 'a neat blue uniform', after: ' on Sports Day.' },
          { before: 'Grandmother practises ', clue: 'the piano', after: ' in the afternoon.' },
          { before: 'The boat glided smoothly along ', clue: 'the Singapore River', after: '.' },
        ],
        remember: 'Always say the word aloud: SOUND (not spelling letter!) decides “a” versus “an”.',
      },
      {
        code: '6.2',
        title: 'Common Article Exceptions',
        visualId: 'articles-the',
        concept:
          'Sometimes NO article (zero article) is correct! Everyday meals, sports, school subjects, languages and general plural or uncountable nouns are normally written without “a”, “an” or “the”.',
        howToUse: [
          { name: 'Meals & Sports', desc: 'eat breakfast / dinner · play badminton / football (no “the”!).' },
          { name: 'Languages & Subjects', desc: 'speak English / Mandarin · study Science / Mathematics.' },
          { name: 'General Plurals & Uncountables', desc: 'Dolphins are clever. · Clean water is precious.' },
          { name: 'Institution Exception', desc: '“go to school” (to study) vs “visit the school” (the building).' },
        ],
        examples: [
          { before: 'We usually eat ', clue: 'breakfast', after: ' together at 6:45 a.m.' },
          { before: 'Ravi plays ', clue: 'badminton', after: ' with his cousins every Sunday.' },
          { before: 'My favourite school subject is ', clue: 'Science', after: '.' },
          { before: 'After recovering, Amir went back to ', clue: 'school', after: ' happily.' },
        ],
        remember: 'Leave out articles before sports, meals, languages and general nouns like “water” or “dogs”.',
      },
    ],
    mistakes: [
      { wrong: 'He is an university student.', right: 'He is a university student.', why: '“University” starts with the consonant sound /juː/ (“yoo”), so use “a”.' },
      { wrong: 'My sister loves playing the tennis.', right: 'My sister loves playing tennis.', why: 'Use “the” with musical instruments (the piano), NOT with sports (tennis).' },
      { wrong: 'The honesty is always the best policy.', right: 'Honesty is always the best policy.', why: 'General abstract nouns take zero article.' },
    ],
    quickChecks: [
      {
        id: 'p3-lc-art-1',
        question: 'Choose the right articles: "She gave ___ honest answer and received ___ one-dollar coin."',
        options: ['a / an', 'an / a', 'an / an'],
        answer: 'an / a',
        hint: '“Honest” has a silent h; “one” starts with a “w” sound.',
        explanation: 'Use “an” before the vowel sound in “honest” and “a” before the “w” sound in “one”.',
      },
      {
        id: 'p3-lc-art-2',
        question: 'Which sentence uses articles accurately?',
        options: ['We had the lunch at noon.', 'He plays the badminton well.', 'She enjoys studying Mathematics.'],
        answer: 'She enjoys studying Mathematics.',
        hint: 'Meals, sports and school subjects normally take zero article.',
        explanation: 'School subjects like Mathematics take no article.',
      },
    ],
    summary: [
      'Sound traps: an hour / an honest boy (silent h) vs a university / a one-dollar coin (“yoo” / “w”).',
      'Use “the” for musical instruments (the piano), named rivers/oceans and superlatives.',
      'Use zero article before everyday meals, sports, languages, subjects and general nouns.',
    ],
    audioText:
      'Lesson Six: Articles Advanced. Beat sound traps like an honest answer and a university, use the for musical instruments and rivers, and recognise common zero article exceptions like breakfast, badminton and Mathematics.',
  },
];
