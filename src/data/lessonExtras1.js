// Lessons 1–6: Comparison tables, 2 Try-It-Yourself Qs per subtopic, and 5 Final Assessment Qs per lesson
export const LESSON_EXTRAS_1 = {
  noun: {
    comparisons: [
      {
        title: 'Countable vs Uncountable Nouns',
        headers: ['Feature', 'Countable', 'Uncountable'],
        rows: [
          ['Can count 1, 2, 3?', 'Yes (three apples)', 'No (milk, sugar)'],
          ['Plural form (-s)?', 'Yes (books, chairs)', 'No (*advices, *luggages)'],
          ['Quantifiers', 'many, a few, several', 'much, a little, some'],
          ['Measuring phrase', 'Not needed', 'a piece of advice, a cup of tea'],
        ],
      },
      {
        title: 'Singular vs Plural Possessive Nouns',
        headers: ['Owner Type', 'Rule', 'Example'],
        rows: [
          ['One owner', 'Add ’s', 'the cat’s bowl · Mina’s bag'],
          ['Many owners (ends in -s)', 'Add ’ only', 'the girls’ team · teachers’ room'],
          ['Irregular plural (no -s)', 'Add ’s', 'children’s toys · men’s coats'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'n-s1-1',
          type: 'Fill in the Blank',
          question: 'There is only ___ juice left inside the glass pitcher.',
          options: ['a few', 'a little', 'many'],
          answer: 'a little',
          hint: 'Can you count juice drops one by one?',
          explanation: '“Juice” is uncountable, so we pair it with “a little”.',
        },
        {
          id: 'n-s1-2',
          type: 'Spot the Correct Sentence',
          question: 'Which sentence uses an uncountable noun properly?',
          options: ['Our new classroom has modern furnitures.', 'Our new classroom has modern furniture.', 'Our new classroom has a modern furniture.'],
          answer: 'Our new classroom has modern furniture.',
          hint: '“Furniture” never takes -s or “a”.',
          explanation: '“Furniture” is always uncountable and singular.',
        },
      ],
      [
        {
          id: 'n-s2-1',
          type: 'Choose the Plural',
          question: 'The carpenter repaired two wooden ___ on the wall.',
          options: ['shelfs', 'shelves', 'shelfes'],
          answer: 'shelves',
          hint: 'Nouns ending in -f often change to -ves.',
          explanation: 'The correct plural of “shelf” is “shelves”.',
        },
        {
          id: 'n-s2-2',
          type: 'Possessive Choice',
          question: 'We decorated the ___ lounge for Teachers’ Day. (many teachers)',
          options: ['teacher’s', 'teachers’', 'teachers’s'],
          answer: 'teachers’',
          hint: '“Teachers” is already plural and ends with -s.',
          explanation: 'Add only an apostrophe after a plural noun ending in -s: “teachers’”.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'na-1', subtopic: '1.1', type: 'MCQ', question: 'Which word is an uncountable noun?', options: ['pencil', 'homework', 'notebook'], answer: 'homework', explanation: '“Homework” is uncountable — never say “homeworks”.' },
      { id: 'na-2', subtopic: '1.1', type: 'Fill in the Blank', question: 'How ___ flour do we need to bake the pancakes?', options: ['many', 'much', 'a few'], answer: 'much', explanation: 'Use “much” with uncountable nouns like flour.' },
      { id: 'na-3', subtopic: '1.2', type: 'Choose the Plural', question: 'Three grey ___ hid behind the mossy rocks.', options: ['wolfs', 'wolves', 'wolfes'], answer: 'wolves', explanation: '“Wolf” changes -f to -ves: “wolves”.' },
      { id: 'na-4', subtopic: '1.2', type: 'Plural Exception', question: 'The farm keeps twelve white ___ in the paddock.', options: ['sheeps', 'sheep', 'sheepes'], answer: 'sheep', explanation: '“Sheep” has the same singular and plural form.' },
      { id: 'na-5', subtopic: '1.2', type: 'Possessive', question: 'The ___ shoes were muddied after football. (irregular plural)', options: ['mens’', 'men’s', 'mans’'], answer: 'men’s', explanation: '“Men” is already plural without -s, so add ’s.' },
    ],
  },

  pronoun: {
    comparisons: [
      {
        title: 'Reflexive vs Interrogative Pronouns',
        headers: ['Type', 'Job in Sentence', 'Examples'],
        rows: [
          ['Reflexive', 'Subject does action to self', 'myself, himself, herself, themselves'],
          ['Who / Whom', 'Asks about a person', 'Who called? · To whom did you give it?'],
          ['Whose vs Who’s', 'Owner vs “Who is”', 'Whose pen is this? · Who’s at the door?'],
        ],
      },
      {
        title: 'Relative Pronouns: Who vs Which vs That',
        headers: ['Word', 'Refers To', 'Example'],
        rows: [
          ['who', 'People only', 'The girl who sang smiled.'],
          ['which', 'Animals & things', 'The bike which I bought is blue.'],
          ['that', 'People or things', 'The dog that barked is friendly.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'p-s1-1',
          type: 'Fill in the Blank',
          question: 'Sara cut ___ while chopping carrots without care.',
          options: ['herself', 'her', 'shes'],
          answer: 'herself',
          hint: 'The doer (Sara) and receiver are the same person.',
          explanation: 'Use the reflexive pronoun “herself” when Sara acts on herself.',
        },
        {
          id: 'p-s1-2',
          type: 'Identify the Correct Word',
          question: '___ jumper was left beside the basketball court?',
          options: ['Who’s', 'Whose', 'Which'],
          answer: 'Whose',
          hint: 'You are asking who owns the jumper.',
          explanation: '“Whose” asks about ownership; “Who’s” means “who is”.',
        },
      ],
      [
        {
          id: 'p-s2-1',
          type: 'Join the Sentences',
          question: 'The painter ___ drew this rainbow won second prize.',
          options: ['which', 'who', 'what'],
          answer: 'who',
          hint: 'Is a painter a person or a thing?',
          explanation: 'Use “who” (or “that”) for people.',
        },
        {
          id: 'p-s2-2',
          type: 'MCQ',
          question: 'That is the backpack ___ holds all my art brushes.',
          options: ['who', 'which', 'whom'],
          answer: 'which',
          hint: 'A backpack is an object.',
          explanation: 'Use “which” (or “that”) to refer to things.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'pa-1', subtopic: '2.1', type: 'Fill in the Blank', question: 'We wrapped all the birthday gifts by ___.', options: ['ourself', 'ourselves', 'us'], answer: 'ourselves', explanation: '“We” is plural, so the reflexive form is “ourselves”.' },
      { id: 'pa-2', subtopic: '2.1', type: 'MCQ', question: '___ of these two sandwiches contains tuna?', options: ['Who', 'Which', 'Whom'], answer: 'Which', explanation: 'Use “which” when choosing from a small group.' },
      { id: 'pa-3', subtopic: '2.1', type: 'Spot the Mistake', question: 'Choose the correct sentence.', options: ['Tom made the kite by hisself.', 'Tom made the kite by himself.', 'Tom made the kite by himselves.'], answer: 'Tom made the kite by himself.', explanation: 'Always use “himself” — “hisself” is incorrect.' },
      { id: 'pa-4', subtopic: '2.2', type: 'Relative Pronoun', question: 'The doctor ___ treated my sprained ankle was very kind.', options: ['which', 'who', 'what'], answer: 'who', explanation: '“Doctor” is a person, so use “who”.' },
      { id: 'pa-5', subtopic: '2.2', type: 'Relative Pronoun', question: 'I lost the silver coin ___ Grandpa gave me.', options: ['who', 'which', 'whose'], answer: 'which', explanation: '“Coin” is an object, so use “which” (or “that”).' },
    ],
  },

  verb: {
    comparisons: [
      {
        title: 'Transitive vs Intransitive Verbs',
        headers: ['Feature', 'Transitive', 'Intransitive'],
        rows: [
          ['Needs an object?', 'Yes (direct object)', 'No (complete alone)'],
          ['Quick test', 'Ask “Verb + WHAT/WHOM?”', 'Nothing answers WHAT?'],
          ['Example', 'Maya kicked the ball.', 'The birds sang loudly.'],
        ],
      },
      {
        title: 'Subject-Verb Agreement Quick Guide',
        headers: ['Subject Type', 'Verb Rule', 'Example'],
        rows: [
          ['Singular (he, girl, cat)', 'Add -s / use is, has, was', 'The dog chases cats.'],
          ['Plural (they, girls, cats)', 'No -s / use are, have, were', 'The dogs chase cats.'],
          ['each / every / everyone', 'ALWAYS singular verb', 'Everyone has a pen.'],
          ['Phrase in between', 'Match the FIRST true subject', 'The jar of beads IS full.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'v-s1-1',
          type: 'Identify the Verb Type',
          question: 'In "Omar painted a bright sunset.", the verb “painted” is:',
          options: ['Transitive', 'Intransitive'],
          answer: 'Transitive',
          hint: 'Ask “painted WHAT?” — is there a noun object?',
          explanation: '“A bright sunset” receives the action, so “painted” is transitive.',
        },
        {
          id: 'v-s1-2',
          type: 'Spot the Intransitive Verb',
          question: 'Which sentence has an INTRANSITIVE verb?',
          options: ['Tina peeled the orange.', 'The tired runner rested.', 'Ben folded his towel.'],
          answer: 'The tired runner rested.',
          hint: 'Look for the verb with no object after it.',
          explanation: '“Rested” makes full sense alone with no object.',
        },
      ],
      [
        {
          id: 'v-s2-1',
          type: 'Fill in the Blank',
          question: 'Every child in the choir ___ a white shirt.',
          options: ['wear', 'wears', 'wearing'],
          answer: 'wears',
          hint: '“Every” always counts one person at a time.',
          explanation: '“Every child” is singular, so the verb takes -s: “wears”.',
        },
        {
          id: 'v-s2-2',
          type: 'Choose the Correct Verb',
          question: 'The tray of warm muffins ___ on the dining table.',
          options: ['is', 'are', 'were'],
          answer: 'is',
          hint: 'Ignore “of warm muffins” — match “tray”.',
          explanation: 'The true subject “tray” is singular, so use “is”.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'va-1', subtopic: '3.1', type: 'MCQ', question: 'In "The kitten chased the yarn.", what is the direct object?', options: ['The kitten', 'chased', 'the yarn'], answer: 'the yarn', explanation: 'Chased WHAT? → “the yarn” receives the action.' },
      { id: 'va-2', subtopic: '3.1', type: 'Identify', question: 'In "The sun rose brightly.", “rose” is ___.', options: ['transitive', 'intransitive'], answer: 'intransitive', explanation: 'No noun receives the action; “brightly” only tells how.' },
      { id: 'va-3', subtopic: '3.2', type: 'Fill in the Blank', question: 'Nobody in my group ___ the answer to puzzle ten.', options: ['know', 'knows', 'knowing'], answer: 'knows', explanation: '“Nobody” is singular and takes “knows”.' },
      { id: 'va-4', subtopic: '3.2', type: 'Agreement', question: 'The packet of raisins ___ beside the milk carton.', options: ['are', 'is', 'were'], answer: 'is', explanation: 'True subject is “packet” (singular), not “raisins”.' },
      { id: 'va-5', subtopic: '3.2', type: 'Spot the Correct Sentence', question: 'Which sentence is completely correct?', options: ['Both boys plays chess.', 'Both boys play chess.', 'Both boy play chess.'], answer: 'Both boys play chess.', explanation: 'Plural subject “Both boys” agrees with base verb “play”.' },
    ],
  },

  adjective: {
    comparisons: [
      {
        title: 'Degrees of Comparison',
        headers: ['Degree', 'Used For', 'Short / Long / Irregular'],
        rows: [
          ['Positive', '1 item (no compare)', 'fast · colourful · good'],
          ['Comparative', '2 items (+ than)', 'faster · more colourful · better'],
          ['Superlative', '3+ items (with the)', 'fastest · most colourful · best'],
        ],
      },
      {
        title: 'Natural Order of Adjectives',
        headers: ['Order', 'Category', 'Examples'],
        rows: [
          ['1st', 'Number / Opinion', 'two · lovely · neat'],
          ['2nd', 'Size / Shape', 'small · round · tall'],
          ['3rd', 'Colour', 'blue · golden · red'],
          ['4th', 'Material (+ Noun)', 'wooden · silk · plastic'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'aj-s1-1',
          type: 'Fill in the Blank',
          question: 'My paper boat floated ___ than Sam’s across the puddle.',
          options: ['smooth', 'smoother', 'smoothest'],
          answer: 'smoother',
          hint: 'Two boats are being compared with “than”.',
          explanation: 'Use the comparative “smoother” when comparing two items.',
        },
        {
          id: 'aj-s1-2',
          type: 'Irregular Comparison',
          question: 'This is the ___ book I have read all holiday!',
          options: ['goodest', 'better', 'best'],
          answer: 'best',
          hint: 'Recall: good → better → ___.',
          explanation: '“Best” is the superlative form of “good”.',
        },
      ],
      [
        {
          id: 'aj-s2-1',
          type: 'Choose the Right Order',
          question: 'Dad bought a ___ clock for the kitchen.',
          options: ['round plastic white', 'white plastic round', 'small round white'],
          answer: 'small round white',
          hint: 'Order: Size → Shape → Colour.',
          explanation: 'Size (“small”) → Shape (“round”) → Colour (“white”).',
        },
        {
          id: 'aj-s2-2',
          type: 'MCQ',
          question: 'Which phrase sounds most natural?',
          options: ['a wooden tiny lovely chest', 'a lovely tiny wooden chest', 'a tiny wooden lovely chest'],
          answer: 'a lovely tiny wooden chest',
          hint: 'Opinion comes FIRST, material comes LAST.',
          explanation: 'Opinion (“lovely”) → Size (“tiny”) → Material (“wooden”).',
        },
      ],
    ],
    finalAssessment: [
      { id: 'aja-1', subtopic: '4.1', type: 'Fill in the Blank', question: 'Of all the puzzles, Level 5 is the ___.', options: ['tricky', 'trickier', 'trickiest'], answer: 'trickiest', explanation: 'Comparing all levels uses superlative “the trickiest”.' },
      { id: 'aja-2', subtopic: '4.1', type: 'MCQ', question: 'The blue lantern is ___ than the yellow one.', options: ['more bright', 'brighter', 'brightest'], answer: 'brighter', explanation: 'Never pair “more” with short adjectives; use “brighter”.' },
      { id: 'aja-3', subtopic: '4.1', type: 'Irregular', question: 'His cold felt ___ on Monday than on Sunday.', options: ['badder', 'worse', 'worst'], answer: 'worse', explanation: 'Bad → worse (comparative for 2 days).' },
      { id: 'aja-4', subtopic: '4.2', type: 'Order', question: 'Pick the best phrase: "She wore a ___ shawl."', options: ['red silk pretty', 'pretty red silk', 'silk pretty red'], answer: 'pretty red silk', explanation: 'Opinion (“pretty”) → Colour (“red”) → Material (“silk”).' },
      { id: 'aja-5', subtopic: '4.2', type: 'Order', question: 'Pick the best phrase: "Two ___ puppies ran past."', options: ['playful tiny brown', 'brown playful tiny', 'tiny brown playful'], answer: 'playful tiny brown', explanation: 'Opinion (“playful”) → Size (“tiny”) → Colour (“brown”).' },
    ],
  },

  adverb: {
    comparisons: [
      {
        title: 'Adverbs of Frequency Scale',
        headers: ['Adverb', 'How Often?', 'Example'],
        rows: [
          ['always', '100% (every time)', 'I always tie my shoelaces.'],
          ['often / usually', '70–85% (most times)', 'She often draws at dusk.'],
          ['sometimes', '40–50% (now & then)', 'We sometimes play UNO.'],
          ['never', '0% (not once)', 'He is never rude.'],
        ],
      },
      {
        title: 'Where to Place Adverbs',
        headers: ['Rule', 'Spot', 'Correct Example'],
        rows: [
          ['With main verb', 'BEFORE main verb', 'Ben often visits us.'],
          ['With be-verb (is/are)', 'AFTER be-verb', 'Maya is always punctual.'],
          ['End of sentence', 'Manner → Place → Time', 'sang sweetly here today'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'av-s1-1',
          type: 'Fill in the Blank',
          question: 'My aunt eats oats every single morning. She ___ skips breakfast.',
          options: ['always', 'often', 'never'],
          answer: 'never',
          hint: 'If she eats oats every morning, how often does she skip?',
          explanation: '“Never” means 0% of the time.',
        },
        {
          id: 'av-s1-2',
          type: 'MCQ',
          question: 'Which adverb means “more than sometimes, less than always”?',
          options: ['never', 'often', 'rarely'],
          answer: 'often',
          hint: 'Think around 70–80% of the time.',
          explanation: '“Often” describes an action happening many times.',
        },
      ],
      [
        {
          id: 'av-s2-1',
          type: 'Choose the Correct Position',
          question: 'Pick the sentence with “always” in the right place.',
          options: ['Siti always is polite.', 'Siti is always polite.', 'Siti is polite always.'],
          answer: 'Siti is always polite.',
          hint: 'With “is”, put frequency adverbs right after it.',
          explanation: 'Frequency adverbs follow be-verbs: “is always polite”.',
        },
        {
          id: 'av-s2-2',
          type: 'Word Order',
          question: 'Which ending follows Manner → Place → Time?',
          options: ['played yesterday happily outdoors', 'played happily outdoors yesterday', 'played outdoors yesterday happily'],
          answer: 'played happily outdoors yesterday',
          hint: 'How → Where → When.',
          explanation: '“Happily” (how) → “outdoors” (where) → “yesterday” (when).',
        },
      ],
    ],
    finalAssessment: [
      { id: 'ava-1', subtopic: '5.1', type: 'MCQ', question: 'We go swimming once or twice a month. We ___ go swimming.', options: ['always', 'sometimes', 'never'], answer: 'sometimes', explanation: '“Sometimes” fits actions done now and then.' },
      { id: 'ava-2', subtopic: '5.1', type: 'Spot the Mistake', question: 'Which sentence avoids a double negative?', options: ['He doesn’t never lie.', 'He never lies.', 'He never doesn’t lie.'], answer: 'He never lies.', explanation: '“Never” already means not once — do not add “doesn’t”.' },
      { id: 'ava-3', subtopic: '5.2', type: 'Position', question: 'Pick the best sentence.', options: ['Omar helps often his dad.', 'Omar often helps his dad.', 'Often Omar helps is dad.'], answer: 'Omar often helps his dad.', explanation: 'Frequency adverbs sit right before the main verb “helps”.' },
      { id: 'ava-4', subtopic: '5.2', type: 'Position', question: 'Pick the best sentence with “are”.', options: ['They always are early.', 'They are always early.', 'Always they are early.'], answer: 'They are always early.', explanation: 'Place “always” after the be-verb “are”.' },
      { id: 'ava-5', subtopic: '5.2', type: 'End Order', question: 'Choose the most natural sentence.', options: ['The baby slept peacefully in the cot last night.', 'The baby slept last night peacefully in the cot.', 'The baby slept in the cot last night peacefully.'], answer: 'The baby slept peacefully in the cot last night.', explanation: 'Manner (peacefully) → Place (in the cot) → Time (last night).' },
    ],
  },

  articles: {
    comparisons: [
      {
        title: 'Sound Traps: A vs An',
        headers: ['Word', 'First Sound', 'Article'],
        rows: [
          ['hour, honest boy', 'Vowel sound (silent h)', 'an hour · an honest boy'],
          ['university, uniform', 'Consonant sound (“yoo”)', 'a university · a uniform'],
          ['one-dollar coin', 'Consonant sound (“w”)', 'a one-dollar coin'],
        ],
      },
      {
        title: '“The” vs Zero Article (∅)',
        headers: ['Category', 'Use “the”', 'No Article (∅)'],
        rows: [
          ['Music vs Sports', 'play the piano', 'play badminton'],
          ['Meals / Subjects', 'the breakfast I cooked', 'eat breakfast · study Maths'],
          ['Nature / General', 'the Singapore River', 'Water is important.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'ar-s1-1',
          type: 'Fill in the Blank',
          question: 'It is ___ honour to welcome our guest speaker today.',
          options: ['a', 'an', 'the'],
          answer: 'an',
          hint: 'The “h” in “honour” is silent.',
          explanation: '“Honour” starts with a vowel sound, so use “an”.',
        },
        {
          id: 'ar-s1-2',
          type: 'MCQ',
          question: 'Dad bought ___ one-way bus ticket to Jurong.',
          options: ['an', 'a', 'the'],
          answer: 'a',
          hint: 'Say “one” aloud — it begins with the “w” sound.',
          explanation: 'Use “a” before words starting with the consonant /w/ sound.',
        },
      ],
      [
        {
          id: 'ar-s2-1',
          type: 'Identify the Exception',
          question: 'Which sentence uses zero article correctly?',
          options: ['We play the football after school.', 'We eat the dinner at seven.', 'My favourite language is English.'],
          answer: 'My favourite language is English.',
          hint: 'Languages, sports and daily meals normally take no article.',
          explanation: 'Languages like English take zero article.',
        },
        {
          id: 'ar-s2-2',
          type: 'Fill in the Blank',
          question: 'Riya learns to play ___ guitar on Saturdays.',
          options: ['a', 'the', '∅ (no article)'],
          answer: 'the',
          hint: 'Musical instruments take “the”.',
          explanation: 'Fixed expression: “play the guitar”.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'ara-1', subtopic: '6.1', type: 'Fill in the Blank', question: 'We visited ___ European museum during the holiday.', options: ['an', 'a', 'the'], answer: 'a', explanation: '“European” starts with the consonant “yoo” sound (/j/), so use “a”.' },
      { id: 'ara-2', subtopic: '6.1', type: 'Fill in the Blank', question: 'The nurse took ___ x-ray of Ben’s ankle.', options: ['a', 'an', '∅ (no article)'], answer: 'an', explanation: '“X-ray” starts with the vowel sound “ex” (/e/), so use “an”.' },
      { id: 'ara-3', subtopic: '6.1', type: 'Expression', question: 'Please always tell ___ truth.', options: ['a', 'the', '∅ (no article)'], answer: 'the', explanation: 'Fixed expression: “tell the truth”.' },
      { id: 'ara-4', subtopic: '6.2', type: 'Exception', question: 'Pick the correct sentence.', options: ['I study the Science on Tuesdays.', 'I study Science on Tuesdays.', 'I study a Science on Tuesdays.'], answer: 'I study Science on Tuesdays.', explanation: 'School subjects take zero article.' },
      { id: 'ara-5', subtopic: '6.2', type: 'Exception', question: 'Pick the correct sentence.', options: ['The children love drinking the milk.', 'Children love drinking milk.', 'The children love the drinking milk.'], answer: 'Children love drinking milk.', explanation: 'General plural and uncountable nouns take zero article.' },
    ],
  },
};
