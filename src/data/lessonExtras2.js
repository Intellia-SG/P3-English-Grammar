// Lessons 7–12: Comparison tables, 2 Try-It-Yourself Qs per subtopic, and 5 Final Assessment Qs per lesson
export const LESSON_EXTRAS_2 = {
  preposition: {
    comparisons: [
      {
        title: 'Prepositional Phrase Structure',
        headers: ['Part', 'Job', 'Example'],
        rows: [
          ['Preposition', 'Starts the phrase', 'under · inside · with'],
          ['Object (Noun)', 'Ends the phrase (never a verb!)', 'the soft sofa · a red cap'],
          ['Full Phrase', 'Tells where / when / which', 'under the soft sofa'],
        ],
      },
      {
        title: 'Confusing Preposition Pairs',
        headers: ['Pair', 'First Word', 'Second Word'],
        rows: [
          ['between / among', '2 items only', '3 or more items'],
          ['since / for', 'Start point (since 2021)', 'Duration (for 3 years)'],
          ['beside / besides', 'Next to (beside me)', 'In addition to (Besides art…)'],
          ['through / across', 'Inside 3D (through tunnel)', 'Over surface (across road)'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'pr-s1-1',
          type: 'Identify the Phrase',
          question: 'Pick the prepositional phrase in: "The cat on the roof meowed loudly."',
          options: ['The cat on', 'on the roof', 'meowed loudly'],
          answer: 'on the roof',
          hint: 'Start at the preposition “on” and stop at the noun “roof”.',
          explanation: '“On the roof” describes which cat — it is the prepositional phrase.',
        },
        {
          id: 'pr-s1-2',
          type: 'MCQ',
          question: 'Which phrase correctly shows WHEN?',
          options: ['before the morning bell', 'very loudly', 'a shiny blue kite'],
          answer: 'before the morning bell',
          hint: 'Look for a time preposition + noun.',
          explanation: '“Before” starts a time prepositional phrase.',
        },
      ],
      [
        {
          id: 'pr-s2-1',
          type: 'Fill in the Blank',
          question: 'We waited in the queue ___ forty minutes.',
          options: ['since', 'for', 'between'],
          answer: 'for',
          hint: 'Forty minutes tells HOW LONG.',
          explanation: 'Use “for” with durations of time.',
        },
        {
          id: 'pr-s2-2',
          type: 'Confusing Pair',
          question: 'The puppy squeezed ___ the tall bushes to chase the butterfly.',
          options: ['across', 'through', 'beside'],
          answer: 'through',
          hint: 'The bushes surround the puppy on all sides.',
          explanation: 'Use “through” when moving inside a 3D space.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'pra-1', subtopic: '7.1', type: 'Identify', question: 'Find the prepositional phrase: "Put your shoes inside the wooden rack."', options: ['Put your shoes', 'inside the wooden rack', 'wooden rack'], answer: 'inside the wooden rack', explanation: 'Starts with “inside” and ends with the noun “rack”.' },
      { id: 'pra-2', subtopic: '7.2', type: 'Pair', question: 'Share the orange wedges ___ the two twins.', options: ['between', 'among', 'besides'], answer: 'between', explanation: 'Use “between” for two people.' },
      { id: 'pra-3', subtopic: '7.2', type: 'Pair', question: 'Miss Lim has coached netball ___ 2017.', options: ['for', 'since', 'across'], answer: 'since', explanation: 'Use “since” with an exact starting year.' },
      { id: 'pra-4', subtopic: '7.2', type: 'Pair', question: '___ chess, Amir also plays table tennis.', options: ['Beside', 'Besides', 'Among'], answer: 'Besides', explanation: '“Besides” means “in addition to”.' },
      { id: 'pra-5', subtopic: '7.2', type: 'Direction', question: 'Pedestrians should walk ___ the zebra crossing carefully.', options: ['through', 'across', 'since'], answer: 'across', explanation: 'Use “across” when moving from one side of a road to the other.' },
    ],
  },

  conjunction: {
    comparisons: [
      {
        title: 'Time & Condition Connectors',
        headers: ['Connector', 'Meaning', 'Example'],
        rows: [
          ['while', 'Two actions at same time', 'Dad cooked while Mum read.'],
          ['until', 'Up to a time limit', 'Wait until the rain stops.'],
          ['unless', 'Means “if… not”', 'Hurry unless you want to be late.'],
        ],
      },
      {
        title: 'Paired Connectors & Contrast',
        headers: ['Connector', 'Rule', 'Correct Example'],
        rows: [
          ['either … or', 'Pick 1 of 2 choices', 'Pick either tea or milk.'],
          ['neither … nor', 'Say NO to both', 'Neither Sam nor Ben lied.'],
          ['although', 'Contrast (NO “but”!)', 'Although it rained, we played.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'cj-s1-1',
          type: 'Fill in the Blank',
          question: 'Stay on the pavement ___ the green man lights up.',
          options: ['while', 'until', 'unless'],
          answer: 'until',
          hint: 'Which word means “up to the moment when”?',
          explanation: '“Until” shows the time limit for waiting.',
        },
        {
          id: 'cj-s1-2',
          type: 'Condition',
          question: 'You will not finish on time ___ you start now.',
          options: ['unless', 'and', 'so'],
          answer: 'unless',
          hint: 'Look for the word meaning “if you do not”.',
          explanation: '“Unless” already includes “if not”.',
        },
      ],
      [
        {
          id: 'cj-s2-1',
          type: 'Paired Connector',
          question: '___ Maya nor her sister likes bitter gourd.',
          options: ['Either', 'Neither', 'Although'],
          answer: 'Neither',
          hint: 'Check the partner word “nor”.',
          explanation: '“Neither” always pairs with “nor”.',
        },
        {
          id: 'cj-s2-2',
          type: 'Spot the Correct Sentence',
          question: 'Which sentence has NO double connector?',
          options: ['Although he was tired, but he smiled.', 'Although he was tired, he smiled.', 'Because he was tired, so he slept.'],
          answer: 'Although he was tired, he smiled.',
          hint: 'Use only ONE connector for one pair of ideas.',
          explanation: 'Never pair “although” with “but” in the same sentence.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'cja-1', subtopic: '8.1', type: 'Fill in the Blank', question: 'Siti hummed softly ___ she painted the flower pot.', options: ['while', 'until', 'nor'], answer: 'while', explanation: '“While” links two ongoing actions happening together.' },
      { id: 'cja-2', subtopic: '8.1', type: 'Condition', question: 'Plants will droop ___ we water them regularly.', options: ['unless', 'either', 'so'], answer: 'unless', explanation: '“Unless” means “if we do not”.' },
      { id: 'cja-3', subtopic: '8.2', type: 'Pair', question: 'You may bring ___ a cap or a sunhat for the walk.', options: ['neither', 'either', 'although'], answer: 'either', explanation: '“Either” always pairs with “or”.' },
      { id: 'cja-4', subtopic: '8.2', type: 'Pair', question: 'Neither the coach ___ the captain blamed anyone.', options: ['or', 'nor', 'but'], answer: 'nor', explanation: '“Neither” pairs with “nor”.' },
      { id: 'cja-5', subtopic: '8.2', type: 'Contrast', question: 'Choose the right joining: "___ the queue was long, everyone stayed patient."', options: ['Although', 'Unless', 'Nor'], answer: 'Although', explanation: 'Use “Although” to link contrasting ideas without “but”.' },
    ],
  },

  tenses: {
    comparisons: [
      {
        title: 'Present vs Past Continuous',
        headers: ['Tense', 'Pattern', 'Signal Words'],
        rows: [
          ['Present Continuous', 'am / is / are + V-ing', 'now, Look!, Listen!'],
          ['Past Continuous', 'was / were + V-ing', 'while, at 7 p.m. yesterday'],
        ],
      },
      {
        title: 'Present Perfect vs Past Perfect (Basic)',
        headers: ['Tense', 'Pattern', 'When to Use'],
        rows: [
          ['Present Perfect', 'has / have + V3', 'Finished with link to NOW (already, just, yet)'],
          ['Past Perfect', 'had + V3', 'The FIRST of two past actions'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'tn-s1-1',
          type: 'Fill in the Blank',
          question: 'Listen! The neighbours ___ a cheerful birthday song now.',
          options: ['sing', 'are singing', 'sang'],
          answer: 'are singing',
          hint: '“Listen!” and “now” show an action happening right now.',
          explanation: 'Use Present Continuous (“are singing”) for ongoing present actions.',
        },
        {
          id: 'tn-s1-2',
          type: 'Interrupted Action',
          question: 'While we ___ lunch, the fire drill alarm rang.',
          options: ['ate', 'were eating', 'are eating'],
          answer: 'were eating',
          hint: '“While” marks the longer action in progress in the past.',
          explanation: 'Use Past Continuous (“were eating”) for the interrupted background action.',
        },
      ],
      [
        {
          id: 'tn-s2-1',
          type: 'Present Perfect',
          question: 'Have you ___ your library books yet?',
          options: ['returned', 'return', 'returning'],
          answer: 'returned',
          hint: 'Present Perfect = have + past participle (V3).',
          explanation: 'Use “have returned” with “yet”.',
        },
        {
          id: 'tn-s2-2',
          type: 'Past Perfect',
          question: 'When Priya arrived at the pier, the ferry ___ already sailed away.',
          options: ['has', 'had', 'is'],
          answer: 'had',
          hint: 'The ferry sailed FIRST before Priya arrived.',
          explanation: 'Use Past Perfect (“had sailed”) for the earlier past event.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'tna-1', subtopic: '9.1', type: 'Fill in the Blank', question: 'Look! A kingfisher ___ over the pond right now.', options: ['flies', 'is flying', 'flew'], answer: 'is flying', explanation: '“Look!” and “right now” signal Present Continuous.' },
      { id: 'tna-2', subtopic: '9.1', type: 'Past Continuous', question: 'At 6 p.m. yesterday, Dev ___ his bicycle.', options: ['washed', 'was washing', 'washes'], answer: 'was washing', explanation: 'An exact past time (“At 6 p.m. yesterday”) uses Past Continuous.' },
      { id: 'tna-3', subtopic: '9.2', type: 'Present Perfect', question: 'Mei has already ___ a thank-you card.', options: ['wrote', 'written', 'writing'], answer: 'written', explanation: 'After “has”, use V3: “written”.' },
      { id: 'tna-4', subtopic: '9.2', type: 'Present Perfect', question: 'We have just ___ the classroom floor.', options: ['swept', 'sweep', 'sweeping'], answer: 'swept', explanation: 'The past participle (V3) of “sweep” is “swept”.' },
      { id: 'tna-5', subtopic: '9.2', type: 'Past Perfect', question: 'Before the bell rang, Amir ___ finished his sketch.', options: ['has', 'had', 'was'], answer: 'had', explanation: '“Had finished” shows which past action happened first.' },
    ],
  },

  sentences: {
    comparisons: [
      {
        title: 'Simple vs Compound vs Complex',
        headers: ['Type', 'Structure', 'Example'],
        rows: [
          ['Simple', '1 main clause', 'The stars twinkled brightly.'],
          ['Compound', 'Clause + , + FANBOYS + Clause', 'It got late, so we left.'],
          ['Complex', 'Main + subordinator clause', 'We left when it got late.'],
        ],
      },
      {
        title: 'Word Order for Rearrangement',
        headers: ['Sentence Kind', 'Start With', 'Example'],
        rows: [
          ['Statement', 'Subject → Verb → Object', 'Priya reads comics daily.'],
          ['Question', 'Helper Verb → Subject → Verb', 'Have you finished lunch?'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'sn-s1-1',
          type: 'Identify Type',
          question: 'What kind of sentence is: "The rain stopped, and the sun shone."?',
          options: ['Simple', 'Compound', 'Complex'],
          answer: 'Compound',
          hint: 'Count the two equal full clauses joined by “, and”.',
          explanation: 'Two independent clauses joined with “, and” make a compound sentence.',
        },
        {
          id: 'sn-s1-2',
          type: 'MCQ',
          question: 'Which one is a COMPLEX sentence?',
          options: ['Ben smiled.', 'Ben smiled, so I waved.', 'Because Ben smiled, I waved.'],
          answer: 'Because Ben smiled, I waved.',
          hint: 'Look for a dependent clause starting with “Because”.',
          explanation: 'Main clause + dependent clause forms a complex sentence.',
        },
      ],
      [
        {
          id: 'sn-s2-1',
          type: 'Rearrange',
          question: 'Pick the correct order: "park / walked / the / to / we"',
          options: ['We walked to the park.', 'To the park walked we.', 'Walked we the park to.'],
          answer: 'We walked to the park.',
          hint: 'Subject → Verb → Place.',
          explanation: 'Standard statement order: Subject + Verb + prepositional phrase.',
        },
        {
          id: 'sn-s2-2',
          type: 'Rearrange Question',
          question: 'Pick the correct question order: "keys / your / found / have / you / ?"',
          options: ['You have found your keys?', 'Have you found your keys?', 'Found have you your keys?'],
          answer: 'Have you found your keys?',
          hint: 'Questions put the helping verb first.',
          explanation: 'Helping verb (“Have”) precedes the subject (“you”).',
        },
      ],
    ],
    finalAssessment: [
      { id: 'sna-1', subtopic: '10.1', type: 'Identify', question: 'What type is: "The tall oak tree swayed."?', options: ['Simple', 'Compound', 'Complex'], answer: 'Simple', explanation: 'It contains just one independent clause.' },
      { id: 'sna-2', subtopic: '10.1', type: 'Identify', question: 'What type is: "Noah studied hard, yet he felt nervous."?', options: ['Simple', 'Compound', 'Complex'], answer: 'Compound', explanation: 'Two equal clauses joined by “, yet” form a compound sentence.' },
      { id: 'sna-3', subtopic: '10.1', type: 'Fix Run-on', question: 'Fix: "The bell rang, everyone lined up."', options: ['The bell rang everyone lined up.', 'The bell rang, so everyone lined up.', 'Because the bell rang.'], answer: 'The bell rang, so everyone lined up.', explanation: 'Add a connector after the comma to build a proper compound sentence.' },
      { id: 'sna-4', subtopic: '10.2', type: 'Rearrange', question: 'Arrange: "early / morning / wakes / Mei / every"', options: ['Mei wakes early every morning.', 'Every morning Mei early wakes.', 'Wakes Mei morning every early.'], answer: 'Mei wakes early every morning.', explanation: 'Follow Subject → Verb → Manner → Time.' },
      { id: 'sna-5', subtopic: '10.2', type: 'Rearrange', question: 'Arrange: "did / where / put / bag / my / you / ?"', options: ['Where you did put my bag?', 'Where did you put my bag?', 'Did where you put my bag?'], answer: 'Where did you put my bag?', explanation: 'WH-word → Helping verb (“did”) → Subject (“you”) → Verb.' },
    ],
  },

  'subject-predicate': {
    comparisons: [
      {
        title: 'Simple vs Complete Subject',
        headers: ['Sentence', 'Complete Subject', 'Simple Subject'],
        rows: [
          ['The small white rabbit hopped.', 'The small white rabbit', 'rabbit'],
          ['A basket of figs fell.', 'A basket of figs', 'basket'],
          ['There are two lanterns.', 'two lanterns', 'lanterns'],
        ],
      },
      {
        title: 'Simple vs Complete Predicate',
        headers: ['Sentence', 'Complete Predicate', 'Simple Predicate'],
        rows: [
          ['Birds sang sweetly.', 'sang sweetly', 'sang'],
          ['Omar will join the race.', 'will join the race', 'will join'],
          ['Mei has painted a mural.', 'has painted a mural', 'has painted'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'sp-s1-1',
          type: 'Identify',
          question: 'Find the SIMPLE subject: "The bright yellow sunflower faced the sun."',
          options: ['The bright yellow sunflower', 'sunflower', 'sun'],
          answer: 'sunflower',
          hint: 'Drop all describing words.',
          explanation: '“Sunflower” is the core noun (simple subject).',
        },
        {
          id: 'sp-s1-2',
          type: 'MCQ',
          question: 'Find the COMPLETE subject: "My younger cousin from Penang arrives today."',
          options: ['cousin', 'My younger cousin from Penang', 'arrives today'],
          answer: 'My younger cousin from Penang',
          hint: 'Include every word before the verb “arrives”.',
          explanation: 'All words telling who arrives form the complete subject.',
        },
      ],
      [
        {
          id: 'sp-s2-1',
          type: 'Identify',
          question: 'Find the SIMPLE predicate: "The scouts have pitched three tents."',
          options: ['pitched', 'have pitched', 'have pitched three tents'],
          answer: 'have pitched',
          hint: 'Keep the helping verb and main verb together.',
          explanation: '“Have pitched” is the complete verb team (simple predicate).',
        },
        {
          id: 'sp-s2-2',
          type: 'MCQ',
          question: 'Find the COMPLETE predicate: "The playful otter splashed into the water."',
          options: ['The playful otter', 'splashed', 'splashed into the water'],
          answer: 'splashed into the water',
          hint: 'Include the verb plus everything after it.',
          explanation: '“Splashed into the water” tells everything the otter did.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'spa-1', subtopic: '11.1', type: 'Simple Subject', question: 'Simple subject in: "A box of shiny buttons spilled."', options: ['box', 'buttons', 'A box of shiny buttons'], answer: 'box', explanation: 'Drop “of shiny buttons” — the core noun is “box”.' },
      { id: 'spa-2', subtopic: '11.1', type: 'Complete Subject', question: 'Complete subject in: "The sleepy ginger cat curled up."', options: ['cat', 'The sleepy ginger cat', 'curled up'], answer: 'The sleepy ginger cat', explanation: 'Includes the noun “cat” plus all words describing it.' },
      { id: 'spa-3', subtopic: '11.1', type: 'Inverted Subject', question: 'Simple subject in: "There are six apples in the bowl."', options: ['There', 'apples', 'bowl'], answer: 'apples', explanation: 'Skip “There”; the core noun is “apples”.' },
      { id: 'spa-4', subtopic: '11.2', type: 'Simple Predicate', question: 'Simple predicate in: "Our bus will leave at eight."', options: ['will leave', 'leave', 'will leave at eight'], answer: 'will leave', explanation: 'Keep helping verb “will” with main verb “leave”.' },
      { id: 'spa-5', subtopic: '11.2', type: 'Complete Predicate', question: 'Complete predicate in: "Ravi read his comic silently."', options: ['Ravi', 'read', 'read his comic silently'], answer: 'read his comic silently', explanation: 'Everything from the verb “read” to the end is the complete predicate.' },
    ],
  },

  punctuation: {
    comparisons: [
      {
        title: 'Apostrophe: Contraction vs Possession',
        headers: ['Use', 'Meaning', 'Example'],
        rows: [
          ['Contraction', 'Missing letter(s)', 'it’s (= it is) · don’t (= do not)'],
          ['Singular owner', 'Belongs to 1', 'Siti’s book · the dog’s toy'],
          ['Plural owner', 'Belongs to many', 'boys’ bags · children’s games'],
        ],
      },
      {
        title: 'Dialogue & Paragraph Check',
        headers: ['Step', 'What to Check', 'Quick Fix'],
        rows: [
          ['1. Speaker', 'New person talking?', 'Start a new line'],
          ['2. Speech marks', 'Punctuation placement', '“Ready?” asked Ben. (inside “ ”)'],
          ['3. Capitals & Commas', 'Names, days, openers', 'On Monday, Maya left.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'pu-s1-1',
          type: 'Choose the Correct Form',
          question: '___ almost time to feed the hamster inside ___ cage.',
          options: ['Its / it’s', 'It’s / its', 'Its’ / its'],
          answer: 'It’s / its',
          hint: 'Test “it is” in the first blank and possession in the second.',
          explanation: '“It’s” means “it is”; “its” shows belonging without an apostrophe.',
        },
        {
          id: 'pu-s1-2',
          type: 'Direct Speech',
          question: 'Pick the accurately punctuated speech line.',
          options: ['Dad said “Close the door”.', 'Dad said, “Close the door.”', 'Dad said, “close the door.”'],
          answer: 'Dad said, “Close the door.”',
          hint: 'Comma before quotes, capital C, full stop inside “ ”.',
          explanation: 'Keep end punctuation inside the closing quotation marks.',
        },
      ],
      [
        {
          id: 'pu-s2-1',
          type: 'Dialogue Rule',
          question: 'When Ravi replies to Maya in a story, what should you do?',
          options: ['Start a new line', 'Join without spaces', 'Drop quotation marks'],
          answer: 'Start a new line',
          hint: 'Each speaker gets a fresh line.',
          explanation: 'New speaker = new line makes dialogue clear.',
        },
        {
          id: 'pu-s2-2',
          type: 'Paragraph Correction',
          question: 'Spot the error: "On sunday, I packed apples, pears and milk."',
          options: ['“sunday” needs a capital S', 'Missing ? at the end', 'Comma needed after milk'],
          answer: '“sunday” needs a capital S',
          hint: 'Days of the week are proper nouns.',
          explanation: 'Always capitalise days of the week: “Sunday”.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'pua-1', subtopic: '12.1', type: 'Apostrophe', question: 'Pick the correct sentence.', options: ['We won’t miss Ben’s party.', 'We wont miss Bens’ party.', 'We won’t miss Bens party.'], answer: 'We won’t miss Ben’s party.', explanation: '“Won’t” (will not) and singular possessive “Ben’s” both need apostrophes.' },
      { id: 'pua-2', subtopic: '12.1', type: 'Comma', question: 'Where should the comma go? "Maya please pass the glue."', options: ['Maya, please pass the glue.', 'Maya please, pass the glue.', 'No comma needed.'], answer: 'Maya, please pass the glue.', explanation: 'Use a comma right after a name in direct address.' },
      { id: 'pua-3', subtopic: '12.1', type: 'Quotes', question: 'Choose the right speech punctuation.', options: ['“What a surprise” cried Dev!', '“What a surprise!” cried Dev.', '“what a surprise!” cried Dev.'], answer: '“What a surprise!” cried Dev.', explanation: 'Capital first word and “!” inside the closing speech marks.' },
      { id: 'pua-4', subtopic: '12.2', type: 'Dialogue', question: 'Which rule makes written dialogue easy to read?', options: ['Put all speakers on one line', 'Start a new line for each new speaker', 'Never use commas before quotes'], answer: 'Start a new line for each new speaker', explanation: 'Each new speaker starts on a fresh line.' },
      { id: 'pua-5', subtopic: '12.2', type: 'Paragraph Fix', question: 'Pick the fully corrected sentence.', options: ['Yesterday, priya lost her umbrella.', 'Yesterday, Priya lost her umbrella.', 'Yesterday Priya lost her umbrella'], answer: 'Yesterday, Priya lost her umbrella.', explanation: 'Intro comma after “Yesterday,” + capital “Priya” + closing full stop.' },
    ],
  },
};
