// P3 ENGLISH GRAMMAR – BATCH 2 (Lessons 5–8)
// Exact progressive screen-by-screen educational content (Beginner → Complete Understanding)

export const BATCH_CONTENT_2 = {
  adverb: {
    objective:
      'Students will understand how adverbs describe actions, how often something happens and where adverbs are placed in sentences.',
    subtopics: [
      {
        code: '5.1',
        title: 'Adverbs of Frequency',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Think about your daily routine.',
              'Words like always, sometimes and never tell us how often something happens.',
              'These words are called Adverbs of Frequency.',
            ],
            bullets: [
              'Do you always brush your teeth?',
              'Do you sometimes play football?',
              'Do you never forget your homework?',
            ],
          },
          {
            title: 'Screen 2 – What Are Adverbs of Frequency?',
            paragraphs: ['Adverbs of frequency tell us how often an action happens.'],
            examples: [
              'I always brush my teeth.',
              'She usually drinks milk.',
              'He often plays cricket.',
              'We sometimes watch movies.',
              'They rarely eat outside.',
              'I never tell lies.',
            ],
          },
          {
            title: 'Screen 3 – Frequency Scale',
            visualId: 'b2-freq-scale',
            visualCaption: 'Read from left (100% Always) to right (0% Never).',
            table: {
              headers: ['Adverb', 'Meaning'],
              rows: [
                ['Always', 'Every time (100%)'],
                ['Usually', 'Most of the time'],
                ['Often', 'Many times'],
                ['Sometimes', 'At certain times'],
                ['Occasionally', 'Sometimes, but not often'],
                ['Rarely', 'Very few times'],
                ['Never', 'Not even once (0%)'],
              ],
            },
          },
          {
            title: 'Screen 4 – How to Use Frequency Adverbs',
            rules: [
              {
                title: 'Rule 1: Before most main verbs',
                items: ['I always study.', 'She often sings.', 'They never fight.'],
              },
              {
                title: 'Rule 2: After the verb “be” (am / is / are)',
                items: ['He is always happy.', 'They are usually late.', 'I am never angry.'],
              },
              {
                title: 'Rule 3: After the first helping verb',
                items: [
                  'She has always helped me.',
                  'I will never forget you.',
                  'He can usually solve this problem.',
                ],
              },
            ],
          },
          {
            title: 'Screen 5 – Understand the Difference',
            paragraphs: ['The action is the same, but the frequency changes:'],
            examples: [
              'I always play cricket.',
              'I sometimes play cricket.',
              'I never play cricket.',
            ],
            remember: 'Frequency adverbs tell us how often, not when exactly.',
          },
          {
            title: 'Screen 6 – Real-Life Activity',
            paragraphs: ['Choose your own true answer based on your daily routine!'],
            openChoices: [
              { id: 'b2-adv-o1', stem: 'I ______ brush my teeth.', options: ['always', 'usually', 'sometimes', 'rarely', 'never'] },
              { id: 'b2-adv-o2', stem: 'I ______ go to school.', options: ['always', 'usually', 'sometimes', 'rarely', 'never'] },
              { id: 'b2-adv-o3', stem: 'I ______ help my parents.', options: ['always', 'usually', 'sometimes', 'rarely', 'never'] },
            ],
          },
        ],
      },
      {
        code: '5.2',
        title: 'Position of Adverbs in Sentences',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at these sentences: “Rahul runs quickly.” and “Rahul quickly runs to school.”',
              'Both sentences contain the adverb “quickly”.',
              'Adverbs can appear in different places depending on what they describe.',
            ],
          },
          {
            title: 'Screen 2 – Position of Adverbs of Manner',
            paragraphs: [
              'Adverbs of manner explain HOW an action happens.',
              'They commonly come after the verb or after its object.',
            ],
            examples: [
              'She sings beautifully.',
              'He runs quickly.',
              'The baby sleeps peacefully.',
              'The teacher speaks clearly.',
              'He drives carefully.',
              'She completed her homework neatly.',
            ],
          },
          {
            title: 'Screen 3 – Position of Adverbs of Time',
            paragraphs: [
              'Adverbs of time tell us WHEN something happens.',
              'They often come at the beginning or end of a sentence.',
            ],
            examples: [
              'I will go tomorrow.',
              'She arrived yesterday.',
              'We are leaving now.',
              'He will visit us soon.',
            ],
          },
          {
            title: 'Screen 4 – Position of Adverbs of Place',
            paragraphs: [
              'Adverbs of place tell us WHERE something happens.',
              'They usually come after the verb or object.',
            ],
            examples: [
              'Come here.',
              'The children are playing outside.',
              'Please sit there.',
              'The bird flew away.',
            ],
          },
          {
            title: 'Screen 5 – Position of Frequency Adverbs',
            bullets: [
              'Before most main verbs: I always study.',
              'After be verbs: She is always happy.',
              'After the first helping verb: I have never visited Delhi.',
            ],
          },
          {
            title: 'Screen 6 – Combining Different Adverbs',
            visualId: 'b2-adverb-combo',
            visualCaption: 'Each adverb answers a different question: HOW, WHERE and WHEN.',
            paragraphs: [
              'A sentence can contain more than one adverb. Each adverb gives different information.',
            ],
            examples: [
              'She sings beautifully every morning.',
              'The children are playing outside now.',
              'Rahul usually studies quietly at home.',
            ],
          },
          {
            title: 'Screen 7 – Common Mistakes',
            bullets: [
              '✗ She always is happy. → ✓ She is always happy.',
              '✗ He speaks polite. → ✓ He speaks politely.',
              '✗ I go yesterday. → ✓ I went yesterday.',
            ],
          },
        ],
      },
    ],
  },

  articles: {
    objective:
      'Students will understand the use of a, an and the, including special cases and situations where articles are not needed.',
    subtopics: [
      {
        code: '6.1',
        title: 'Articles with Special Words and Expressions',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at these examples: a university · an umbrella · the sun.',
              'Why do we use different articles?',
              'Articles are small words used before nouns. The three articles in English are: A, An and The.',
            ],
          },
          {
            title: 'Screen 2 – A and AN: Sound Rule',
            paragraphs: ['Choose a or an by the starting SOUND, not only by the first letter!'],
            rules: [
              {
                title: 'Use A before a consonant sound',
                items: ['A cat.', 'A book.', 'A university.', 'A European country.', 'A useful idea.'],
              },
              {
                title: 'Use AN before a vowel sound',
                items: ['An apple.', 'An elephant.', 'An orange.', 'An hour.', 'An honest person.'],
              },
            ],
          },
          {
            title: 'Screen 3 – Special Sound Examples',
            visualId: 'b2-article-sounds',
            visualCaption: 'Compare the spoken starting sound — “yu” takes A, while silent “h” takes AN!',
            bullets: [
              'A university — begins with a “yu” sound, so we use A.',
              'An hour — the h is silent, so it begins with a vowel sound.',
              'A European country — begins with a “yu” sound.',
              'An honest man — the h is silent.',
            ],
          },
          {
            title: 'Screen 4 – Using THE',
            rules: [
              {
                title: 'Specific person or thing',
                items: ['I saw a dog. The dog was brown.', 'Please close the door.', 'The teacher in our classroom is kind.'],
              },
              {
                title: 'Unique things',
                items: ['The sun.', 'The moon.', 'The Earth.'],
              },
              {
                title: 'Superlatives',
                items: ['The tallest boy.', 'The best student.', 'The biggest house.'],
              },
            ],
          },
          {
            title: 'Screen 5 – First Mention and Second Mention',
            examples: [
              'First mention: I saw a bird.',
              'Second mention: The bird was sitting on a tree.',
            ],
            remember:
              'Use A or AN when introducing a singular countable noun for the first time. Use THE when referring to that same specific noun again.',
          },
          {
            title: 'Screen 6 – Special Expressions',
            paragraphs: ['Learn these common expressions and use them naturally:'],
            bullets: [
              'In the morning.',
              'In the afternoon.',
              'In the evening.',
              'At night.',
              'On the way.',
              'In the beginning.',
            ],
          },
        ],
      },
      {
        code: '6.2',
        title: 'Common Article Exceptions',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Do we always need A, AN or THE before every noun?',
              'No! Sometimes we do not use any article.',
              'This is called the Zero Article.',
            ],
          },
          {
            title: 'Screen 2 – General Plural Nouns',
            rules: [
              {
                title: 'In general (NO article)',
                items: ['Dogs are friendly.', 'Birds can fly.', 'Books are useful.', 'Children like games.'],
              },
              {
                title: 'Specific ones (use THE)',
                items: ['The dogs in my street are friendly.', 'The books on this table are mine.'],
              },
            ],
          },
          {
            title: 'Screen 3 – Uncountable Nouns',
            paragraphs: ['Do not usually use A or AN directly before uncountable nouns.'],
            examples: [
              'Water is important.',
              'Milk is healthy.',
              'Sugar is sweet.',
              'Rice is our food.',
              'Specific: The water in this bottle is cold.',
            ],
          },
          {
            title: 'Screen 4 – Names of People and Places',
            bullets: [
              'Personal names: Rahul, Riya, Aman.',
              'Most city names: Mumbai, Delhi, Pune.',
              'Most country names: India, Japan, France.',
            ],
            examples: [
              'Rahul is my friend.',
              'I live in India.',
              'Pune is a beautiful city.',
            ],
          },
          {
            title: 'Screen 5 – Meals, Languages and Subjects',
            rules: [
              { title: 'Meals (general)', items: ['We have breakfast at 8 AM.', 'I eat lunch at school.'] },
              { title: 'Languages', items: ['I speak English.', 'She learns Hindi.'] },
              { title: 'School subjects', items: ['Mathematics is interesting.', 'Science is my favourite subject.'] },
            ],
            remember: 'Specific meal example: “The breakfast served at the hotel was delicious.”',
          },
          {
            title: 'Screen 6 – Important Exceptions',
            paragraphs: ['Some geographical names use THE as special cases:'],
            bullets: [
              'The United States.',
              'The United Kingdom.',
              'The Himalayas.',
              'The Ganga.',
            ],
          },
          {
            title: 'Screen 7 – Comparison',
            table: {
              headers: ['Without Article', 'With Article'],
              rows: [
                ['Dogs are friendly.', 'The dogs outside are friendly.'],
                ['Water is important.', 'The water in this glass is cold.'],
                ['I like music.', 'The music at the party was loud.'],
              ],
            },
          },
        ],
      },
    ],
  },

  preposition: {
    objective:
      'Students will understand how prepositions form phrases and learn to use commonly confused prepositions correctly.',
    subtopics: [
      {
        code: '7.1',
        title: 'Prepositional Phrases',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at these sentences: “The cat is under the table.” · “The boy is in the classroom.” · “The book is on the desk.”',
              'Words like under, in and on show relationships between things.',
              'When a preposition is used with its object and describing words, it forms a prepositional phrase.',
            ],
          },
          {
            title: 'Screen 2 – What Is a Prepositional Phrase?',
            paragraphs: ['A prepositional phrase begins with a preposition and includes its object.'],
            examples: [
              'In the garden.',
              'Under the table.',
              'Near the school.',
              'On the wooden desk.',
              'Behind the big house.',
            ],
          },
          {
            title: 'Screen 3 – Prepositional Phrases of Place',
            visualId: 'b2-room-preps',
            visualCaption: 'Notice the same object placed IN, ON, UNDER, BEHIND, BETWEEN, NEXT TO and IN FRONT OF.',
            examples: [
              'The cat is under the chair.',
              'The books are on the shelf.',
              'The boy is near the gate.',
              'The ball is between two boxes.',
              'The dog is behind the door.',
            ],
          },
          {
            title: 'Screen 4 – Prepositional Phrases of Time',
            bullets: [
              'In the morning — We exercise in the morning.',
              'On Monday — The test is on Monday.',
              'At 7 o’clock — School starts at 7 o’clock.',
              'During the holidays — We visited Goa during the holidays.',
              'Before lunch — Wash your hands before lunch.',
              'After school — We play cricket after school.',
            ],
          },
          {
            title: 'Screen 5 – Prepositional Phrases in Sentences',
            bullets: [
              'The dog is under the table. → Phrase: Under the table.',
              'We play in the garden. → Phrase: In the garden.',
              'She arrived after lunch. → Phrase: After lunch.',
              'The shop near my house is open. → Phrase: Near my house.',
            ],
            remember: 'A prepositional phrase adds information about place, time or relationship.',
          },
          {
            title: 'Screen 6 – Visual Practice',
            interactive: [
              {
                id: 'b2-pr-1',
                question: 'Where is the clock when it hangs higher than the whiteboard?',
                options: ['The clock is above the board.', 'The clock is under the board.'],
                answer: 'The clock is above the board.',
                why: '“Above” means in a higher position.',
              },
              {
                id: 'b2-pr-2',
                question: 'Where is the pencil when it sits closed up inside the pencil box?',
                options: ['The pencil is inside the box.', 'The pencil is behind the box.'],
                answer: 'The pencil is inside the box.',
                why: '“Inside” means surrounded by the box.',
              },
            ],
          },
        ],
      },
      {
        code: '7.2',
        title: 'Common Confusing Prepositions',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Some prepositions look similar but have different meanings — for example: In, On and At.',
              'Students often confuse these words. Let’s understand their correct usage!',
            ],
          },
          {
            title: 'Screen 2 – IN, ON and AT for Time',
            visualId: 'b2-time-pyramid',
            visualCaption: 'Top = exact AT time · Middle = ON day/date · Bottom = longer IN period.',
            rules: [
              { title: 'IN – Longer periods', items: ['In 2026', 'In January', 'In summer', 'In the morning'] },
              { title: 'ON – Days and dates', items: ['On Monday', 'On my birthday', 'On 25 December', 'On Sunday morning'] },
              { title: 'AT – Exact times', items: ['At 7 AM', 'At noon', 'At midnight', 'At night'] },
            ],
          },
          {
            title: 'Screen 3 – IN, ON and AT for Place',
            rules: [
              { title: 'IN – Inside an area or space', items: ['In the room', 'In the box', 'In India'] },
              { title: 'ON – On a surface', items: ['On the table', 'On the wall', 'On the floor'] },
              { title: 'AT – At a particular point or location', items: ['At the bus stop', 'At school', 'At the entrance'] },
            ],
          },
          {
            title: 'Screen 4 – BETWEEN vs AMONG',
            rules: [
              { title: 'BETWEEN (two people/things or distinct positions)', items: ['The ball is between two boxes.', 'Riya sits between Rahul and Aman.'] },
              { title: 'AMONG (within a group of 3 or more)', items: ['She was sitting among her friends.', 'The teacher distributed sweets among the children.'] },
            ],
          },
          {
            title: 'Screen 5 – SINCE vs FOR',
            rules: [
              { title: 'SINCE (starting point of time)', items: ['Since Monday · Since 2020 · Since morning', 'I have lived here since 2020.'] },
              { title: 'FOR (duration of time)', items: ['For two hours · For three days · For five years', 'She has studied for two hours.'] },
            ],
          },
          {
            title: 'Screen 6 – BY vs WITH',
            rules: [
              { title: 'BY (who performs an action)', items: ['The book was written by the author.', 'The picture was painted by Riya.'] },
              { title: 'WITH (the tool used)', items: ['I cut the paper with scissors.', 'She writes with a pencil.'] },
            ],
          },
          {
            title: 'Screen 7 – INTO vs IN',
            rules: [
              { title: 'IN (already inside)', items: ['The ball is in the box.'] },
              { title: 'INTO (movement from outside to inside)', items: ['The boy put the ball into the box.'] },
            ],
          },
          {
            title: 'Screen 8 – Common Mistakes',
            bullets: [
              '✗ I was born on 2015. → ✓ I was born in 2015.',
              '✗ She is good in English. → ✓ She is good at English.',
              '✗ I have lived here since two years. → ✓ I have lived here for two years.',
            ],
          },
        ],
      },
    ],
  },

  conjunction: {
    objective:
      'Students will learn to connect words, phrases and sentences using conjunctions and understand different joining expressions.',
    subtopics: [
      {
        code: '8.1',
        title: 'Joining Sentences',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Read these sentences: Riya likes apples. Riya likes bananas.',
              'We can join them: Riya likes apples and bananas.',
              'The word AND connects two ideas. Such joining words are called Conjunctions.',
            ],
          },
          {
            title: 'Screen 2 – AND',
            paragraphs: ['Use AND to add similar information.'],
            examples: [
              'I like tea and coffee.',
              'Rahul and Riya are friends.',
              'She sings and dances.',
              'I bought apples and oranges.',
            ],
          },
          {
            title: 'Screen 3 – BUT',
            paragraphs: ['Use BUT to show contrast or difference between two ideas that are surprising together.'],
            examples: [
              'I am tired, but I will study.',
              'He is small, but he is strong.',
              'She likes sweets, but she does not eat them often.',
            ],
          },
          {
            title: 'Screen 4 – OR',
            paragraphs: ['Use OR to show a choice or alternative.'],
            examples: [
              'Would you like tea or coffee?',
              'You can walk or take a bus.',
              'Do you want an apple or a banana?',
            ],
          },
          {
            title: 'Screen 5 – Comparison',
            visualId: 'b2-conj-3cards',
            visualCaption: 'Remember the three core jobs: AND = Adding · BUT = Opposite · OR = Choice.',
            table: {
              headers: ['Conjunction', 'Purpose', 'Example'],
              rows: [
                ['And', 'Adds information', 'I read and write.'],
                ['But', 'Shows contrast', 'He is poor but honest.'],
                ['Or', 'Gives a choice', 'Tea or coffee?'],
              ],
            },
          },
          {
            title: 'Screen 6 – Joining Complete Sentences',
            examples: [
              'Riya studied hard, and she passed the exam.',
              'It was raining, but we went outside.',
              'Hurry up, or you will miss the bus.',
            ],
            remember: 'A comma is often used before and, but and or when joining two complete sentences.',
          },
        ],
      },
      {
        code: '8.2',
        title: 'Either/Or, Neither/Nor and Although',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: ['Sometimes we need more than one joining word to express an idea:'],
            examples: [
              'Either you study or you play.',
              'Neither Rahul nor Riya was absent.',
              'Although it was raining, we played.',
            ],
          },
          {
            title: 'Screen 2 – EITHER… OR',
            paragraphs: ['Use EITHER… OR to show two choices.'],
            examples: [
              'You can either read a book or watch television.',
              'Either Rahul or Aman will come.',
              'I will either walk or take a bus.',
            ],
            remember: 'It presents one choice from two alternatives.',
          },
          {
            title: 'Screen 3 – NEITHER… NOR',
            paragraphs: ['Use NEITHER… NOR to show that both choices are not true.'],
            examples: [
              'Neither Rahul nor Aman is present.',
              'She likes neither tea nor coffee.',
              'Neither the dog nor the cat is hungry.',
            ],
            remember: 'NEITHER… NOR means not this one and not that one.',
          },
          {
            title: 'Screen 4 – BOTH… AND',
            paragraphs: ['Use BOTH… AND when two things are true.'],
            examples: [
              'Both Rahul and Aman are friends.',
              'She likes both apples and oranges.',
              'Both reading and writing are useful.',
            ],
          },
          {
            title: 'Screen 5 – ALTHOUGH',
            paragraphs: ['Use ALTHOUGH to introduce an unexpected or contrasting idea.'],
            examples: [
              'Although it was raining, we played.',
              'Although he was tired, he finished his homework.',
              'Although she is young, she is very talented.',
            ],
            remember: 'Do NOT use BUT with ALTHOUGH! Say “Although it was raining, we played.”',
          },
          {
            title: 'Screen 6 – Understand the Difference',
            table: {
              headers: ['Expression', 'Meaning'],
              rows: [
                ['Either… or', 'One of two choices'],
                ['Neither… nor', 'Not either choice'],
                ['Both… and', 'Two things together'],
                ['Although', 'Shows contrast'],
              ],
            },
          },
          {
            title: 'Screen 7 – Sentence Building',
            interactive: [
              {
                id: 'b2-c-1',
                question: 'Join: “Rahul likes cricket. Aman likes cricket.”',
                options: ['Both Rahul and Aman like cricket.', 'Neither Rahul nor Aman likes cricket.'],
                answer: 'Both Rahul and Aman like cricket.',
                why: 'Both statements are true, so use “Both… and”.',
              },
              {
                id: 'b2-c-2',
                question: 'Join: “You can take tea. You can take coffee.”',
                options: ['You can take either tea or coffee.', 'You can take neither tea nor coffee.'],
                answer: 'You can take either tea or coffee.',
                why: 'Use “either… or” to offer a choice of one from two.',
              },
              {
                id: 'b2-c-3',
                question: 'Join: “Riya was tired. She completed her work.”',
                options: ['Although Riya was tired, she completed her work.', 'Although Riya was tired, but she completed her work.'],
                answer: 'Although Riya was tired, she completed her work.',
                why: 'Never use “but” together with “although”.',
              },
              {
                id: 'b2-c-4',
                question: 'Join: “Rahul does not like tea. Aman does not like tea.”',
                options: ['Either Rahul or Aman likes tea.', 'Neither Rahul nor Aman likes tea.'],
                answer: 'Neither Rahul nor Aman likes tea.',
                why: 'Both are negative, so use “Neither… nor”.',
              },
            ],
          },
        ],
      },
    ],
  },
};
