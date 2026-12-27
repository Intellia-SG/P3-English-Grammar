// P3 English Grammar – Batch 3 (Lessons 9–12)
// Exact progressive screen-by-screen curriculum. Simple English, clean titles, standalone content.

export const BATCH_CONTENT_3 = {
  tenses: {
    subtopics: [
      {
        code: '9.1',
        title: 'Present and Past Continuous Tense',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Think about these situations:',
              '• You are eating breakfast right now.',
              '• Yesterday, you were playing cricket.',
              'Both sentences describe actions that were happening over a period of time. These are called Continuous Tenses.',
            ],
          },
          {
            title: 'Screen 2 – Present Continuous Tense',
            paragraphs: [
              'Present Continuous Tense describes an action happening now or around the present time.',
              'Structure: Subject + am / is / are + verb-ing.',
            ],
            examples: [
              'I am reading a book.',
              'She is cooking food.',
              'They are playing football.',
              'We are learning English.',
            ],
          },
          {
            title: 'Screen 3 – Using Am, Is and Are',
            table: {
              headers: ['Subject', 'Helping Verb'],
              rows: [
                ['I', 'am'],
                ['He / She / It', 'is'],
                ['You / We / They', 'are'],
              ],
            },
            examples: ['I am writing.', 'He is sleeping.', 'They are dancing.'],
            remember: 'Use the correct helping verb according to the subject.',
          },
          {
            title: 'Screen 4 – Negative Sentences',
            paragraphs: ['Add NOT after am, is or are.'],
            examples: [
              'I am not sleeping.',
              'She is not watching television.',
              'They are not playing.',
            ],
            bullets: ['is not = isn’t', 'are not = aren’t'],
          },
          {
            title: 'Screen 5 – Questions',
            paragraphs: ['Place am, is or are before the subject.'],
            examples: [
              'Are you studying?',
              'Is she singing?',
              'Am I speaking correctly?',
            ],
          },
          {
            title: 'Screen 6 – Past Continuous Tense',
            paragraphs: [
              'Past Continuous describes an action that was happening at a particular time in the past.',
              'Structure: Subject + was / were + verb-ing.',
            ],
            examples: [
              'I was studying.',
              'She was cooking.',
              'They were playing.',
              'We were watching television.',
            ],
          },
          {
            title: 'Screen 7 – Using Was and Were',
            table: {
              headers: ['Subject', 'Helping Verb'],
              rows: [
                ['I', 'was'],
                ['He / She / It', 'was'],
                ['You / We / They', 'were'],
              ],
            },
            examples: ['He was sleeping.', 'They were dancing.', 'I was reading.'],
          },
          {
            title: 'Screen 8 – Negative and Questions',
            rules: [
              {
                title: 'Negative',
                items: ['I was not sleeping.', 'They were not studying.'],
              },
              {
                title: 'Questions',
                items: ['Was she cooking?', 'Were they playing?', 'Was he watching TV?'],
              },
            ],
          },
          {
            title: 'Screen 9 – Understand the Difference',
            visualId: 'b3-now-vs-yesterday',
            visualCaption: 'Compare NOW (Present Continuous: am / is / are + -ing) with YESTERDAY (Past Continuous: was / were + -ing).',
            table: {
              headers: ['Present Continuous (Now)', 'Past Continuous (Yesterday)'],
              rows: [
                ['I am eating.', 'I was eating.'],
                ['She is reading.', 'She was reading.'],
                ['They are playing.', 'They were playing.'],
              ],
            },
          },
          {
            title: 'Screen 10 – Real-Life Practice',
            interactive: [
              {
                id: 'b3-t1-q1',
                question: 'She ______ singing right now.',
                options: ['is', 'are'],
                answer: 'is',
                why: 'Singular subject “She” takes “is” in Present Continuous.',
              },
              {
                id: 'b3-t1-q2',
                question: 'They ______ playing yesterday evening.',
                options: ['was', 'were'],
                answer: 'were',
                why: 'Plural subject “They” takes “were” in Past Continuous.',
              },
              {
                id: 'b3-t1-q3',
                question: 'I ______ studying now.',
                options: ['am', 'is'],
                answer: 'am',
                why: 'Always pair “I” with “am” in Present Continuous.',
              },
              {
                id: 'b3-t1-q4',
                question: 'He ______ sleeping when I knocked.',
                options: ['was', 'were'],
                answer: 'was',
                why: 'Singular subject “He” takes “was” in Past Continuous.',
              },
            ],
          },
        ],
      },
      {
        code: '9.2',
        title: 'Present and Past Perfect Tense',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Imagine you have completed your homework. You can say:',
              '“I have finished my homework.”',
              'This tells us that an action is completed and connected to the present. This is called Present Perfect Tense.',
            ],
          },
          {
            title: 'Screen 2 – Present Perfect Tense',
            paragraphs: ['Structure: Subject + has / have + past participle (V3).'],
            examples: [
              'I have completed my homework.',
              'She has eaten lunch.',
              'They have visited Delhi.',
              'He has written a letter.',
            ],
          },
          {
            title: 'Screen 3 – Using Has and Have',
            table: {
              headers: ['Subject', 'Helping Verb'],
              rows: [
                ['I / You / We / They', 'have'],
                ['He / She / It', 'has'],
              ],
            },
            remember: 'Use HAS with he, she and it. Use HAVE with I, you, we and they.',
          },
          {
            title: 'Screen 4 – Past Participle (V3)',
            paragraphs: ['Regular verbs often end in -ed, while irregular verbs have special V3 forms:'],
            table: {
              headers: ['V1 (Base)', 'V2 (Past)', 'V3 (Past Participle)'],
              rows: [
                ['Go', 'Went', 'Gone'],
                ['Eat', 'Ate', 'Eaten'],
                ['Write', 'Wrote', 'Written'],
                ['See', 'Saw', 'Seen'],
                ['Do', 'Did', 'Done'],
                ['Play', 'Played', 'Played'],
                ['Finish', 'Finished', 'Finished'],
              ],
            },
          },
          {
            title: 'Screen 5 – Negative and Questions',
            rules: [
              {
                title: 'Negative',
                items: ['I have not finished my work.', 'She has not eaten lunch.'],
              },
              {
                title: 'Questions',
                items: ['Have you completed your homework?', 'Has he reached school?'],
              },
            ],
          },
          {
            title: 'Screen 6 – Past Perfect Tense',
            paragraphs: [
              'Past Perfect describes an action completed BEFORE another action in the past.',
              'Structure: Subject + had + past participle (V3).',
            ],
            examples: [
              'I had finished my homework before dinner.',
              'She had left before I arrived.',
              'They had eaten before the movie started.',
            ],
          },
          {
            title: 'Screen 7 – Understand the Timeline',
            visualId: 'b3-perfect-timeline',
            visualCaption: 'The EARLIER past action uses Past Perfect (had + V3). The later past action uses Simple Past.',
            examples: [
              'First: I finished my homework.',
              'Later: My mother arrived.',
              'Sentence: I had finished my homework before my mother arrived.',
            ],
          },
          {
            title: 'Screen 8 – Using HAD',
            paragraphs: ['Use HAD with ALL subjects!'],
            table: {
              headers: ['Subject', 'Helping Verb'],
              rows: [
                ['I', 'had'],
                ['He / She / It', 'had'],
                ['We / They / You', 'had'],
              ],
            },
            examples: ['He had gone.', 'They had played.', 'We had finished.'],
          },
          {
            title: 'Screen 9 – Comparison',
            table: {
              headers: ['Present Perfect', 'Past Perfect'],
              rows: [
                ['I have eaten.', 'I had eaten.'],
                ['She has finished.', 'She had finished.'],
                ['They have arrived.', 'They had arrived.'],
              ],
            },
            remember: 'Present Perfect = completed action connected to now. Past Perfect = completed before another past action.',
          },
          {
            title: 'Screen 10 – Real-Life Practice',
            interactive: [
              {
                id: 'b3-t2-q1',
                question: 'She ______ finished her work.',
                options: ['has', 'have'],
                answer: 'has',
                why: 'Use “has” with he, she and it.',
              },
              {
                id: 'b3-t2-q2',
                question: 'They ______ visited Mumbai.',
                options: ['has', 'have'],
                answer: 'have',
                why: 'Use “have” with I, you, we and they.',
              },
              {
                id: 'b3-t2-q3',
                question: 'I ______ eaten before he arrived.',
                options: ['had', 'have'],
                answer: 'had',
                why: 'One past action happened before another past action (“arrived”).',
              },
              {
                id: 'b3-t2-q4',
                question: 'He has ______ his homework.',
                options: ['do', 'done'],
                answer: 'done',
                why: 'Present Perfect uses the V3 past participle (“done”).',
              },
            ],
          },
        ],
      },
    ],
  },

  sentences: {
    subtopics: [
      {
        code: '10.1',
        title: 'Simple, Compound and Complex Sentences',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: ['Look at these three sentences — all are complete, yet they have different structures:'],
            examples: [
              'Riya plays.',
              'Riya plays, and Rahul reads.',
              'Riya plays because she loves cricket.',
            ],
          },
          {
            title: 'Screen 2 – Simple Sentences',
            paragraphs: [
              'A simple sentence has ONE independent clause and expresses a complete thought.',
              'It can have a longer subject or predicate, as long as it expresses one complete independent thought.',
            ],
            examples: [
              'Birds fly.',
              'I like mangoes.',
              'Rahul plays football.',
              'My mother cooks dinner.',
            ],
          },
          {
            title: 'Screen 3 – Compound Sentences',
            paragraphs: [
              'A compound sentence joins TWO independent clauses using conjunctions such as and, but, or, so.',
            ],
            visualId: 'b3-compound-join',
            visualCaption: 'Two complete sentence blocks join together with a connecting word (and / but / or / so).',
            examples: [
              'I was hungry, so I ate food.',
              'Riya sings, and Rahul dances.',
              'It was raining, but we played.',
              'Hurry up, or you will miss the bus.',
            ],
          },
          {
            title: 'Screen 4 – Complex Sentences',
            paragraphs: [
              'A complex sentence contains ONE independent clause and at least ONE dependent clause.',
              'One part gives a complete thought, while the other part depends on it.',
            ],
            examples: [
              'I stayed home because it was raining.',
              'When the bell rang, the students left.',
              'Although he was tired, he finished his work.',
              'I smiled when I saw my friend.',
            ],
          },
          {
            title: 'Screen 5 – Common Joining Words',
            table: {
              headers: ['Word', 'Purpose'],
              rows: [
                ['Because', 'Gives a reason'],
                ['When', 'Shows time'],
                ['Although', 'Shows contrast'],
                ['If', 'Shows a condition'],
                ['Before', 'Shows earlier time'],
                ['After', 'Shows later time'],
              ],
            },
          },
          {
            title: 'Screen 6 – Understand the Difference',
            visualId: 'b3-sentence-types',
            visualCaption: 'Compare Simple (1 block), Compound (2 equal blocks), and Complex (main block + helper block).',
            examples: [
              'Simple: I like music.',
              'Compound: I like music, and my sister likes dancing.',
              'Complex: I like music because it makes me happy.',
            ],
          },
          {
            title: 'Screen 7 – How to Identify Sentences',
            paragraphs: ['Ask yourself these three questions:'],
            bullets: [
              '1. Does the sentence express one complete thought? → Simple',
              '2. Are two complete ideas joined with and/but/or/so? → Compound',
              '3. Does one part depend on another (because/when/although/if)? → Complex',
            ],
            interactive: [
              {
                id: 'b3-s1-q1',
                question: '“I smiled when I saw my friend.” — What kind of sentence is this?',
                options: ['Simple', 'Compound', 'Complex'],
                answer: 'Complex',
                why: '“When I saw my friend” depends on “I smiled”.',
              },
              {
                id: 'b3-s1-q2',
                question: '“Riya sings, and Rahul dances.” — What kind of sentence is this?',
                options: ['Simple', 'Compound', 'Complex'],
                answer: 'Compound',
                why: 'Two complete ideas are joined with “and”.',
              },
            ],
          },
        ],
      },
      {
        code: '10.2',
        title: 'Sentence Rearrangement',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at these jumbled words: “Apple / an / eating / is / Riya.”',
              'They are NOT in the correct order.',
              'Correct sentence: “Riya is eating an apple.”',
            ],
          },
          {
            title: 'Screen 2 – Basic Sentence Structure',
            visualId: 'b3-svo-blocks',
            visualCaption: 'Most English statements follow Subject → Verb → Object order.',
            examples: [
              'Riya reads books.',
              'Rahul plays cricket.',
              'Birds eat seeds.',
              'Mom cooks food.',
            ],
          },
          {
            title: 'Screen 3 – Identify Sentence Parts',
            paragraphs: ['Example: “The boy kicks the ball.”'],
            bullets: [
              'Subject (who/what): The boy',
              'Verb (action): kicks',
              'Object (receives action): the ball',
            ],
          },
          {
            title: 'Screen 4 – Word Order Rules',
            rules: [
              { title: 'Rule 1: Subject usually comes before the verb', items: ['Correct: Riya sings.'] },
              { title: 'Rule 2: Object usually comes after the verb', items: ['Correct: He reads a book.'] },
              { title: 'Rule 3: Adjectives usually come before nouns', items: ['Correct: A beautiful flower.'] },
              { title: 'Rule 4: Helping verbs come before the subject in questions', items: ['Correct: Are you playing?'] },
            ],
          },
          {
            title: 'Screen 5 – Rearrange the Words',
            examples: [
              'school / go / I / to → I go to school.',
              'playing / children / are / the → The children are playing.',
              'beautiful / is / flower / the → The flower is beautiful.',
              'reads / every day / she → She reads every day.',
            ],
          },
          {
            title: 'Screen 6 – Rearrange Questions',
            examples: [
              'you / are / happy? → Are you happy?',
              'where / live / you / do? → Where do you live?',
              'playing / they / are? → Are they playing?',
            ],
          },
          {
            title: 'Screen 7 – Build Your Own Sentence',
            paragraphs: ['Pick the clearest word order for each set of sentence cards:'],
            interactive: [
              {
                id: 'b3-s2-q1',
                question: 'Cards: [a red ball] [quickly] [kicked] [The boy] [in the park]',
                options: [
                  'The boy kicked a red ball quickly in the park.',
                  'Quickly the boy a red ball in the park kicked.',
                ],
                answer: 'The boy kicked a red ball quickly in the park.',
                why: 'Subject → Verb → Object → Manner → Place sounds clear and natural.',
              },
              {
                id: 'b3-s2-q2',
                question: 'Cards: [every morning] [reads] [Riya] [interesting stories]',
                options: [
                  'Reads Riya interesting stories every morning.',
                  'Riya reads interesting stories every morning.',
                ],
                answer: 'Riya reads interesting stories every morning.',
                why: 'Start with Subject (“Riya”), then Verb (“reads”), Object, and Time.',
              },
            ],
          },
        ],
      },
    ],
  },

  'subject-predicate': {
    subtopics: [
      {
        code: '11.1',
        title: 'Simple and Complete Subject',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Read this sentence: “The little boy is playing football.”',
              'Who is playing football? → “The little boy.”',
              'The person or thing we talk about in a sentence is called the Subject.',
            ],
          },
          {
            title: 'Screen 2 – What Is a Subject?',
            paragraphs: ['The subject tells us who or what the sentence is about. Ask WHO or WHAT before the verb.'],
            examples: [
              'Riya sings. (Who sings? Riya.)',
              'Birds fly. (What flies? Birds.)',
              'The dog barks.',
              'My teacher is kind.',
            ],
          },
          {
            title: 'Screen 3 – Simple Subject',
            paragraphs: ['The simple subject is the ONE main word (noun or pronoun) in the subject part.'],
            examples: [
              'The little boy is running. → Simple Subject: boy',
              'My beautiful sister sings. → Simple Subject: sister',
              'The small brown dog is sleeping. → Simple Subject: dog',
            ],
          },
          {
            title: 'Screen 4 – Complete Subject',
            paragraphs: ['The complete subject includes the simple subject AND all the words that describe it.'],
            examples: [
              'The little boy is running. → Complete Subject: The little boy',
              'My beautiful sister sings. → Complete Subject: My beautiful sister',
              'The small brown dog is sleeping. → Complete Subject: The small brown dog',
            ],
          },
          {
            title: 'Screen 5 – Understand the Difference',
            table: {
              headers: ['Sentence', 'Simple Subject', 'Complete Subject'],
              rows: [
                ['The tall boy runs.', 'boy', 'The tall boy'],
                ['My little sister smiles.', 'sister', 'My little sister'],
                ['The black cat sleeps.', 'cat', 'The black cat'],
              ],
            },
          },
          {
            title: 'Screen 6 – Finding the Subject',
            paragraphs: [
              'Ask WHO or WHAT before the verb.',
              'Example: “The children are playing outside.” Who are playing? The children.',
            ],
            bullets: ['Simple Subject: children', 'Complete Subject: The children'],
          },
        ],
      },
      {
        code: '11.2',
        title: 'Simple and Complete Predicate',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Read: “The little boy is playing football.”',
              '“The little boy” is the subject. What is the boy doing? → “is playing football.”',
              'This part is called the Predicate.',
            ],
          },
          {
            title: 'Screen 2 – What Is a Predicate?',
            paragraphs: ['The predicate tells us something about the subject. It contains a verb and may include other information.'],
            examples: [
              'Riya sings beautifully.',
              'Birds fly in the sky.',
              'My father drives a car.',
              'The baby is sleeping.',
            ],
          },
          {
            title: 'Screen 3 – Simple Predicate',
            paragraphs: ['The simple predicate is the main verb or verb phrase that tells us what the subject does or is.'],
            examples: [
              'The boy plays football. → Simple Predicate: plays',
              'She is reading a book. → Simple Predicate: is reading',
              'The birds are flying. → Simple Predicate: are flying',
            ],
          },
          {
            title: 'Screen 4 – Complete Predicate',
            paragraphs: ['The complete predicate includes the verb AND all the words that tell us about the subject.'],
            examples: [
              'The boy plays football. → Complete Predicate: plays football',
              'She is reading a book. → Complete Predicate: is reading a book',
              'The birds are flying in the sky. → Complete Predicate: are flying in the sky',
            ],
          },
          {
            title: 'Screen 5 – Understand the Difference',
            table: {
              headers: ['Sentence', 'Simple Predicate', 'Complete Predicate'],
              rows: [
                ['Riya sings beautifully.', 'sings', 'sings beautifully'],
                ['The boy plays cricket.', 'plays', 'plays cricket'],
                ['My father drives a car.', 'drives', 'drives a car'],
              ],
            },
          },
          {
            title: 'Screen 6 – Subject and Predicate Together',
            visualId: 'b3-subj-pred',
            visualCaption: 'Split every sentence into two colour-coded blocks: Complete Subject | Complete Predicate, and spot the Simple word inside each.',
            bullets: [
              'Sentence: The little girl is dancing on the stage.',
              'Complete Subject: The little girl (Simple: girl)',
              'Complete Predicate: is dancing on the stage (Simple: is dancing)',
            ],
          },
          {
            title: 'Screen 7 – Sentence Analysis Practice',
            interactive: [
              {
                id: 'b3-sp-q1',
                question: 'In “The friendly golden dog barked loudly”, what is the SIMPLE subject?',
                options: ['The friendly golden dog', 'dog', 'barked'],
                answer: 'dog',
                why: 'Drop the describing words to leave only the main noun “dog”.',
              },
              {
                id: 'b3-sp-q2',
                question: 'In “Our class is visiting the museum today”, what is the SIMPLE predicate?',
                options: ['is visiting', 'is visiting the museum today', 'museum'],
                answer: 'is visiting',
                why: 'Keep the helping verb + main verb together: “is visiting”.',
              },
            ],
          },
        ],
      },
    ],
  },

  punctuation: {
    subtopics: [
      {
        code: '12.1',
        title: 'Apostrophe, Quotation Marks and Commas',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: [
              'Look at this sentence: “riya said i love english” — it is hard to read!',
              'Now look: Riya said, “I love English.”',
              'Punctuation marks make writing clear and meaningful.',
            ],
          },
          {
            title: 'Screen 2 – Apostrophe (’)',
            paragraphs: ['An apostrophe has two important uses:'],
            rules: [
              {
                title: 'Use 1: Showing ownership',
                items: ['Riya’s book', 'Rahul’s pencil', 'The dog’s tail'],
              },
              {
                title: 'Use 2: Showing missing letters in contractions',
                items: ['do not → don’t', 'cannot → can’t', 'I am → I’m', 'it is → it’s', 'they are → they’re'],
              },
            ],
          },
          {
            title: 'Screen 3 – Important Apostrophe Differences',
            table: {
              headers: ['Word', 'Meaning', 'Example'],
              rows: [
                ['Its', 'Shows ownership', 'The dog wagged its tail.'],
                ['It’s', 'Short for “it is” or “it has”', 'It’s a beautiful day.'],
                ['Your', 'Shows ownership', 'Your bag is nice.'],
                ['You’re', 'Short for “you are”', 'You’re my best friend.'],
              ],
            },
          },
          {
            title: 'Screen 4 – Quotation Marks (“ ”)',
            paragraphs: ['Quotation marks show the EXACT words spoken by someone.'],
            examples: [
              'Riya said, “I am happy.”',
              'Mom asked, “Are you hungry?”',
              'Rahul said, “Let’s play cricket.”',
            ],
          },
          {
            title: 'Screen 5 – Dialogue Punctuation',
            examples: [
              'Riya said, “Hello, Rahul!”',
              'Rahul replied, “Hello, Riya!”',
              'Mom asked, “Have you finished your homework?”',
            ],
            bullets: [
              'Use quotation marks around spoken words.',
              'Start a new paragraph when a new speaker talks.',
              'Use a comma to introduce direct speech statements.',
              'Keep punctuation inside the closing quotation mark.',
            ],
          },
          {
            title: 'Screen 6 – Commas (,)',
            paragraphs: ['Commas separate items and make sentences easier to read:'],
            rules: [
              { title: 'Use 1: In a list', items: ['I bought apples, bananas, oranges and grapes.'] },
              { title: 'Use 2: After introductory words', items: ['Yes, I will come.', 'Well, that is a good idea.'] },
              { title: 'Use 3: Before conjunctions joining two complete sentences', items: ['I was tired, but I finished my work.'] },
              { title: 'Use 4: Direct address', items: ['Rahul, please open the door.', 'Thank you, Mom.'] },
            ],
          },
          {
            title: 'Screen 7 – Visual Comparison',
            visualId: 'b3-punc-compare',
            visualCaption: 'Compare missing vs correct commas, quotation marks, and apostrophes.',
            table: {
              headers: ['Missing / Wrong', 'Correct'],
              rows: [
                ['Yes I will come.', 'Yes, I will come.'],
                ['Riya said, Hello!', 'Riya said, “Hello!”'],
                ['Its a sunny day.', 'It’s a sunny day.'],
              ],
            },
          },
        ],
      },
      {
        code: '12.2',
        title: 'Dialogue Writing and Paragraph Correction',
        screens: [
          {
            title: 'Screen 1 – Introduction',
            paragraphs: ['We use dialogue when two or more people talk to each other:'],
            examples: [
              'Riya: Hello, Rahul!',
              'Rahul: Hi, Riya! How are you?',
              'Riya: I am fine. Thank you.',
            ],
          },
          {
            title: 'Screen 2 – Rules of Dialogue Writing',
            bullets: [
              '1. Write the speaker’s name or use a clear dialogue format.',
              '2. Use quotation marks when writing direct speech in paragraph form.',
              '3. Start a new line when the speaker changes.',
              '4. Use correct punctuation.',
              '5. Keep sentences natural and easy to understand.',
            ],
          },
          {
            title: 'Screen 3 – Example Dialogue',
            visualId: 'b3-dialogue-scene',
            visualCaption: 'Friendly classroom conversation showing clear turn-taking and punctuation.',
            examples: [
              'Teacher: Good morning, students!',
              'Students: Good morning, teacher!',
              'Teacher: Did you complete your homework?',
              'Riya: Yes, teacher. I completed it.',
              'Teacher: Very good!',
            ],
          },
          {
            title: 'Screen 4 – Writing Your Own Dialogue',
            paragraphs: [
              'Situation: Two friends are discussing their favourite games.',
              'Try writing a short 4–6 line conversation in your notebook using these prompts:',
            ],
            bullets: [
              'What game do you like?',
              'Why do you like it?',
              'When do you play?',
              'Who do you play with?',
            ],
          },
          {
            title: 'Screen 5 – What Is Paragraph Correction?',
            paragraphs: ['A paragraph contains connected sentences about one topic. Check for mistakes in:'],
            bullets: ['Capital letters', 'Punctuation', 'Spelling', 'Grammar', 'Sentence structure'],
          },
          {
            title: 'Screen 6 – Example of Paragraph Correction',
            table: {
              headers: ['Incorrect Paragraph', 'Correct Paragraph'],
              rows: [
                [
                  'my name is riya i study in class five i like english my teacher is kind',
                  'My name is Riya. I study in Class Five. I like English. My teacher is kind.',
                ],
              ],
            },
            bullets: [
              '“My” begins with a capital letter.',
              '“Riya” is a name, so it begins with a capital letter.',
              'Full stops separate complete sentences.',
              '“English” begins with a capital letter.',
            ],
          },
          {
            title: 'Screen 7 – Step-by-Step Correction Method',
            bullets: [
              '1. Read the whole paragraph.',
              '2. Find missing capital letters.',
              '3. Check full stops and commas.',
              '4. Check spelling.',
              '5. Check grammar.',
              '6. Read the corrected paragraph again.',
            ],
          },
          {
            title: 'Screen 8 – Practice Paragraph',
            table: {
              headers: ['Incorrect', 'Correct'],
              rows: [
                [
                  'last sunday i went to the park with my brother we played football and ate ice cream it was a wonderful day',
                  'Last Sunday, I went to the park with my brother. We played football and ate ice cream. It was a wonderful day.',
                ],
              ],
            },
            remember: 'Capitalise sentence starts, days (“Sunday”), and “I”, and add a comma after “Last Sunday,” and full stops between complete sentences.',
          },
        ],
      },
    ],
  },
};
