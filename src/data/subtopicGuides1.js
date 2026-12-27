// Beginner-to-full-understanding progressive teaching guides (Lessons 1–6, 2 subtopics each)
export const SUBTOPIC_GUIDES_1 = {
  noun: [
    {
      intro: 'Every person, place, animal, thing or idea has a name — that naming word is a noun. Before choosing words like “many” or “much”, we first check if a noun can be counted.',
      basic: 'Think of crayons and water. You can count crayons (one crayon, two crayons), so they are countable. You cannot count water drop by drop (one water? No!), so it is uncountable.',
      howItWorks: 'Countable nouns change shape to show more than one (book → books). Uncountable nouns stay in one form only and are measured with containers or units (a glass of water, a piece of advice).',
      rules: [
        'Use a, an, numbers, many, a few and several with countable nouns.',
        'Use much, a little, some and plenty of with uncountable nouns.',
        'NEVER add -s or “a/an” to uncountable nouns (*advices, *luggages, *homeworks).',
        'To count an uncountable noun, add a unit: a piece of advice, two loaves of bread, three glasses of milk.',
      ],
      types: [
        { name: 'Countable (Individual items)', desc: 'Can be singular or plural.', ex: 'a mango / four mangoes' },
        { name: 'Liquids & Powders', desc: 'Flow or come in tiny grains.', ex: 'water, milk, rice, flour, salt' },
        { name: 'Materials & Groups', desc: 'Things made of one mass.', ex: 'furniture, luggage, jewellery, paper' },
        { name: 'Abstract Ideas (usually uncountable)', desc: 'Feelings and advice you cannot hold.', ex: 'advice, news, homework, honesty' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'I brought ', clue: 'three apples', after: ' in my lunchbox.' },
        { level: 'Easy', before: 'Please pour ', clue: 'some cold water', after: ' into my cup.' },
        { level: 'Medium', before: 'There are only ', clue: 'a few chairs', after: ' left in the hall.' },
        { level: 'Medium', before: 'We do not have ', clue: 'much sugar', after: ' for the cake.' },
        { level: 'Challenge', before: 'Grandfather shared ', clue: 'two pieces of wise advice', after: ' with us.' },
        { level: 'Challenge', before: 'All our ', clue: 'luggage is', after: ' packed neatly by the front door.' },
      ],
      realLife: [
        { setting: 'At the Grocery Shop', line: '“Mum, should I buy a few oranges and a little honey?”' },
        { setting: 'At School', line: '“Miss Tan gave us some helpful homework advice today.”' },
      ],
      confusion: {
        title: 'Why is “news” singular when it ends in -s?',
        note: '“News” looks plural because of the letter s, just like “Maths”. It is always uncountable and takes “is” (“The news is exciting!”), never “are”.',
      },
      visualCaption: 'Notice how Countable nouns show exact numbers (3 mangoes) while Uncountable nouns use much/a little and never take -s.',
    },
    {
      intro: 'Most nouns simply add -s for plural (cat → cats). However, English has special plural spellings and possessive forms that show who owns something.',
      basic: 'If one girl owns a bag, we write “the girl’s bag”. If many boys share a locker room, we write “the boys’ locker room”.',
      howItWorks: 'The apostrophe (’) points directly at the owner. First spell the owner word (singular or plural), THEN place the apostrophe correctly.',
      rules: [
        'Nouns ending in -f / -fe often change to -ves: loaf → loaves, shelf → shelves, knife → knives, wolf → wolves.',
        'Some nouns stay identical in singular and plural: one sheep / five sheep, one deer / three deer, aircraft.',
        'Singular owner → add ’s (Ravi’s bat, the teacher’s desk).',
        'Plural ending in -s → add ’ only (girls’ shoes). Irregular plural without -s → add ’s (children’s books, men’s hats).',
      ],
      types: [
        { name: '-f / -fe → -ves', desc: 'Swap the ending letter sound.', ex: 'loaf → loaves · wife → wives' },
        { name: 'Irregular Plurals', desc: 'Change spelling completely.', ex: 'child → children · ox → oxen · goose → geese' },
        { name: 'Unchanged Plurals', desc: 'Exact same word for 1 or many.', ex: 'sheep · deer · aircraft · series' },
        { name: 'Possessive Nouns', desc: 'Show who owns an object.', ex: 'cat’s tail · boys’ club · children’s park' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'That is ', clue: 'Maya’s', after: ' purple water bottle.' },
        { level: 'Easy', before: 'Please put these books on the top ', clue: 'shelves', after: '.' },
        { level: 'Medium', before: 'Five white ', clue: 'sheep', after: ' grazed near the wooden fence.' },
        { level: 'Medium', before: 'The ', clue: 'boys’', after: ' jerseys were hung inside the hall.' },
        { level: 'Challenge', before: 'All the ', clue: 'children’s', after: ' drawings brightened the corridor.' },
        { level: 'Challenge', before: 'We saw two farmers guiding four strong ', clue: 'oxen', after: '.' },
      ],
      realLife: [
        { setting: 'In the Kitchen', line: '“Dad, please slice two loaves of bread using clean knives.”' },
        { setting: 'At the Playground', line: '“Leave your backpacks outside the girls’ changing room.”' },
      ],
      confusion: {
        title: 'Plural (-s) vs Possessive (’s)',
        note: '“Three cats” means more than one cat (no apostrophe!). “The cat’s bowl” means the bowl belonging to one cat (needs apostrophe!).',
      },
      visualCaption: 'Compare the four boxes: special -ves spellings, unchanged animal plurals, singular ’s, and plural s’ / children’s.',
    },
  ],

  pronoun: [
    {
      intro: 'Pronouns replace nouns so we do not repeat names. Sometimes a person does an action to themselves (reflexive), and sometimes we ask a question using a pronoun (interrogative).',
      basic: 'Instead of saying “Amir taught Amir to swim”, we say “Amir taught himself to swim”. And to ask who owns a pen, we say “Whose pen is this?”',
      howItWorks: 'Reflexive pronouns reflect the action back onto the subject like a mirror. Interrogative pronouns sit at the front of a question to replace the unknown person, thing or owner.',
      rules: [
        'Reflexive endings: use -self for one person (myself, himself, herself, itself, yourself) and -selves for more than one (ourselves, yourselves, themselves).',
        'Never say *hisself or *theirselves — always use “himself” and “themselves”.',
        'Use “who” for the doer, “whom” after prepositions (To whom…), and “whose” to ask about ownership.',
        'Use “which” when choosing from a small, known set; use “what” for open questions.',
      ],
      types: [
        { name: 'Reflexive (Singular)', desc: 'One person acts on self.', ex: 'myself · yourself · himself · herself · itself' },
        { name: 'Reflexive (Plural)', desc: 'Two or more act on selves.', ex: 'ourselves · yourselves · themselves' },
        { name: 'Who / Whom / Whose', desc: 'People & ownership questions.', ex: 'Who knocked? · Whose bag is that?' },
        { name: 'Which / What', desc: 'Choice vs general questions.', ex: 'Which apple? · What is your hobby?' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'I tied my shoelaces by ', clue: 'myself', after: '.' },
        { level: 'Easy', before: '', clue: 'Who', after: ' is standing near the library gate?' },
        { level: 'Medium', before: 'The kitten cleaned ', clue: 'itself', after: ' after drinking milk.' },
        { level: 'Medium', before: '', clue: 'Whose', after: ' red cap is lying on the bench?' },
        { level: 'Challenge', before: 'The twins built the cardboard castle by ', clue: 'themselves', after: '.' },
        { level: 'Challenge', before: '', clue: 'Which', after: ' of these three science kits would you like?' },
      ],
      realLife: [
        { setting: 'At Home', line: '“We packed all our picnic snacks by ourselves, Mum!”' },
        { setting: 'In Class', line: '“Whose blue ruler fell beside my desk?”' },
      ],
      confusion: {
        title: 'Whose vs Who’s',
        note: '“Whose” asks who owns something (“Whose coat is this?”). “Who’s” is a short form of “who is” (“Who’s knocking?”). Test by saying “who is” aloud!',
      },
      visualCaption: 'Notice how reflexive pronouns (-self/-selves) bounce the action back, while interrogative pronouns open questions.',
    },
    {
      intro: 'Relative pronouns are joining pronouns that glue two short sentences together without repeating a noun. The three most important ones are who, which and that.',
      basic: 'Two choppy lines: “I know a girl. She paints well.” Joined smoothly: “I know a girl who paints well.”',
      howItWorks: 'Look at the noun sitting RIGHT BEFORE the blank. That noun decides whether to use “who” (person), “which” (animal or thing), or “that” (either).',
      rules: [
        'Use “who” ONLY for people (the teacher who, the boy who, the doctor who).',
        'Use “which” for animals and non-living things (the book which, the puppy which).',
        'Use “that” for either people or things in everyday defining clauses.',
        'Place the relative clause immediately after the noun it describes so the meaning stays crystal clear.',
      ],
      types: [
        { name: 'who', desc: 'Connects information about a person.', ex: 'The runner who won waved.' },
        { name: 'which', desc: 'Connects information about a thing or animal.', ex: 'The kite which broke fell.' },
        { name: 'that', desc: 'Flexible connector for people or things.', ex: 'The hat that fits best is blue.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'The man ', clue: 'who', after: ' drives our bus is cheerful.' },
        { level: 'Easy', before: 'This is the pencil ', clue: 'which', after: ' I found yesterday.' },
        { level: 'Medium', before: 'The puppy ', clue: 'that', after: ' barked loudly is very playful.' },
        { level: 'Medium', before: 'My friend ', clue: 'who', after: ' lives upstairs loves origami.' },
        { level: 'Challenge', before: 'The clock ', clue: 'which hangs above the door', after: ' chimes every hour.' },
        { level: 'Challenge', before: 'We cheered for the singer ', clue: 'who forgot nothing on stage', after: '.' },
      ],
      realLife: [
        { setting: 'Talking About Friends', line: '“That is the classmate who lent me her raincoat.”' },
        { setting: 'At the Library', line: '“Here is the adventure story which I recommended!”' },
      ],
      confusion: {
        title: 'Never write “the boy which”!',
        note: 'People always take “who” (or “that”). Save “which” strictly for objects, places and animals.',
      },
      visualCaption: 'Match the noun right before the link: People → WHO · Things/Animals → WHICH · Either → THAT.',
    },
  ],

  verb: [
    {
      intro: 'Every verb shows an action or state. Now we look closely at whether a verb passes its action onto an object (transitive) or finishes completely by itself (intransitive).',
      basic: 'Compare “Siti kicked the ball” and “The baby slept”. “Kicked” needs an object (the ball), while “slept” makes total sense all alone!',
      howItWorks: 'Say the verb and immediately ask “WHAT?” or “WHOM?”. If a noun in the sentence answers that question, the verb is transitive. If nothing answers it, the verb is intransitive.',
      rules: [
        'Transitive verbs ALWAYS have a direct object (a noun or pronoun receiving the action).',
        'Intransitive verbs have NO direct object — adverbs like “loudly” or “at home” are NOT objects!',
        'Some verbs can be BOTH depending on the sentence: “He opened the gate.” (T) vs “The gate opened.” (I).',
      ],
      types: [
        { name: 'Transitive (T)', desc: 'Action passes onto an object.', ex: 'Ben painted a flower. (painted WHAT? a flower)' },
        { name: 'Intransitive (I)', desc: 'Action stops with the doer.', ex: 'Ben laughed happily. (no object!)' },
        { name: 'Dual-Use Verbs', desc: 'Work either way by context.', ex: 'open, close, run, ring, stop' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Riya ', clue: 'ate a sweet mango', after: '. (Transitive)' },
        { level: 'Easy', before: 'The tiny frog ', clue: 'jumped', after: '. (Intransitive)' },
        { level: 'Medium', before: 'Uncle Tan ', clue: 'repaired the leaky tap', after: '. (Transitive)' },
        { level: 'Medium', before: 'The bright stars ', clue: 'twinkled brightly', after: '. (Intransitive — brightly is an adverb!)' },
        { level: 'Challenge', before: 'The teacher ', clue: 'rang the bronze bell', after: '. (Transitive)' },
        { level: 'Challenge', before: 'The bronze bell ', clue: 'rang at noon', after: '. (Intransitive)' },
      ],
      realLife: [
        { setting: 'In Art Class', line: '“Maya sketched a dragon (T), then everyone smiled (I).”' },
        { setting: 'At Home', line: '“Please close the window (T) before the wind blows loudly (I).”' },
      ],
      confusion: {
        title: 'Adverbs and Place Phrases Are NOT Objects',
        note: 'In “She ran quickly in the park”, neither “quickly” (how) nor “in the park” (where) answers “ran WHAT?”. So “ran” is intransitive here!',
      },
      visualCaption: 'Use the WHAT? test shown above: if a noun receives the action, it is Transitive; if not, it is Intransitive.',
    },
    {
      intro: 'Subject-Verb Agreement simply means the subject and verb must match like matching socks: one subject takes a singular verb, and many subjects take a plural verb.',
      basic: 'Say “The duck swims” (1 duck → verb adds -s) and “The ducks swim” (many ducks → no -s). Only ONE -s is shared between the pair!',
      howToUse: 'First cross out extra phrases like “of apples” or “in the garden” to find the TRUE subject, then match the verb.',
      howItWorks: 'In the present tense, singular subjects take verbs ending in -s (or is/has/was), while plural subjects drop the -s (or use are/have/were).',
      rules: [
        'One subject → verb adds -s (He reads / The bus stops). Plural subject → no -s (They read / Buses stop).',
        'Words like each, every, everyone, everybody, someone and nobody are ALWAYS singular.',
        'Ignore phrases between subject and verb: “The box of red marbles IS heavy.” (Subject = box!).',
        'Two subjects joined by “and” take a plural verb: “Ravi and Mei play chess.”',
      ],
      types: [
        { name: 'Singular Match', desc: '1 person/thing + verb with -s / is / has.', ex: 'The bird sings clearly.' },
        { name: 'Plural Match', desc: '2+ people/things + base verb / are / have.', ex: 'The birds sing clearly.' },
        { name: 'Indefinite Singulars', desc: 'Always count one at a time.', ex: 'Everyone has a workbook.' },
        { name: 'Prepositional Trap', desc: 'Skip “of…” words to spot the real head noun.', ex: 'The bunch of grapes IS fresh.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'My brother ', clue: 'walks', after: ' to school every morning.' },
        { level: 'Easy', before: 'The pupils ', clue: 'clean', after: ' their desks before dismissal.' },
        { level: 'Medium', before: 'Everyone in the hall ', clue: 'stands', after: ' politely for assembly.' },
        { level: 'Medium', before: 'Each contestant ', clue: 'receives', after: ' a participation badge.' },
        { level: 'Challenge', before: 'The basket of juicy pears ', clue: 'is', after: ' sitting on the counter.' },
        { level: 'Challenge', before: 'Neither rain nor mud ', clue: 'stops', after: ' the determined scouts.' },
      ],
      realLife: [
        { setting: 'In the Classroom', line: '“Each of my friends brings a story card on Friday.”' },
        { setting: 'At the Fruit Stall', line: '“This crate of fresh mangoes costs twelve dollars.”' },
      ],
      confusion: {
        title: 'Do NOT match the verb to the nearest noun!',
        note: 'In “The tray of biscuits IS warm”, the noun “biscuits” sits right beside the verb, but the tray is the true subject — so use “is”!',
      },
      visualCaption: 'Check the three golden rules: 1 subject adds -s, Each/Everyone is always singular, and skip “of…” phrases.',
    },
  ],

  adjective: [
    {
      intro: 'Adjectives do more than describe one object — they help us compare two objects or find the champion among three or more using Degrees of Comparison.',
      basic: 'One trophy is “tall”. Comparing two trophies: “taller than”. Picking the winner out of three: “the tallest”.',
      howItWorks: 'Count how many items you are comparing. Short words (1 syllable) add -er / -est. Longer words (2+ syllables like exciting) use more / most instead.',
      rules: [
        'Positive (1 item): no comparison — or equal comparison using “as + adjective + as”.',
        'Comparative (2 items): short word + -er OR more + long word, followed by “than”.',
        'Superlative (3+ items): “the” + short word + -est OR “the most” + long word.',
        'NEVER double up: say “taller”, NOT *more taller; say “best”, NOT *most best!',
      ],
      types: [
        { name: 'Short (-er / -est)', desc: '1-syllable words & some -y words.', ex: 'fast → faster → fastest · happy → happier → happiest' },
        { name: 'Long (more / most)', desc: 'Words with 2–3+ syllables.', ex: 'careful → more careful → most careful' },
        { name: 'Double Consonant', desc: 'Short vowel + 1 consonant doubles.', ex: 'big → bigger → biggest · hot → hotter → hottest' },
        { name: 'Irregulars', desc: 'Completely different words!', ex: 'good/better/best · bad/worse/worst · far/farther/farthest' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'This wooden chair is ', clue: 'sturdy', after: '. (Positive)' },
        { level: 'Easy', before: 'My kite flew ', clue: 'higher than', after: ' Dev’s kite. (Comparative)' },
        { level: 'Medium', before: 'Siti is the ', clue: 'tallest', after: ' player on the netball team. (Superlative)' },
        { level: 'Medium', before: 'That puzzle is ', clue: 'more challenging', after: ' than the first one.' },
        { level: 'Challenge', before: 'Today’s thunderstorm was the ', clue: 'worst', after: ' of the whole year.' },
        { level: 'Challenge', before: 'This scarf is ', clue: 'as soft as', after: ' a fluffy cloud.' },
      ],
      realLife: [
        { setting: 'At Sports Day', line: '“Our relay team ran faster than last year and won the biggest trophy!”' },
        { setting: 'Reviewing a Book', line: '“It is the most exciting mystery I have ever read.”' },
      ],
      confusion: {
        title: 'Irregulars never take -er or -est!',
        note: 'Never write *gooder, *goodest, *badder or *baddest. Memorise: good → better → best, and bad → worse → worst.',
      },
      visualCaption: 'Count the items first: 1 = Positive, 2 = Comparative (-er/more + than), 3+ = Superlative (the + -est/most).',
    },
    {
      intro: 'Have you ever noticed why “a lovely small blue box” sounds right, while “a blue small lovely box” sounds strange? English arranges multiple adjectives in a natural order.',
      basic: 'Always put what you THINK (opinion: lovely, neat) near the front, and what it is MADE OF (material: wooden, silk) right next to the noun.',
      howItWorks: 'As you move towards the noun, descriptions go from general personal opinions to permanent physical facts like colour and material.',
      rules: [
        '1st: Number / Quantity (two, several, a few).',
        '2nd: Opinion (lovely, brave, neat, delicious).',
        '3rd: Size & Shape (tiny, tall, round, square).',
        '4th: Colour → Material + Noun (red, golden → wooden, leather, cotton).',
      ],
      types: [
        { name: 'Opinion', desc: 'What you feel/think about it.', ex: 'pretty, lovely, smart, tasty' },
        { name: 'Size / Shape', desc: 'How big or what outline.', ex: 'small, giant, round, flat' },
        { name: 'Colour', desc: 'Shade or tint.', ex: 'blue, golden, bright red' },
        { name: 'Material', desc: 'Substance it is made from.', ex: 'wooden, plastic, silk, leather' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'I saw a ', clue: 'cute small', after: ' puppy.' },
        { level: 'Easy', before: 'She wore a ', clue: 'bright red', after: ' ribbon.' },
        { level: 'Medium', before: 'Dad bought a ', clue: 'small round white', after: ' clock.' },
        { level: 'Medium', before: 'Aunt Mei poured tea from a ', clue: 'lovely blue porcelain', after: ' teapot.' },
        { level: 'Challenge', before: 'We packed ', clue: 'two sturdy green plastic', after: ' crates.' },
        { level: 'Challenge', before: 'He admired an ', clue: 'amazing giant wooden', after: ' sailing ship.' },
      ],
      realLife: [
        { setting: 'Lost & Found', line: '“I lost a small brown leather wallet near the canteen.”' },
        { setting: 'Describing a Gift', line: '“Thank you for this lovely round silver photo frame!”' },
      ],
      confusion: {
        title: 'Opinion vs Fact Adjectives',
        note: '“Lovely” is an opinion (people can disagree). “Wooden” is a fact (everyone agrees). Opinions ALWAYS come before facts!',
      },
      visualCaption: 'Read left to right: 1. Opinion → 2. Size/Shape → 3. Colour → 4. Material right before the noun.',
    },
  ],

  adverb: [
    {
      intro: 'Adverbs tell us more about actions. Adverbs of frequency specifically answer “HOW OFTEN?” someone does something — from every single time to not even once.',
      basic: 'Think of a percentage bar: “always” is 100% (every day), “often” is most days, “sometimes” is now and then, and “never” is 0%!',
      howItWorks: 'By adding one frequency word, a plain habit sentence (“I walk to school”) immediately becomes exact (“I usually walk to school”).',
      rules: [
        'always (100%) → usually (85%) → often (70%) → sometimes (40%) → rarely (15%) → never (0%).',
        '“Never” is already negative — do NOT pair it with “not” or “didn’t” (*didn’t never ❌).',
        'Match the frequency word to the clue in the sentence (“every single morning” → always).',
      ],
      types: [
        { name: 'Always / Usually', desc: 'Happens all or most of the time.', ex: 'I always wear my seat belt.' },
        { name: 'Often', desc: 'Happens many times.', ex: 'Grandpa often waters his plants.' },
        { name: 'Sometimes', desc: 'Happens occasionally.', ex: 'We sometimes bake cookies.' },
        { name: 'Rarely / Never', desc: 'Almost never or zero times.', ex: 'She is never rude to elders.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'I ', clue: 'always', after: ' brush my teeth before bed.' },
        { level: 'Easy', before: 'My dog ', clue: 'never', after: ' eats spicy chillies.' },
        { level: 'Medium', before: 'Our class ', clue: 'usually', after: ' lines up quietly at 7:20 a.m.' },
        { level: 'Medium', before: 'Amir ', clue: 'often', after: ' borrows mystery books from the library.' },
        { level: 'Challenge', before: 'On rainy weekends, we ', clue: 'sometimes', after: ' play board games indoors.' },
        { level: 'Challenge', before: 'He ', clue: 'rarely', after: ' forgets to pack his pencil case.' },
      ],
      realLife: [
        { setting: 'Talking About Routines', line: '“I usually cycle on Sundays, and I never skip breakfast.”' },
        { setting: 'School Report', line: '“Maya always greets teachers politely and often helps classmates.”' },
      ],
      confusion: {
        title: 'Double Negatives with “Never”',
        note: 'Never write “She didn’t never lose her keys.” That sounds like two negatives cancelling out. Just write “She never lost her keys.”',
      },
      visualCaption: 'Follow the percentage scale from left to right: Always (100%) down to Never (0%).',
    },
    {
      intro: 'Even if you pick the right adverb, putting it in the wrong place makes a sentence sound bumpy. Here are three easy placement rules to sound completely natural.',
      basic: 'Compare “Siti visits often her aunt” (bumpy!) with “Siti often visits her aunt” (smooth!).',
      howItWorks: 'Check what kind of verb you have. Main action verbs put frequency adverbs IN FRONT of them. “Be” verbs (am, is, are, was, were) put frequency adverbs AFTER them.',
      rules: [
        'Rule 1 (Main Verb): Subject + Frequency Adverb + Main Verb (“Ben often reads”).',
        'Rule 2 (“Be” Verb): Subject + am/is/are/was/were + Frequency Adverb (“Noah is always early”).',
        'Rule 3 (End Order): When several adverbs appear at the end, put Manner (how) → Place (where) → Time (when).',
      ],
      types: [
        { name: 'Before Main Verb', desc: 'Action verbs like walk, read, eat.', ex: 'She usually eats fruit.' },
        { name: 'After “Be” Verb', desc: 'Linking verbs am/is/are/was/were.', ex: 'They are never noisy.' },
        { name: 'Manner → Place → Time', desc: 'Order at the end of a clause.', ex: 'sang sweetly | on stage | yesterday' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Ravi ', clue: 'always helps', after: ' his younger sister.' },
        { level: 'Easy', before: 'My hands ', clue: 'are always', after: ' clean before meals.' },
        { level: 'Medium', before: 'Do you ', clue: 'often walk', after: ' through the botanical garden?' },
        { level: 'Medium', before: 'The baby slept ', clue: 'peacefully in the cot', after: '.' },
        { level: 'Challenge', before: 'The choir sang ', clue: 'sweetly on stage yesterday', after: '.' },
        { level: 'Challenge', before: 'We played ', clue: 'happily outdoors last Sunday', after: '.' },
      ],
      realLife: [
        { setting: 'Describing a Concert', line: '“The violinists played softly in the hall last night.”' },
        { setting: 'About a Friend', line: '“Priya is always cheerful and often shares her notes.”' },
      ],
      confusion: {
        title: 'Do NOT put time before manner at the end!',
        note: 'Say “They played happily outside yesterday” (How → Where → When), NOT *played yesterday happily outside.',
      },
      visualCaption: 'Check the three spots: BEFORE main verbs, AFTER am/is/are, and Manner → Place → Time at the end.',
    },
  ],

  articles: [
    {
      intro: 'Many students only look at the first LETTER of a word to choose “a” or “an”. At Class 5 level, you must listen to the first SPOKEN SOUND — and know fixed expressions that take “the”.',
      basic: 'Say “hour” aloud: the “h” is silent, so it sounds like “our” → “an hour”. Say “uniform” aloud: it sounds like “yoo-niform” → “a uniform”!',
      howItWorks: 'Vowels are sounds (a, e, i, o, u), not just letters. And “the” appears in special expressions like musical instruments, rivers, oceans and superlatives.',
      rules: [
        'Silent “h” starts with a vowel sound → use “an”: an hour, an honest boy, an heir, an honour.',
        'Letters “u/eu/o” making consonant sounds (“yoo” or “w”) → use “a”: a university, a uniform, a European, a one-dollar coin.',
        'Abbreviation sound rule: an x-ray (“ex”), an SMS (“es”) start with vowel sounds!',
        'Fixed “the” uses: play the piano, tell the truth, in the morning, the tallest, the Singapore River.',
      ],
      types: [
        { name: 'an + Silent h / Vowel Sound', desc: 'Listen, don’t just look!', ex: 'an hour · an honest girl · an x-ray' },
        { name: 'a + “yoo” / “w” Sound', desc: 'Vowel letter, consonant sound.', ex: 'a university · a one-way road' },
        { name: 'the + Specific / Fixed', desc: 'Instruments, rivers & expressions.', ex: 'the flute · the Pacific · the truth' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'We waited for ', clue: 'an hour', after: ' at the bus stop.' },
        { level: 'Easy', before: 'She wore ', clue: 'a neat uniform', after: ' to assembly.' },
        { level: 'Medium', before: 'Dad paid with ', clue: 'a one-dollar', after: ' coin.' },
        { level: 'Medium', before: 'The doctor checked ', clue: 'an x-ray', after: ' of Ben’s wrist.' },
        { level: 'Challenge', before: 'My cousin hopes to enter ', clue: 'a European university', after: '.' },
        { level: 'Challenge', before: 'Mei plays ', clue: 'the violin', after: ' near ', clue2: 'the Singapore River' },
      ].map((ex) =>
        ex.clue2 ? { level: ex.level, before: ex.before, clue: `${ex.clue} near ${ex.clue2}`, after: '.' } : ex
      ),
      realLife: [
        { setting: 'At the Clinic', line: '“After an hour, the nurse showed us an x-ray image.”' },
        { setting: 'Music Lesson', line: '“Always tell the truth and practise the piano daily.”' },
      ],
      confusion: {
        title: 'U-words: “an umbrella” vs “a university”',
        note: '“Umbrella” sounds like “uh” (vowel sound → an). “University” sounds like “yoo” (consonant sound → a). Always say it out loud!',
      },
      visualCaption: 'Compare spoken sounds, NOT just first letters: silent “h” takes AN, “yoo/w” takes A, and instruments/rivers take THE.',
    },
    {
      intro: 'Sometimes the BEST article is NO article at all! This is called the “zero article” (∅). Knowing when to leave out “a”, “an” or “the” prevents common mistakes.',
      basic: 'Say “I play badminton” (not “the badminton”), “We eat breakfast” (not “the breakfast”), and “I like Science” (not “the Science”).',
      howItWorks: 'When we talk about whole categories, everyday routines, sports, subjects or languages in general, we do NOT point to one specific item — so no article is needed.',
      rules: [
        'NO article before sports and games: football, badminton, chess, tennis.',
        'NO article before everyday meals: breakfast, lunch, dinner (unless describing ONE specific meal).',
        'NO article before languages & school subjects: English, Mandarin, Science, Mathematics.',
        'NO article before general plurals/uncountables: Dolphins are clever. Water is essential.',
      ],
      types: [
        { name: 'Sports & Games', desc: 'No “the” before sports.', ex: 'play badminton · love chess' },
        { name: 'Daily Meals', desc: 'Routines use zero article.', ex: 'eat breakfast · cook dinner' },
        { name: 'Subjects & Languages', desc: 'Academic & spoken names.', ex: 'study Maths · speak Tamil' },
        { name: 'General Ideas / Places', desc: 'Speaking in general.', ex: 'Honesty matters · go to school' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'We usually eat ', clue: 'breakfast', after: ' at 6:45 a.m.' },
        { level: 'Easy', before: 'Ravi loves playing ', clue: 'football', after: ' with his cousins.' },
        { level: 'Medium', before: 'My favourite school subject is ', clue: 'Science', after: '.' },
        { level: 'Medium', before: 'Everyone in the group speaks ', clue: 'English', after: ' clearly.' },
        { level: 'Challenge', before: '', clue: 'Dolphins', after: ' are intelligent sea animals.' },
        { level: 'Challenge', before: 'After recovering, Amir returned to ', clue: 'school', after: ' (to study).' },
      ],
      realLife: [
        { setting: 'Talking About Hobbies', line: '“I play tennis on Saturdays and practise the guitar on Sundays.”' },
        { setting: 'At the Canteen', line: '“After Maths, we have lunch together.”' },
      ],
      confusion: {
        title: '“go to school” vs “visit the school”',
        note: 'No article means going for its normal purpose (studying at school). Add “the” only when referring to a specific building (“Mum visited the school today”).',
      },
      visualCaption: 'Notice all three zero-article zones: meals & sports, subjects & languages, and general uncountable/abstract nouns.',
    },
  ],
};
