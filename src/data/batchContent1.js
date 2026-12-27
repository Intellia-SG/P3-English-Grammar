// P3 ENGLISH GRAMMAR – BATCH 1 (Lessons 1–4)
// Exact progressive screen-by-screen educational content (Beginner → Complete Understanding)

export const BATCH_CONTENT_1 = {
  noun: {
    objective:
      'Students will learn to identify countable and uncountable nouns and use plural and possessive nouns correctly.',
    subtopics: [
      {
        code: '1.1',
        title: 'Countable and Uncountable Nouns',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look around your classroom!',
              'You can see books, pencils, bags, water bottles and furniture.',
              'Can you count all these things in the same way?',
              'No! Some things can be counted one by one, while others cannot be counted easily.',
              'These are called Countable and Uncountable Nouns.',
            ],
          },
          {
            title: 'Screen 2 – Countable Nouns',
            visualId: 'b1-countable-5',
            visualCaption: 'Countable items can be counted one by one: 1 apple, 2 books, 3 pencils, 4 balls, 5 stars.',
            paragraphs: ['Countable nouns are things that we can count individually.'],
            bullets: ['One apple', 'Two books', 'Three pencils', 'Four chairs', 'Five students'],
            rules: [
              {
                title: 'Important Rules',
                items: [
                  'Countable nouns have singular and plural forms.',
                  'We can use a, an and numbers with them.',
                  'We can use many and a few with plural countable nouns.',
                ],
              },
            ],
            examples: [
              'I have a pencil.',
              'She has three dolls.',
              'There are many students.',
              'I have a few chocolates.',
            ],
          },
          {
            title: 'Screen 3 – Uncountable Nouns',
            visualId: 'b1-uncountable-4',
            visualCaption: 'Uncountable nouns are measured as quantities: water, rice, sugar and milk.',
            paragraphs: ['Uncountable nouns are things that we do not usually count individually.'],
            bullets: ['Water', 'Milk', 'Rice', 'Sugar', 'Sand', 'Air', 'Furniture'],
            rules: [
              {
                title: 'Important Rules',
                items: [
                  'They usually do not have a plural form.',
                  'We do not normally use a or an directly before them.',
                  'We use much, a little and some with them.',
                ],
              },
            ],
            examples: [
              'I drink water.',
              'There is some milk in the glass.',
              'We need a little sugar.',
              'How much rice do you want?',
            ],
          },
          {
            title: 'Screen 4 – Countable vs Uncountable',
            table: {
              headers: ['Countable', 'Uncountable'],
              rows: [
                ['One apple', 'Water'],
                ['Two books', 'Milk'],
                ['Three pens', 'Rice'],
                ['Many chairs', 'Much sugar'],
                ['A few toys', 'A little sand'],
              ],
            },
            remember:
              'MANY = Countable plural nouns · MUCH = Uncountable nouns · A FEW = Some countable things · A LITTLE = Some uncountable quantity.',
          },
          {
            title: 'Screen 5 – How to Count Uncountable Things',
            paragraphs: [
              'Sometimes we need to measure uncountable nouns.',
              'We use measurement words.',
            ],
            bullets: [
              'A glass of water.',
              'A bottle of milk.',
              'A bowl of rice.',
              'A cup of tea.',
              'A spoonful of sugar.',
              'A piece of bread.',
            ],
            remember: 'We count the container or unit, not the substance itself.',
          },
          {
            title: 'Screen 6 – Real-Life Practice',
            interactive: [
              {
                id: 'b1-n-1',
                question: 'Choose the correct sentence:',
                options: ['I have many books.', 'I have much books.'],
                answer: 'I have many books.',
                why: 'Books are countable, so use “many”.',
              },
              {
                id: 'b1-n-2',
                question: 'Choose the correct sentence:',
                options: ['There is many water.', 'There is much water.'],
                answer: 'There is much water.',
                why: 'Water is uncountable, so use “much”.',
              },
            ],
          },
        ],
      },
      {
        code: '1.2',
        title: 'Singular/Plural Exceptions and Possessive Nouns',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'A singular noun means one person, animal or thing.',
              'A plural noun means more than one.',
              'But some nouns do not follow the normal plural rules. Let’s learn them!',
            ],
            examples: ['One cat → Two cats.', 'One book → Three books.'],
          },
          {
            title: 'Screen 2 – Special Plural Rules',
            rules: [
              {
                title: 'Rule 1: Add -s',
                items: ['Book → Books', 'Pen → Pens', 'Apple → Apples'],
              },
              {
                title: 'Rule 2: Add -es (words ending in s, ss, sh, ch, x or z)',
                items: ['Bus → Buses', 'Box → Boxes', 'Dish → Dishes', 'Watch → Watches'],
              },
              {
                title: 'Rule 3: Change y into ies (consonant + y)',
                items: ['Baby → Babies', 'City → Cities', 'Story → Stories'],
              },
              {
                title: 'Vowel + y → Just add -s',
                items: ['Boy → Boys', 'Toy → Toys', 'Key → Keys'],
              },
            ],
          },
          {
            title: 'Screen 3 – Irregular Plurals',
            visualId: 'b1-irregular-match',
            visualCaption: 'Match one child → many children, one mouse → many mice, one tooth → many teeth.',
            paragraphs: ['Some nouns change completely:'],
            table: {
              headers: ['Singular', 'Plural'],
              rows: [
                ['Man', 'Men'],
                ['Woman', 'Women'],
                ['Child', 'Children'],
                ['Tooth', 'Teeth'],
                ['Foot', 'Feet'],
                ['Mouse', 'Mice'],
                ['Person', 'People'],
              ],
            },
            bullets: ['One sheep → Two sheep.', 'One deer → Three deer.'],
            remember: 'Learn these special forms because they do not follow normal plural rules.',
          },
          {
            title: 'Screen 4 – Possessive Nouns',
            paragraphs: [
              'Possessive nouns show ownership.',
              'They tell us who owns something.',
              'The apostrophe (’) helps us show ownership.',
            ],
            examples: ['Riya’s bag.', 'Rahul’s bicycle.', 'The dog’s tail.'],
          },
          {
            title: 'Screen 5 – Possessive Rules',
            rules: [
              {
                title: 'Rule 1: One owner → Add ’s',
                items: ['The boy’s book.', 'The teacher’s pen.', 'Riya’s dress.'],
              },
              {
                title: 'Rule 2: Plural nouns ending in s → Add only an apostrophe (’)',
                items: ['The girls’ classroom.', 'The students’ books.', 'The teachers’ room.'],
              },
              {
                title: 'Rule 3: Irregular plural nouns not ending in s → Add ’s',
                items: ['Children’s toys.', 'Men’s shoes.', 'Women’s bags.'],
              },
            ],
          },
          {
            title: 'Screen 6 – Understand the Difference',
            visualId: 'b1-riyas-bag',
            visualCaption: 'The arrow shows ownership: the bag belongs to Riya.',
            bullets: [
              'Riya’s book = The book belongs to Riya.',
              'The boys’ bags = The bags belong to the boys.',
              'Children’s games = Games belonging to children.',
            ],
          },
        ],
      },
    ],
  },

  pronoun: {
    objective:
      'Students will learn to use reflexive, interrogative and relative pronouns correctly.',
    subtopics: [
      {
        code: '2.1',
        title: 'Reflexive and Interrogative Pronouns',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at these sentences:',
              'The second sentence tells us that Riya did the work by herself.',
              'The word “herself” is a Reflexive Pronoun.',
            ],
            examples: ['Riya made the cake.', 'Riya made the cake herself.'],
          },
          {
            title: 'Screen 2 – Reflexive Pronouns',
            paragraphs: [
              'Reflexive pronouns are used when the subject and the object refer to the same person or thing.',
            ],
            table: {
              headers: ['Subject', 'Reflexive Pronoun'],
              rows: [
                ['I', 'Myself'],
                ['You', 'Yourself'],
                ['He', 'Himself'],
                ['She', 'Herself'],
                ['It', 'Itself'],
                ['We', 'Ourselves'],
                ['You (plural)', 'Yourselves'],
                ['They', 'Themselves'],
              ],
            },
            examples: [
              'I made the drawing myself.',
              'She dressed herself.',
              'He hurt himself.',
              'We enjoyed ourselves.',
              'They prepared themselves.',
            ],
          },
          {
            title: 'Screen 3 – How to Use Them',
            paragraphs: ['Use a reflexive pronoun when someone does something to themselves.'],
            examples: [
              'The cat cleaned itself.',
              'Rahul taught himself to draw.',
              'I looked at myself in the mirror.',
            ],
            remember: 'The subject and reflexive pronoun refer to the same person or thing. Do NOT say “Myself Rahul” — say “I am Rahul.”',
          },
          {
            title: 'Screen 4 – Interrogative Pronouns',
            paragraphs: ['Interrogative pronouns are used to ask questions.'],
            bullets: [
              'Who – asks about a person.',
              'Whom – asks about the person receiving an action.',
              'Whose – asks about ownership.',
              'What – asks about a thing or information.',
              'Which – asks someone to choose.',
            ],
            examples: [
              'Who is your teacher?',
              'Whom did you invite?',
              'Whose pencil is this?',
              'What is your favourite colour?',
              'Which dress do you like?',
            ],
          },
          {
            title: 'Screen 5 – Understand the Difference',
            table: {
              headers: ['Word', 'Use', 'Example'],
              rows: [
                ['Who', 'Person', 'Who is she?'],
                ['Whom', 'Receiver of action', 'Whom did you call?'],
                ['Whose', 'Ownership', 'Whose bag is this?'],
                ['What', 'Thing / information', 'What is this?'],
                ['Which', 'Choice', 'Which one is yours?'],
              ],
            },
            remember: 'These words help us ask clear questions.',
          },
        ],
      },
      {
        code: '2.2',
        title: 'Relative Pronouns (Who, Which, That)',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Read these sentences: I know a boy. The boy plays football.',
              'We can join them: I know a boy who plays football.',
              'The word “who” connects the two ideas. It is called a Relative Pronoun.',
            ],
          },
          {
            title: 'Screen 2 – What Are Relative Pronouns?',
            paragraphs: ['Relative pronouns connect information to a noun already mentioned.'],
            bullets: ['Who', 'Which', 'That'],
          },
          {
            title: 'Screen 3 – When to Use WHO',
            visualId: 'b1-girl-singing',
            visualCaption: '“The girl who sings.” — WHO always refers to a person.',
            paragraphs: ['Use WHO when talking about people.'],
            examples: [
              'The girl who sings is my sister.',
              'The boy who won the race is happy.',
              'I met a teacher who teaches English.',
            ],
          },
          {
            title: 'Screen 4 – When to Use WHICH',
            visualId: 'b1-which-items',
            visualCaption: 'Use WHICH for animals and things like a book, dog or toy.',
            paragraphs: ['Use WHICH when talking about animals or things.'],
            examples: [
              'The book which I bought is interesting.',
              'The dog which barked was small.',
              'This is the toy which I like.',
            ],
          },
          {
            title: 'Screen 5 – When to Use THAT',
            paragraphs: [
              'THAT can be used for people, animals and things when adding important information.',
            ],
            examples: [
              'The boy that won is my friend.',
              'The cake that Mum made was delicious.',
              'The dog that barked ran away.',
            ],
          },
          {
            title: 'Screen 6 – Understand the Difference',
            table: {
              headers: ['Relative Pronoun', 'Used For'],
              rows: [
                ['Who', 'People'],
                ['Which', 'Animals and things'],
                ['That', 'People, animals and things'],
              ],
            },
            remember: 'WHO → Person · WHICH → Thing or animal · THAT → People, animals or things.',
          },
          {
            title: 'Screen 7 – Sentence Joining',
            interactive: [
              {
                id: 'b1-p-1',
                question: 'Join: “I have a friend. He lives in Delhi.”',
                options: [
                  'I have a friend who lives in Delhi.',
                  'I have a friend which lives in Delhi.',
                ],
                answer: 'I have a friend who lives in Delhi.',
                why: '“Friend” is a person, so use “who”.',
              },
              {
                id: 'b1-p-2',
                question: 'Join: “This is a book. It has colourful pictures.”',
                options: [
                  'This is a book who has colourful pictures.',
                  'This is a book which has colourful pictures.',
                ],
                answer: 'This is a book which has colourful pictures.',
                why: '“Book” is a thing, so use “which”.',
              },
              {
                id: 'b1-p-3',
                question: 'Join: “I saw a dog. It was barking.”',
                options: [
                  'I saw a dog that was barking.',
                  'I saw a dog who was barking.',
                ],
                answer: 'I saw a dog that was barking.',
                why: 'Use “that” (or “which”) for animals.',
              },
            ],
          },
        ],
      },
    ],
  },

  verb: {
    objective:
      'Students will understand transitive and intransitive verbs and learn how verbs change according to their subjects.',
    subtopics: [
      {
        code: '3.1',
        title: 'Transitive and Intransitive Verbs',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Read these two sentences: (1) Riya kicked the ball. (2) The baby slept.',
              'Both sentences have verbs. In the first sentence, the action affects something — the ball.',
              'In the second sentence, no object is needed. This is the difference between transitive and intransitive verbs.',
            ],
          },
          {
            title: 'Screen 2 – Transitive Verbs',
            visualId: 'b1-boy-kick',
            visualCaption: 'Subject (Boy) → Verb (kicked) → Object (ball).',
            paragraphs: [
              'A transitive verb needs an object to complete its meaning.',
              'Ask “What?” or “Whom?” after the verb to find the object.',
            ],
            examples: [
              'Riya kicked the ball. (Kicked what? The ball.)',
              'Rahul ate an apple. (Ate what? An apple.)',
              'The teacher praised Rohan. (Praised whom? Rohan.)',
              'Mum cooked dinner. (Cooked what? Dinner.)',
            ],
          },
          {
            title: 'Screen 3 – Intransitive Verbs',
            visualId: 'b1-intransitive-3',
            visualCaption: 'Sleeping, flying and shining are complete without any object.',
            paragraphs: [
              'An intransitive verb does not need an object to complete its meaning.',
              'These sentences are complete without an object.',
            ],
            examples: [
              'The baby sleeps.',
              'Birds fly.',
              'The children laughed.',
              'The sun shines.',
              'Rahul arrived.',
            ],
          },
          {
            title: 'Screen 4 – How to Identify Them',
            examples: [
              'She reads a book. → Reads what? A book. → Transitive.',
              'The baby cries. → Cries what? No object is needed. → Intransitive.',
            ],
            remember: 'A transitive verb has an object. An intransitive verb does not need an object.',
          },
          {
            title: 'Screen 5 – Some Verbs Can Be Both',
            paragraphs: [
              'Some verbs can be transitive or intransitive depending on how they are used.',
            ],
            examples: [
              'She sings a song. (Transitive – sings what? A song.)',
              'She sings beautifully. (Intransitive – no object is needed.)',
              'He opened the door. (Transitive – opened what? The door.)',
              'The door opened. (Intransitive – no object is needed.)',
            ],
          },
        ],
      },
      {
        code: '3.2',
        title: 'Subject-Verb Agreement',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at these sentences: “She plays football.” vs “They play football.”',
              'Why do we use “plays” in one sentence and “play” in another?',
              'Because the verb must agree with its subject. This rule is called Subject-Verb Agreement.',
            ],
          },
          {
            title: 'Screen 2 – Singular Subjects',
            paragraphs: [
              'A singular subject usually takes a singular verb in the simple present tense.',
              'For most verbs, add -s or -es.',
            ],
            examples: [
              'He plays cricket.',
              'She reads books.',
              'Riya watches television.',
              'The dog barks.',
            ],
          },
          {
            title: 'Screen 3 – Plural Subjects',
            paragraphs: ['Plural subjects usually take the base form of the verb.'],
            examples: [
              'They play cricket.',
              'We read books.',
              'The children watch television.',
              'Dogs bark.',
            ],
            remember: 'He / She / It → Usually verb + s/es · I / You / We / They → Base verb.',
          },
          {
            title: 'Screen 4 – Special Cases (Be, Have & Do)',
            table: {
              headers: ['Subject', 'Be', 'Have', 'Do'],
              rows: [
                ['I', 'am', 'have', 'do'],
                ['He / She / It', 'is', 'has', 'does'],
                ['You / We / They', 'are', 'have', 'do'],
              ],
            },
            examples: [
              'I am happy. · She is my friend. · They are students.',
              'She has a pencil. · They have a pencil.',
              'He does his homework. · We do our homework.',
            ],
          },
          {
            title: 'Screen 5 – Common Mistakes',
            bullets: [
              '✗ She play football. → ✓ She plays football.',
              '✗ They plays cricket. → ✓ They play cricket.',
              '✗ He are happy. → ✓ He is happy.',
            ],
          },
          {
            title: 'Screen 6 – Real-Life Application',
            interactive: [
              {
                id: 'b1-v-1',
                question: 'My mother ___ dinner.',
                options: ['cook', 'cooks'],
                answer: 'cooks',
                why: '“My mother” is singular, so add -s: “cooks”.',
              },
              {
                id: 'b1-v-2',
                question: 'The birds ___ in the sky.',
                options: ['fly', 'flies'],
                answer: 'fly',
                why: '“The birds” is plural, so use base verb “fly”.',
              },
              {
                id: 'b1-v-3',
                question: 'Rohan and Rahul ___ friends.',
                options: ['is', 'are'],
                answer: 'are',
                why: 'Two friends together make a plural subject: “are”.',
              },
            ],
          },
        ],
      },
    ],
  },

  adjective: {
    objective:
      'Students will learn how to compare people, animals and things using adjectives and how to arrange adjectives correctly.',
    subtopics: [
      {
        code: '4.1',
        title: 'Degrees of Comparison',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            visualId: 'b1-three-balls',
            visualCaption: 'Compare the sizes of the three balls: Small → Bigger → Biggest.',
            paragraphs: [
              'Look at three objects: a small ball, a bigger ball and the biggest ball.',
              'We are comparing their sizes. Words like small, bigger and biggest are adjectives.',
              'They are called Degrees of Comparison.',
            ],
          },
          {
            title: 'Screen 2 – Three Degrees',
            bullets: [
              '1. Positive Degree – Describes one person or thing.',
              '2. Comparative Degree – Compares two people or things.',
              '3. Superlative Degree – Compares three or more people or things.',
            ],
          },
          {
            title: 'Screen 3 – Positive Degree',
            paragraphs: ['It describes a quality without comparing.'],
            examples: [
              'Riya is tall.',
              'The flower is beautiful.',
              'This bag is heavy.',
              'The mango is sweet.',
            ],
          },
          {
            title: 'Screen 4 – Comparative Degree',
            paragraphs: [
              'It compares two people or things.',
              'For many short adjectives, add -er and use “than”.',
            ],
            bullets: ['Tall → Taller', 'Small → Smaller', 'Fast → Faster', 'Short → Shorter'],
            examples: ['Riya is taller than Siya.', 'A car is faster than a bicycle.'],
          },
          {
            title: 'Screen 5 – Superlative Degree',
            paragraphs: [
              'It compares one person or thing with a group of three or more.',
              'For many short adjectives, add -est and use “the”.',
            ],
            bullets: ['Tall → Tallest', 'Small → Smallest', 'Fast → Fastest'],
            examples: ['Riya is the tallest girl in the class.', 'This is the smallest box.'],
          },
          {
            title: 'Screen 6 – Important Spelling Rules',
            rules: [
              { title: 'Rule 1: Add -er and -est', items: ['Tall → Taller → Tallest', 'Fast → Faster → Fastest'] },
              { title: 'Rule 2: Ending in e → Add -r and -st', items: ['Nice → Nicer → Nicest', 'Large → Larger → Largest'] },
              { title: 'Rule 3: Consonant + y → Change y to i', items: ['Happy → Happier → Happiest', 'Easy → Easier → Easiest'] },
              { title: 'Rule 4: Double last consonant', items: ['Big → Bigger → Biggest', 'Hot → Hotter → Hottest'] },
              { title: 'Rule 5: Longer adjectives → more & most', items: ['Beautiful → More beautiful → Most beautiful', 'Interesting → More interesting → Most interesting'] },
            ],
          },
          {
            title: 'Screen 7 – Special Forms',
            table: {
              headers: ['Positive', 'Comparative', 'Superlative'],
              rows: [
                ['Good', 'Better', 'Best'],
                ['Bad', 'Worse', 'Worst'],
                ['Little', 'Less', 'Least'],
                ['Many / Much', 'More', 'Most'],
              ],
            },
            examples: [
              'This book is better than that one.',
              'She is the best player in the team.',
            ],
          },
          {
            title: 'Screen 8 – Common Comparison Mistakes',
            bullets: [
              '✗ More taller → ✓ Taller',
              '✗ Most fastest → ✓ Fastest',
              '✗ She is the tallest than me. → ✓ She is taller than me.',
            ],
          },
        ],
      },
      {
        code: '4.2',
        title: 'Order of Adjectives',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Read these sentences: (1) I have a bag. (2) I have a beautiful red bag. (3) I have a beautiful small red bag.',
              'The third sentence gives us more information — and adjectives should be arranged in a natural order.',
            ],
          },
          {
            title: 'Screen 2 – What Is Adjective Order?',
            paragraphs: [
              'When we use more than one adjective before a noun, we usually follow a particular order:',
            ],
            remember: 'Opinion → Size → Age → Shape → Colour → Noun.',
            examples: [
              'A beautiful big house.',
              'A small old round table.',
              'A lovely little red dress.',
            ],
          },
          {
            title: 'Screen 3 – Understand Each Type',
            bullets: [
              '1. Opinion (What do you think?): Beautiful, lovely, nice, ugly.',
              '2. Size (How big or small?): Big, small, tall, tiny.',
              '3. Age (How old?): Old, new, young.',
              '4. Shape (What shape?): Round, square, rectangular.',
              '5. Colour (What colour?): Red, blue, green, yellow.',
              '6. Noun (The person, place or thing): House, table, dress, ball.',
            ],
          },
          {
            title: 'Screen 4 – Visual Learning',
            visualId: 'b1-red-ball-order',
            visualCaption: 'We do not always need every category — just keep them in this smooth order!',
            examples: [
              'A beautiful small red ball.',
              'A big old brown wooden table.',
            ],
          },
          {
            title: 'Screen 5 – Why Does Order Matter?',
            paragraphs: [
              'Compare: “A red beautiful flower” vs “A beautiful red flower.”',
              'The second sentence sounds more natural. Adjective order makes our English clearer and smoother.',
            ],
          },
          {
            title: 'Screen 6 – Practice Examples',
            interactive: [
              {
                id: 'b1-a-1',
                question: 'Arrange: Red / beautiful / dress',
                options: ['Beautiful red dress', 'Red beautiful dress'],
                answer: 'Beautiful red dress',
                why: 'Opinion (beautiful) comes before colour (red).',
              },
              {
                id: 'b1-a-2',
                question: 'Arrange: Small / old / house',
                options: ['Old small house', 'Small old house'],
                answer: 'Small old house',
                why: 'Size (small) comes before age (old).',
              },
              {
                id: 'b1-a-3',
                question: 'Arrange: Round / big / table',
                options: ['Big round table', 'Round big table'],
                answer: 'Big round table',
                why: 'Size (big) comes before shape (round).',
              },
              {
                id: 'b1-a-4',
                question: 'Arrange: Blue / lovely / bag',
                options: ['Blue lovely bag', 'Lovely blue bag'],
                answer: 'Lovely blue bag',
                why: 'Opinion (lovely) comes before colour (blue).',
              },
            ],
          },
        ],
      },
    ],
  },
};
