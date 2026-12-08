import {
  DiagnosticQuestion,
  GradeLevel,
  StructuredLesson,
  SubjectUnit,
  TimetableSlot,
} from '../types/curriculum';

export const GRADE_5_SUBJECTS = [
  'English',
  'Mathematics',
  'Science',
  'Social Science',
  'Arts',
  'Health',
  'Physical Education',
  'Citizenship and Christian Values Education',
] as const;

export const GRADE_6_SUBJECTS = [
  'English',
  'Mathematics',
  'Science',
  'Social Science',
  'Arts',
  'Health and Physical Education',
  'Making a Living',
  'Citizenship and Christian Values Education',
] as const;

export function getSubjectsForGrade(grade: GradeLevel): readonly string[] {
  return grade === 5 ? GRADE_5_SUBJECTS : GRADE_6_SUBJECTS;
}

export function createDefaultTimetable(grade: GradeLevel): TimetableSlot[] {
  if (grade === 5) {
    return [
      { id: 'g5-mon-1', day: 'Monday', subject: 'English', focus: 'Reading fluency & parts of speech', durationMinutes: 35, completed: false },
      { id: 'g5-mon-2', day: 'Monday', subject: 'Mathematics', focus: 'Multiplication & Kina grouping', durationMinutes: 40, completed: false },
      { id: 'g5-tue-1', day: 'Tuesday', subject: 'Science', focus: 'Water cycle & local rivers', durationMinutes: 35, completed: false },
      { id: 'g5-tue-2', day: 'Tuesday', subject: 'Social Science', focus: 'PNG provinces & communities', durationMinutes: 35, completed: false },
      { id: 'g5-wed-1', day: 'Wednesday', subject: 'English', focus: 'Sentence building & spelling', durationMinutes: 30, completed: false },
      { id: 'g5-wed-2', day: 'Wednesday', subject: 'Mathematics', focus: 'Market money & change in Kina', durationMinutes: 35, completed: false },
      { id: 'g5-wed-3', day: 'Wednesday', subject: 'Arts', focus: 'Bilum geometric patterns', durationMinutes: 30, completed: false },
      { id: 'g5-thu-1', day: 'Thursday', subject: 'Science', focus: 'Living things in our garden', durationMinutes: 35, completed: false },
      { id: 'g5-thu-2', day: 'Thursday', subject: 'Health', focus: 'Clean drinking water & hygiene', durationMinutes: 30, completed: false },
      { id: 'g5-thu-3', day: 'Thursday', subject: 'Citizenship and Christian Values Education', focus: 'Respect, honesty & community care', durationMinutes: 30, completed: false },
      { id: 'g5-fri-1', day: 'Friday', subject: 'Mathematics', focus: 'Length, weight & practice quiz', durationMinutes: 35, completed: false },
      { id: 'g5-fri-2', day: 'Friday', subject: 'English', focus: 'Paragraph writing & comprehension', durationMinutes: 35, completed: false },
      { id: 'g5-fri-3', day: 'Friday', subject: 'Physical Education', focus: 'Playground balance & teamwork', durationMinutes: 30, completed: false },
    ];
  }

  return [
    { id: 'g6-mon-1', day: 'Monday', subject: 'English', focus: 'Paragraphs, adverbs & formal letters', durationMinutes: 40, completed: false },
    { id: 'g6-mon-2', day: 'Monday', subject: 'Mathematics', focus: 'Fractions, percentages & Kina budgets', durationMinutes: 40, completed: false },
    { id: 'g6-tue-1', day: 'Tuesday', subject: 'Science', focus: 'Soil, energy & safe home investigations', durationMinutes: 40, completed: false },
    { id: 'g6-tue-2', day: 'Tuesday', subject: 'Social Science', focus: 'PNG independence, regions & leadership', durationMinutes: 35, completed: false },
    { id: 'g6-wed-1', day: 'Wednesday', subject: 'English', focus: 'Reading comprehension & Grade 7 readiness', durationMinutes: 35, completed: false },
    { id: 'g6-wed-2', day: 'Wednesday', subject: 'Mathematics', focus: 'Area, perimeter & data tables', durationMinutes: 40, completed: false },
    { id: 'g6-wed-3', day: 'Wednesday', subject: 'Arts', focus: 'Traditional PNG music & craft design', durationMinutes: 30, completed: false },
    { id: 'g6-thu-1', day: 'Thursday', subject: 'Science', focus: 'Food nutrition & environmental protection', durationMinutes: 35, completed: false },
    { id: 'g6-thu-2', day: 'Thursday', subject: 'Health and Physical Education', focus: 'Fitness, nutrition & personal safety', durationMinutes: 35, completed: false },
    { id: 'g6-thu-3', day: 'Thursday', subject: 'Citizenship and Christian Values Education', focus: 'Peaceful conflict resolution & citizenship', durationMinutes: 30, completed: false },
    { id: 'g6-fri-1', day: 'Friday', subject: 'Mathematics', focus: 'Problem-solving & exam revision', durationMinutes: 40, completed: false },
    { id: 'g6-fri-2', day: 'Friday', subject: 'Making a Living', focus: 'Trade store budgets, saving & gardening', durationMinutes: 40, completed: false },
    { id: 'g6-fri-3', day: 'Friday', subject: 'English', focus: 'Weekly spelling & creative storytelling', durationMinutes: 35, completed: false },
  ];
}

export const CURRICULUM_UNITS: SubjectUnit[] = [
  // GRADE 5
  {
    id: 'g5-eng-1',
    grade: 5,
    subject: 'English',
    classification: 'PNG SBC Core',
    title: 'Nouns, Verbs, and Clear Sentences',
    summary: 'Identify naming words and action words to build strong everyday sentences.',
    starterLessonId: 'lesson-g5-english-sentences',
  },
  {
    id: 'g5-eng-2',
    grade: 5,
    subject: 'English',
    classification: 'Supplementary Practice',
    title: 'Storytelling from Our Village',
    summary: 'Write a short 4-sentence story using descriptive adjectives and clear punctuation.',
  },
  {
    id: 'g5-math-1',
    grade: 5,
    subject: 'Mathematics',
    classification: 'PNG SBC Core',
    title: 'Multiplication with Kaukau & Kina',
    summary: 'Use equal groups of kaukau and PNG Kina notes to master multiplication facts.',
    starterLessonId: 'lesson-g5-math-multiplication',
  },
  {
    id: 'g5-math-2',
    grade: 5,
    subject: 'Mathematics',
    classification: 'PNG SBC Core',
    title: 'Market Shopping & Making Change in Kina',
    summary: 'Add prices in Kina and Toea and calculate exact change from K10 and K20 notes.',
  },
  {
    id: 'g5-sci-1',
    grade: 5,
    subject: 'Science',
    classification: 'PNG SBC Core',
    title: 'Water and the Water Cycle in PNG',
    summary: 'Follow how rain falls on PNG mountains, flows through rivers, and rises back to the sky.',
    starterLessonId: 'lesson-g5-science-water',
  },
  {
    id: 'g5-sci-2',
    grade: 5,
    subject: 'Science',
    classification: 'PNG SBC Core',
    title: 'Living and Non-Living Things in Our Garden',
    summary: 'Observe plants, insects, stones, and water to classify living and non-living things.',
  },
  {
    id: 'g5-soc-1',
    grade: 5,
    subject: 'Social Science',
    classification: 'PNG SBC Core',
    title: 'Regions and Provinces of Papua New Guinea',
    summary: 'Explore the 4 regions of PNG and appreciate the rich cultures in each province.',
    starterLessonId: 'lesson-g5-social-regions',
  },
  {
    id: 'g5-art-1',
    grade: 5,
    subject: 'Arts',
    classification: 'PNG SBC Core',
    title: 'Traditional PNG Shapes & Bilum Patterns',
    summary: 'Create repeating diamond and zig-zag patterns inspired by traditional PNG bilums.',
    starterLessonId: 'lesson-g5-arts-bilum',
  },
  {
    id: 'g5-hea-1',
    grade: 5,
    subject: 'Health',
    classification: 'PNG SBC Core',
    title: 'Clean Drinking Water & Personal Hygiene',
    summary: 'Learn simple daily habits to keep water safe, hands clean, and bodies healthy.',
    starterLessonId: 'lesson-g5-health-hygiene',
  },
  {
    id: 'g5-pe-1',
    grade: 5,
    subject: 'Physical Education',
    classification: 'PNG SBC Core',
    title: 'Balance, Coordination & Playground Teamwork',
    summary: 'Practise safe warm-ups, running relays, and encouraging teammates fairly.',
  },
  {
    id: 'g5-ccve-1',
    grade: 5,
    subject: 'Citizenship and Christian Values Education',
    classification: 'PNG SBC Core',
    title: 'Respect, Honesty & Helping at Home and School',
    summary: 'Practise truthfulness, kindness to elders, and caring for our shared classroom.',
  },

  // GRADE 6
  {
    id: 'g6-eng-1',
    grade: 6,
    subject: 'English',
    classification: 'PNG SBC Core',
    title: 'Paragraph Writing & Adverbs in Context',
    summary: 'Write structured topic-sentence paragraphs and use adverbs accurately for Grade 7 readiness.',
    starterLessonId: 'lesson-g6-english-paragraphs',
  },
  {
    id: 'g6-eng-2',
    grade: 6,
    subject: 'English',
    classification: 'PNG SBC Core',
    title: 'Formal Letter Writing to Community Leaders',
    summary: 'Format greetings, body paragraphs, and respectful closings in a formal PNG letter.',
  },
  {
    id: 'g6-math-1',
    grade: 6,
    subject: 'Mathematics',
    classification: 'PNG SBC Core',
    title: 'Fractions, Percentages & Market Discounts',
    summary: 'Connect halves, quarters, and percentages to real PNG store prices in Kina.',
    starterLessonId: 'lesson-g6-math-percentages',
  },
  {
    id: 'g6-math-2',
    grade: 6,
    subject: 'Mathematics',
    classification: 'PNG SBC Core',
    title: 'Perimeter & Area of School Garden Plots',
    summary: 'Measure boundary fencing (perimeter) and planting space (area) in metres.',
  },
  {
    id: 'g6-sci-1',
    grade: 6,
    subject: 'Science',
    classification: 'PNG SBC Core',
    title: 'Soil Health, Water Conservation & Environment',
    summary: 'Investigate sandy, clay, and loam soils and how PNG gardens stay fertile.',
    starterLessonId: 'lesson-g6-science-soil',
  },
  {
    id: 'g6-soc-1',
    grade: 6,
    subject: 'Social Science',
    classification: 'PNG SBC Core',
    title: 'PNG Independence, Leadership & National Identity',
    summary: 'Understand Papua New Guinea’s path to independence in 1975 and democratic citizenship.',
    starterLessonId: 'lesson-g6-social-independence',
  },
  {
    id: 'g6-art-1',
    grade: 6,
    subject: 'Arts',
    classification: 'PNG SBC Core',
    title: 'PNG Rhythm, Kundu Craft & Visual Storytelling',
    summary: 'Combine traditional motif symmetry and rhythm patterns to tell a local community story.',
  },
  {
    id: 'g6-hpe-1',
    grade: 6,
    subject: 'Health and Physical Education',
    classification: 'PNG SBC Core',
    title: 'Balanced PNG Nutrition & Active Fitness',
    summary: 'Plan balanced meals using local kaukau, greens, fish, and fruit alongside endurance drills.',
    starterLessonId: 'lesson-g6-hpe-nutrition',
  },
  {
    id: 'g6-mal-1',
    grade: 6,
    subject: 'Making a Living',
    classification: 'PNG SBC Core',
    title: 'Needs, Wants & Family Market Budgeting in Kina',
    summary: 'Plan a small PNG market stall budget, separate needs from wants, and calculate profit.',
    starterLessonId: 'lesson-g6-mal-budget',
  },
  {
    id: 'g6-mal-2',
    grade: 6,
    subject: 'Making a Living',
    classification: 'Supplementary Practice',
    title: 'Sustainable Fishing & Garden Entrepreneurship',
    summary: 'Explore small community business ideas that protect local rivers, reefs, and soil.',
  },
  {
    id: 'g6-ccve-1',
    grade: 6,
    subject: 'Citizenship and Christian Values Education',
    classification: 'PNG SBC Core',
    title: 'Peaceful Conflict Resolution & Responsible Leadership',
    summary: 'Solve disagreements calmly through listening, fairness, and respect for everyone.',
  },
];

export const STARTER_LESSONS: Record<string, StructuredLesson> = {
  'lesson-g5-math-multiplication': {
    id: 'lesson-g5-math-multiplication',
    grade: 5,
    subject: 'Mathematics',
    topic: 'Multiplication with Kaukau & Kina',
    classification: 'PNG SBC Core',
    title: 'Mathematics: Multiplication Using Equal Groups of Kaukau and Kina',
    learningObjective:
      'By the end of this lesson, you will understand that multiplication is fast adding of equal groups, and solve PNG market problems using Kina (K).',
    introduction:
      'When your family visits the local market, buying one bundle of kaukau or three bundles of kaukau uses counting in equal groups. Instead of adding K2 + K2 + K2 slowly, multiplication helps us find the total quickly and accurately!',
    hardWords: [
      { word: 'Equal groups', meaning: 'Groups that each have the exact same number of items.' },
      { word: 'Multiply (×)', meaning: 'Adding the same number again and again in a fast way.' },
      { word: 'Product', meaning: 'The final answer you get when you multiply numbers together.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Seeing Equal Groups',
        explanation:
          'Imagine 3 bilum bags. If we put 4 kaukau inside every single bag, each bag is an equal group of 4. We write this as 3 groups of 4, or 3 × 4.',
      },
      {
        heading: 'Step 2: Connecting Addition to Multiplication',
        explanation:
          'To find the total, we can add 4 + 4 + 4 = 12. Using multiplication, we simply write 3 × 4 = 12. The number 12 is called the product.',
      },
      {
        heading: 'Step 3: Using Papua New Guinea Kina (K)',
        explanation:
          'Money works the exact same way! If 1 kaukau heap costs K2, then 4 heaps cost 4 × K2 = K8.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Buying Kaukau at Gordons Market',
        detail: 'A student buys 3 heaps of kaukau at K2 each. 3 × K2 = K6 total.',
      },
      {
        title: 'Example 2: Sharing Oranges in Class',
        detail: 'There are 5 desks, and each desk gets 3 oranges. 5 × 3 = 15 oranges altogether.',
      },
      {
        title: 'Example 3: Counting Exercise Books',
        detail: 'A teacher ties 4 bundles of books with 6 books in each bundle. 4 × 6 = 24 books.',
      },
    ],
    visualLearning: {
      type: 'kaukau-grouping',
      title: 'Interactive Kaukau & Bilum Grouping Board',
      caption: 'Adjust the number of bilum bags and kaukau in each bag to watch multiplication in action.',
      imagePath: '/src/assets/images/visual_kaukau_math_1796696215079.jpg',
    },
    guidedPractice: [
      {
        question: 'Mary buys 4 coconuts at the market. Each coconut costs K3. How much does Mary pay?',
        steps: [
          'Count the number of coconuts (groups): 4 coconuts.',
          'Find the cost of 1 coconut: K3.',
          'Multiply: 4 × K3 = K3 + K3 + K3 + K3 = K12.',
        ],
        answer: 'K12',
      },
      {
        question: 'There are 6 rows of desks in Grade 5. Each row has 4 students. How many students are there?',
        steps: [
          'Number of rows: 6.',
          'Students in each row: 4.',
          'Multiply: 6 × 4 = 24 students.',
        ],
        answer: '24 students',
      },
    ],
    independentExercises: [
      {
        id: 'g5m-ex1',
        prompt: 'If 1 ripe mango costs K2, how much will 5 mangoes cost?',
        type: 'mcq',
        options: ['K7', 'K10', 'K12', 'K8'],
        correctAnswer: 'K10',
        explanation: '5 groups of K2 is 5 × K2 = K10.',
      },
      {
        id: 'g5m-ex2',
        prompt: 'What is 4 × 5?',
        type: 'mcq',
        options: ['9', '15', '20', '25'],
        correctAnswer: '20',
        explanation: '4 groups of 5 added together (5 + 5 + 5 + 5) equals 20.',
      },
      {
        id: 'g5m-ex3',
        prompt: 'Peter packs 3 bilums with 6 taro in each bilum. How many taro does he have in total?',
        type: 'mcq',
        options: ['9 taro', '12 taro', '18 taro', '21 taro'],
        correctAnswer: '18 taro',
        explanation: '3 × 6 = 18 taro.',
      },
      {
        id: 'g5m-ex4',
        prompt: 'A pencil costs K3. How much do 6 pencils cost?',
        type: 'mcq',
        options: ['K9', 'K15', 'K18', 'K21'],
        correctAnswer: 'K18',
        explanation: '6 × K3 = K18.',
      },
      {
        id: 'g5m-ex5',
        prompt: 'Fill in the missing number: 7 × 2 = ___',
        type: 'fill',
        correctAnswer: '14',
        explanation: '7 groups of 2 equals 14.',
      },
    ],
    realLifeActivity: {
      title: 'Kitchen Table Stone-Grouping Challenge',
      materials: ['20 small clean stones, bottle tops, or seeds', 'Exercise book and pencil'],
      instructions:
        'Place 12 stones on a mat. Arrange them into 3 equal groups, then rearrange them into 4 equal groups. Write down both multiplication sentences in your exercise book!',
    },
    quickRevision: [
      'Multiplication means adding equal groups quickly.',
      'The symbol × means "groups of".',
      'Always check that every group has the exact same amount before multiplying.',
      'Write "K" before Kina amounts when solving money problems.',
    ],
    assessment: [
      {
        id: 'g5m-as1',
        prompt: 'Anna buys 5 bundles of greens at K2 each. How much does she pay in total?',
        type: 'mcq',
        options: ['K7', 'K10', 'K15', 'K20'],
        correctAnswer: 'K10',
        explanation: '5 × K2 = K10.',
      },
      {
        id: 'g5m-as2',
        prompt: 'Which addition sentence matches 3 × 7?',
        type: 'mcq',
        options: ['3 + 7', '7 + 7 + 7', '3 + 3 + 3', '7 + 3 + 7'],
        correctAnswer: '7 + 7 + 7',
        explanation: '3 × 7 means 3 equal groups of 7, which is 7 + 7 + 7.',
      },
      {
        id: 'g5m-as3',
        prompt: 'What is 8 × 3?',
        type: 'fill',
        correctAnswer: '24',
        explanation: '8 groups of 3 is 24.',
      },
    ],
  },

  'lesson-g5-english-sentences': {
    id: 'lesson-g5-english-sentences',
    grade: 5,
    subject: 'English',
    topic: 'Nouns, Verbs, and Clear Sentences',
    classification: 'PNG SBC Core',
    title: 'English: Building Clear Sentences with Nouns, Verbs, and Adjectives',
    learningObjective:
      'By the end of this lesson, you will identify nouns, verbs, and adjectives and use them to build complete, clear sentences.',
    introduction:
      'Every time we tell a friend about our weekend or write a story in class, we join words together like building blocks. Knowing which word names something and which word shows the action helps everyone understand your ideas clearly.',
    hardWords: [
      { word: 'Noun', meaning: 'A naming word for a person, place, animal, or thing (like Rabaul, bird, bilum).' },
      { word: 'Verb', meaning: 'An action or doing word (like runs, cooks, sings, writes).' },
      { word: 'Adjective', meaning: 'A describing word that tells us more about a noun (like bright, tall, sweet).' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Spot the Noun (Who or What)',
        explanation:
          'Look around your classroom or village. Words like "teacher", "Sepik River", "cassowary", and "notebook" are nouns because they name things.',
      },
      {
        heading: 'Step 2: Add the Verb (The Action)',
        explanation:
          'A sentence needs an action so we know what is happening. "The cassowary walks." Here, "cassowary" is the noun and "walks" is the verb.',
      },
      {
        heading: 'Step 3: Brighten with an Adjective',
        explanation:
          'We can make the sentence vivid by describing the noun: "The tall cassowary walks quietly." Every complete sentence starts with a capital letter and ends with a full stop.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Classroom Action',
        detail: '"The young boy writes neatly." (Adjective: young, Noun: boy, Verb: writes)',
      },
      {
        title: 'Example 2: PNG Market Scene',
        detail: '"Mother carries a heavy bilum." (Noun: Mother/bilum, Verb: carries, Adjective: heavy)',
      },
      {
        title: 'Example 3: Coastal Morning',
        detail: '"Blue waves wash the sandy beach." (Adjectives: Blue/sandy, Nouns: waves/beach, Verb: wash)',
      },
    ],
    visualLearning: {
      type: 'sentence-blocks',
      title: 'Interactive PNG Sentence Builder',
      caption: 'Pick an adjective, a noun, and a verb block to assemble a complete sentence with proper punctuation.',
    },
    guidedPractice: [
      {
        question: 'Find the verb (action word) in this sentence: "The children plant taro in the garden."',
        steps: [
          'Ask: Who is the sentence about? The children (noun).',
          'Ask: What are the children doing? They plant.',
          'So the verb is "plant".',
        ],
        answer: 'plant',
      },
      {
        question: 'Add an adjective to make this sentence stronger: "John caught a ___ fish."',
        steps: [
          '"Fish" is a noun.',
          'Think of a word that describes size or colour, like "big" or "silver".',
          'Complete sentence: "John caught a big fish."',
        ],
        answer: 'big (or silver, fresh, large)',
      },
    ],
    independentExercises: [
      {
        id: 'g5e-ex1',
        prompt: 'Which word in "The red parrot flies high" is a NOUN?',
        type: 'mcq',
        options: ['red', 'parrot', 'flies', 'high'],
        correctAnswer: 'parrot',
        explanation: 'A parrot is a living animal, so "parrot" is the naming word (noun).',
      },
      {
        id: 'g5e-ex2',
        prompt: 'Which word is a VERB (action word)?',
        type: 'mcq',
        options: ['Lae', 'sweet', 'jumps', 'coconut'],
        correctAnswer: 'jumps',
        explanation: '"Jumps" shows an action, making it a verb.',
      },
      {
        id: 'g5e-ex3',
        prompt: 'Choose the ADJECTIVE in: "We drank cold water after the race."',
        type: 'mcq',
        options: ['drank', 'cold', 'water', 'race'],
        correctAnswer: 'cold',
        explanation: '"Cold" describes the noun "water".',
      },
      {
        id: 'g5e-ex4',
        prompt: 'Which sentence has correct capital letters and full stop?',
        type: 'mcq',
        options: [
          'mary lives in madang',
          'Mary lives in Madang.',
          'mary lives in Madang',
          'Mary lives in madang.',
        ],
        correctAnswer: 'Mary lives in Madang.',
        explanation: 'Sentences begin with a capital letter, names of places like Madang start with a capital letter, and end with a full stop.',
      },
      {
        id: 'g5e-ex5',
        prompt: 'Type the verb in this sentence: "The dog barks loudly."',
        type: 'fill',
        correctAnswer: 'barks',
        explanation: '"Barks" is the action word telling what the dog does.',
      },
    ],
    realLifeActivity: {
      title: 'Five-Minute Backyard Word Hunt',
      materials: ['Exercise book', 'Pencil'],
      instructions:
        'Look outside your home or classroom. Write down 3 nouns you can see, 3 verbs of things happening around you, and join them into 3 complete sentences.',
    },
    quickRevision: [
      'A noun names a person, place, animal, or thing.',
      'A verb shows an action.',
      'An adjective describes a noun.',
      'Always start sentences with a capital letter and finish with a full stop.',
    ],
    assessment: [
      {
        id: 'g5e-as1',
        prompt: 'Identify the adjective in: "She wore a colourful dress."',
        type: 'mcq',
        options: ['She', 'wore', 'colourful', 'dress'],
        correctAnswer: 'colourful',
        explanation: '"Colourful" describes the dress.',
      },
      {
        id: 'g5e-as2',
        prompt: 'Which word is a verb in: "Father paddles the canoe across the bay."',
        type: 'mcq',
        options: ['Father', 'paddles', 'canoe', 'bay'],
        correctAnswer: 'paddles',
        explanation: '"Paddles" is the action Father is doing.',
      },
      {
        id: 'g5e-as3',
        prompt: 'What punctuation mark belongs at the end of a telling sentence?',
        type: 'fill',
        correctAnswer: 'full stop',
        explanation: 'A telling sentence (statement) ends with a full stop (.).',
      },
    ],
  },

  'lesson-g5-science-water': {
    id: 'lesson-g5-science-water',
    grade: 5,
    subject: 'Science',
    topic: 'Water and the Water Cycle in PNG',
    classification: 'PNG SBC Core',
    title: 'Science: How Water Travels in Papua New Guinea’s Water Cycle',
    learningObjective:
      'By the end of this lesson, you will explain evaporation, condensation, precipitation, and collection using rivers and rain in PNG.',
    introduction:
      'Have you noticed how afternoon rain often falls on the green mountains of PNG, filling our creeks and rivers, even after a sunny morning? Water never disappears—it travels in a continuous circle called the water cycle!',
    hardWords: [
      { word: 'Evaporation', meaning: 'When heat from the sun turns liquid water into invisible water vapour rising into the air.' },
      { word: 'Condensation', meaning: 'When cool air high in the sky turns water vapour back into tiny water droplets that form clouds.' },
      { word: 'Precipitation', meaning: 'Water falling from clouds back to the earth as rain.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Sun Warms the Water (Evaporation)',
        explanation:
          'When the morning sun shines on the Bismarck Sea, lakes, or wet taro leaves, water warms up and rises silently as invisible vapour.',
      },
      {
        heading: 'Step 2: Clouds Form in the Cool Sky (Condensation)',
        explanation:
          'As the warm vapour rises high above the mountains, the air gets cooler. The vapour turns back into millions of tiny droplets, forming white and grey rain clouds.',
      },
      {
        heading: 'Step 3: Rain Falls & Rivers Flow (Precipitation & Collection)',
        explanation:
          'When clouds become heavy with water droplets, rain falls on gardens, forests, and villages. Water flows down streams and rivers like the Fly and Sepik back into the sea, ready to start again!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Wet Uniform Drying in the Sun',
        detail: 'When your wet school shirt dries on the line, the water evaporates into the warm air.',
      },
      {
        title: 'Example 2: Steam Under a Pot Lid',
        detail: 'Water droplets forming under the lid of a boiling kaukau pot show condensation.',
      },
      {
        title: 'Example 3: Afternoon Highland Rain',
        detail: 'Heavy clouds releasing rain over Goroka or Mount Hagen gardens is precipitation.',
      },
    ],
    visualLearning: {
      type: 'water-cycle',
      title: 'Interactive PNG Valley Water Cycle Lab',
      caption: 'Toggle sunlight warmth and mountain cooling to watch evaporation, cloud formation, and rainfall across a PNG river valley.',
      imagePath: '/src/assets/images/visual_png_water_cycle_1796696215314.jpg',
    },
    guidedPractice: [
      {
        question: 'Why do puddles on the school playground disappear on a sunny afternoon?',
        steps: [
          'The sun heats the water in the puddle.',
          'The liquid water turns into invisible water vapour.',
          'This process is called evaporation.',
        ],
        answer: 'Evaporation from the sun’s heat.',
      },
      {
        question: 'Which part of the water cycle makes the dark clouds we see before a storm?',
        steps: [
          'Rising vapour cools down high in the sky.',
          'Cooling turns vapour into tiny water droplets grouped together.',
          'This is called condensation.',
        ],
        answer: 'Condensation',
      },
    ],
    independentExercises: [
      {
        id: 'g5s-ex1',
        prompt: 'What gives the energy needed for water to evaporate from the ocean?',
        type: 'mcq',
        options: ['The moon', 'Heat from the sun', 'River stones', 'Tree roots'],
        correctAnswer: 'Heat from the sun',
        explanation: 'Solar heat warms water so it changes into vapour and rises.',
      },
      {
        id: 'g5s-ex2',
        prompt: 'When water vapour cools high up and forms clouds, what is that called?',
        type: 'mcq',
        options: ['Condensation', 'Evaporation', 'Collection', 'Freezing'],
        correctAnswer: 'Condensation',
        explanation: 'Condensation happens when gas (vapour) cools into liquid droplets forming clouds.',
      },
      {
        id: 'g5s-ex3',
        prompt: 'Rain falling onto a village garden is an example of:',
        type: 'mcq',
        options: ['Evaporation', 'Precipitation', 'Condensation', 'Melting'],
        correctAnswer: 'Precipitation',
        explanation: 'Rain falling from clouds to the ground is precipitation.',
      },
      {
        id: 'g5s-ex4',
        prompt: 'Where does most river water in PNG eventually collect?',
        type: 'mcq',
        options: ['In clouds', 'In the sea and ocean', 'Inside rocks', 'In tree trunks'],
        correctAnswer: 'In the sea and ocean',
        explanation: 'Streams join rivers and flow down to the ocean (collection).',
      },
      {
        id: 'g5s-ex5',
        prompt: 'True or False: The water cycle happens once and then stops forever.',
        type: 'fill',
        correctAnswer: 'False',
        explanation: 'False — the water cycle repeats continuously over and over.',
      },
    ],
    realLifeActivity: {
      title: 'Safe Sunlight Mini-Water-Cycle Jar',
      materials: ['1 clear plastic bottle or cup', 'A little clean water', 'Plastic wrap and a rubber band (with adult help)'],
      instructions:
        'Pour 2 cm of water into a clear cup, cover the top tightly with clear wrap, and place it in warm sunlight for 1 hour. Look closely under the plastic wrap for tiny droplets—you just made condensation!',
    },
    quickRevision: [
      'Evaporation: Sun heats water into vapour.',
      'Condensation: Vapour cools to form clouds.',
      'Precipitation: Rain falls back to Earth.',
      'Collection: Water gathers in rivers, lakes, and seas.',
    ],
    assessment: [
      {
        id: 'g5s-as1',
        prompt: 'Which step puts water into the sky from lakes and seas?',
        type: 'mcq',
        options: ['Evaporation', 'Precipitation', 'Collection', 'Filtering'],
        correctAnswer: 'Evaporation',
        explanation: 'Evaporation lifts water vapour from surfaces into the sky.',
      },
      {
        id: 'g5s-as2',
        prompt: 'What happens to water vapour when it reaches cool air high in the mountains?',
        type: 'mcq',
        options: ['It turns into soil', 'It condenses into cloud droplets', 'It disappears forever', 'It turns into salt'],
        correctAnswer: 'It condenses into cloud droplets',
        explanation: 'Cool air causes condensation into cloud droplets.',
      },
      {
        id: 'g5s-as3',
        prompt: 'Name the step when rain falls to the ground:',
        type: 'fill',
        correctAnswer: 'Precipitation',
        explanation: 'Precipitation is water falling from clouds as rain.',
      },
    ],
  },

  'lesson-g5-social-regions': {
    id: 'lesson-g5-social-regions',
    grade: 5,
    subject: 'Social Science',
    topic: 'Regions and Provinces of Papua New Guinea',
    classification: 'PNG SBC Core',
    title: 'Social Science: Exploring the Four Regions of Papua New Guinea',
    learningObjective:
      'By the end of this lesson, you will name the four regions of PNG and appreciate the unique landscapes and cultures across provinces.',
    introduction:
      'Papua New Guinea is home to over 800 languages and diverse landscapes—from misty highlands to vast river plains and coral islands. Grouping our 22 province-level areas into four regions helps us understand our shared nation.',
    hardWords: [
      { word: 'Region', meaning: 'A large area of a country that groups neighbouring provinces together.' },
      { word: 'Province', meaning: 'An official area of Papua New Guinea with its own provincial government.' },
      { word: 'Cultural diversity', meaning: 'Having many different traditions, languages, dances, and ways of life living together with respect.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Highlands Region',
        explanation:
          'Located in the rugged central mountains, including Western Highlands, Eastern Highlands, Simbu, Enga, Jiwaka, Hela, and Southern Highlands. Cool mountain air is great for kaukau and coffee.',
      },
      {
        heading: 'Step 2: Momase Region',
        explanation:
          'Covers the northern mainland coast and mighty Sepik River: Morobe, Madang, East Sepik, and West Sepik (Sandaun).',
      },
      {
        heading: 'Step 3: Southern & New Guinea Islands Regions',
        explanation:
          'Southern Region includes National Capital District (Port Moresby), Central, Gulf, Western, Milne Bay, and Oro. New Guinea Islands includes East New Britain, West New Britain, New Ireland, Manus, and Autonomous Region of Bougainville.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Port Moresby (NCD)',
        detail: 'Our national capital sits in the Southern Region along the coast.',
      },
      {
        title: 'Example 2: Lae & Madang (Momase)',
        detail: 'Important northern coastal ports and farming valleys in Momase Region.',
      },
      {
        title: 'Example 3: Rabaul & Buka (New Guinea Islands)',
        detail: 'Surrounded by blue seas, volcanic hills, and rich island traditions.',
      },
    ],
    visualLearning: {
      type: 'png-provinces',
      title: 'Interactive PNG Four-Region Explorer',
      caption: 'Select any of PNG’s four regions to inspect key provinces, landforms, and community livelihoods.',
    },
    guidedPractice: [
      {
        question: 'Which PNG region includes Morobe, Madang, East Sepik, and West Sepik?',
        steps: [
          'Remember the name "Mo-Ma-Se": Mo (Morobe), Ma (Madang), Se (Sepik).',
          'So it is the Momase Region!',
        ],
        answer: 'Momase Region',
      },
      {
        question: 'Why should we respect people from other PNG provinces?',
        steps: [
          'Every province brings valuable languages, foods, songs, and skills.',
          'Respecting each other builds a peaceful, united Papua New Guinea.',
        ],
        answer: 'Because cultural diversity makes our nation strong and united.',
      },
    ],
    independentExercises: [
      {
        id: 'g5ss-ex1',
        prompt: 'How many main geographic regions make up Papua New Guinea?',
        type: 'mcq',
        options: ['2', '4', '6', '10'],
        correctAnswer: '4',
        explanation: 'PNG has 4 regions: Highlands, Momase, Southern, and New Guinea Islands.',
      },
      {
        id: 'g5ss-ex2',
        prompt: 'In which region is Port Moresby (NCD) located?',
        type: 'mcq',
        options: ['Highlands', 'Momase', 'Southern', 'New Guinea Islands'],
        correctAnswer: 'Southern',
        explanation: 'Port Moresby (NCD) is in the Southern Region.',
      },
      {
        id: 'g5ss-ex3',
        prompt: 'Which region is famous for cool mountain valleys and coffee farming?',
        type: 'mcq',
        options: ['Highlands', 'New Guinea Islands', 'Southern', 'Momase'],
        correctAnswer: 'Highlands',
        explanation: 'The Highlands Region has cool mountain valleys ideal for coffee and kaukau.',
      },
      {
        id: 'g5ss-ex4',
        prompt: 'Manus and New Ireland belong to which region?',
        type: 'mcq',
        options: ['Momase', 'Highlands', 'New Guinea Islands', 'Southern'],
        correctAnswer: 'New Guinea Islands',
        explanation: 'Both island provinces are part of the New Guinea Islands Region.',
      },
      {
        id: 'g5ss-ex5',
        prompt: 'What does the "Mo" in Momase stand for?',
        type: 'fill',
        correctAnswer: 'Morobe',
        explanation: 'Mo = Morobe, Ma = Madang, Se = Sepik.',
      },
    ],
    realLifeActivity: {
      title: 'Family Heritage Interview',
      materials: ['Notebook', 'Pencil'],
      instructions:
        'Ask a parent, auntie, or elder which province and region your family comes from, and write down one traditional food or greeting from that province.',
    },
    quickRevision: [
      'PNG has 4 regions: Highlands, Momase, Southern, and New Guinea Islands.',
      'Each region has distinct landscapes—mountains, river valleys, coasts, and islands.',
      'Respecting all cultures keeps our communities peaceful and proud.',
    ],
    assessment: [
      {
        id: 'g5ss-as1',
        prompt: 'Which region gets its name from Morobe, Madang, and Sepik?',
        type: 'mcq',
        options: ['Southern', 'Momase', 'Highlands', 'Islands'],
        correctAnswer: 'Momase',
        explanation: 'Momase stands for Morobe, Madang, and Sepik.',
      },
      {
        id: 'g5ss-as2',
        prompt: 'Which province is the national capital of PNG?',
        type: 'mcq',
        options: ['National Capital District (Port Moresby)', 'Enga', 'Gulf', 'Manus'],
        correctAnswer: 'National Capital District (Port Moresby)',
        explanation: 'Port Moresby in NCD is PNG’s capital city.',
      },
      {
        id: 'g5ss-as3',
        prompt: 'True or False: PNG has over 800 local languages.',
        type: 'fill',
        correctAnswer: 'True',
        explanation: 'True — PNG is the most linguistically diverse country in the world.',
      },
    ],
  },

  'lesson-g5-arts-bilum': {
    id: 'lesson-g5-arts-bilum',
    grade: 5,
    subject: 'Arts',
    topic: 'Traditional PNG Shapes & Bilum Patterns',
    classification: 'PNG SBC Core',
    title: 'Arts: Creating Repeating Geometric Patterns Inspired by PNG Bilums',
    learningObjective:
      'By the end of this lesson, you will recognise symmetry and repeating shapes in traditional PNG crafts and design your own pattern strip.',
    introduction:
      'Look closely at a hand-woven bilum or a carved kundu drum. Notice how diamonds, triangles, and zig-zags repeat in balanced rhythm! Traditional PNG artists are masters of pattern and symmetry.',
    hardWords: [
      { word: 'Pattern', meaning: 'A design where shapes or colours repeat in a steady order.' },
      { word: 'Symmetry', meaning: 'When one side of a shape matches the other side like a mirror.' },
      { word: 'Motif', meaning: 'A single repeated shape or symbol inside a bigger artwork.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Observing Traditional Motifs',
        explanation:
          'Weavers and carvers use natural colours—deep black charcoal, red-brown ochre clay, golden yellow, and bright white—to make diamonds and zig-zags stand out.',
      },
      {
        heading: 'Step 2: Building a Repeating Rhythm',
        explanation:
          'A pattern follows a rule, like Diamond – Triangle – Diamond – Triangle. Keeping the spacing even makes the art look neat and balanced.',
      },
    ],
    examples: [
      { title: 'Example 1: Highland Bilum Diamond', detail: 'Alternating ochre and black diamonds woven row by row.' },
      { title: 'Example 2: Sepik Kundu Carving', detail: 'Zig-zag lines carved evenly around the wooden drum.' },
      { title: 'Example 3: Central Tapa Barkcloth', detail: 'Grid squares filled with repeating spiral motifs.' },
    ],
    visualLearning: {
      type: 'bilum-patterns',
      title: 'Interactive Bilum Pattern Loom',
      caption: 'Click tiles or choose a traditional colour palette to design your own symmetrical PNG bilum strip.',
      imagePath: '/src/assets/images/visual_png_culture_arts_1796696215912.jpg',
    },
    guidedPractice: [
      {
        question: 'Continue this shape pattern: Diamond, Circle, Diamond, Circle, ___?',
        steps: ['Check the repeating pair: Diamond then Circle.', 'After Circle comes Diamond.'],
        answer: 'Diamond',
      },
      {
        question: 'Name two natural earth colours often seen in PNG traditional designs.',
        steps: ['Think of clay, charcoal, and plant dyes.', 'Examples: Red ochre, charcoal black, and golden yellow.'],
        answer: 'Red ochre and charcoal black',
      },
    ],
    independentExercises: [
      {
        id: 'g5a-ex1',
        prompt: 'What makes a design a "pattern"?',
        type: 'mcq',
        options: ['Random scribbles', 'Shapes or colours repeating in order', 'Using only one blank page', 'Hiding the drawing'],
        correctAnswer: 'Shapes or colours repeating in order',
        explanation: 'A pattern repeats shapes or colours following a steady rule.',
      },
      {
        id: 'g5a-ex2',
        prompt: 'If you fold a diamond shape down the middle and both halves match, the shape has:',
        type: 'mcq',
        options: ['Symmetry', 'Noise', 'Weight', 'Shadow'],
        correctAnswer: 'Symmetry',
        explanation: 'Mirror-matching halves show symmetry.',
      },
      {
        id: 'g5a-ex3',
        prompt: 'Which traditional PNG bag is famous for woven geometric patterns?',
        type: 'mcq',
        options: ['Bilum', 'Plastic sack', 'Cardboard box', 'Tin bucket'],
        correctAnswer: 'Bilum',
        explanation: 'The bilum is iconic across Papua New Guinea for its hand-woven patterns.',
      },
      {
        id: 'g5a-ex4',
        prompt: 'Which shape comes next: Triangle, Triangle, Square, Triangle, Triangle, ___?',
        type: 'mcq',
        options: ['Triangle', 'Square', 'Circle', 'Star'],
        correctAnswer: 'Square',
        explanation: 'The rule is two triangles followed by one square.',
      },
      {
        id: 'g5a-ex5',
        prompt: 'What is a single repeated shape inside a larger artwork called?',
        type: 'fill',
        correctAnswer: 'motif',
        explanation: 'A motif is the single repeated design unit.',
      },
    ],
    realLifeActivity: {
      title: 'Leaf & Stick Stamp Pattern Strip',
      materials: ['Plain paper or scrap cardboard', 'Crayons, charcoal, or safe leaf juice/paint'],
      instructions:
        'Draw a 20 cm border strip in your book. Fill it with your own repeating PNG diamond and zig-zag motif using three earth colours.',
    },
    quickRevision: [
      'Patterns repeat shapes or colours in a clear rule.',
      'Symmetry means both sides match like a mirror.',
      'Traditional PNG crafts use geometric motifs and rich natural colours.',
    ],
    assessment: [
      {
        id: 'g5a-as1',
        prompt: 'Which word means both halves of a shape match evenly?',
        type: 'mcq',
        options: ['Symmetry', 'Roughness', 'Volume', 'Speed'],
        correctAnswer: 'Symmetry',
        explanation: 'Symmetry means balanced, mirror-matching halves.',
      },
      {
        id: 'g5a-as2',
        prompt: 'What comes next: Red, Gold, Black, Red, Gold, ___?',
        type: 'fill',
        correctAnswer: 'Black',
        explanation: 'The repeating sequence is Red, Gold, Black.',
      },
      {
        id: 'g5a-as3',
        prompt: 'Name one traditional PNG craft that displays carved patterns:',
        type: 'fill',
        correctAnswer: 'kundu drum',
        explanation: 'Kundu drums, canoes, and bowls often feature carved traditional patterns.',
      },
    ],
  },

  'lesson-g5-health-hygiene': {
    id: 'lesson-g5-health-hygiene',
    grade: 5,
    subject: 'Health',
    topic: 'Clean Drinking Water & Personal Hygiene',
    classification: 'PNG SBC Core',
    title: 'Health: Clean Water, Handwashing & Keeping Our Bodies Strong',
    learningObjective:
      'By the end of this lesson, you will explain why safe drinking water and proper handwashing prevent illness.',
    introduction:
      'Staying healthy lets us come to school ready to learn, play sports, and help our families. Two of the strongest habits we can practise every single day cost almost nothing: washing hands with soap and drinking clean, safe water.',
    hardWords: [
      { word: 'Hygiene', meaning: 'Clean habits that keep our bodies, clothes, and surroundings free from germs.' },
      { word: 'Germs', meaning: 'Tiny living things too small to see that can cause sickness if they enter our body.' },
      { word: 'Boil', meaning: 'Heat water until bubbles rise to kill harmful germs.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: When to Wash Your Hands',
        explanation:
          'Always wash hands with clean water and soap before eating or touching food, after using the toilet, and after playing outdoors or caring for animals.',
      },
      {
        heading: 'Step 2: Making Water Safe to Drink',
        explanation:
          'River or tank water can sometimes hold hidden germs. Boiling water until it bubbles, using clean covered containers, and keeping animals away from water sources protects the whole family.',
      },
    ],
    examples: [
      { title: 'Example 1: Before Lunch at School', detail: 'Washing hands for 20 seconds with soap before eating kaukau or fruit.' },
      { title: 'Example 2: Rainwater Tank Care', detail: 'Keeping the tank lid shut and tap clean so mosquitoes and dirt stay out.' },
      { title: 'Example 3: Boiling Creek Water', detail: 'Letting boiled water cool in a covered clean jug before drinking.' },
    ],
    visualLearning: {
      type: 'healthy-plate',
      title: 'Interactive Daily Hygiene & Healthy Meal Builder',
      caption: 'Build a healthy PNG daily routine combining safe water, hygiene steps, and balanced local foods.',
    },
    guidedPractice: [
      {
        question: 'Why is water that looks clear not always safe to drink straight from a creek?',
        steps: [
          'Germs are invisible to our eyes.',
          'Even clear water can carry germs from upstream.',
          'Boiling kills those germs.',
        ],
        answer: 'Invisible germs can live in clear water unless it is boiled or treated.',
      },
      {
        question: 'How long should you scrub your hands with soap and water?',
        steps: ['Rub palms, backs of hands, between fingers, and thumbs for about 20 seconds.'],
        answer: 'About 20 seconds',
      },
    ],
    independentExercises: [
      {
        id: 'g5h-ex1',
        prompt: 'Which habit best removes germs from your hands before eating?',
        type: 'mcq',
        options: ['Wiping on your shirt', 'Washing with soap and clean water', 'Shaking hands quickly', 'Blowing on fingers'],
        correctAnswer: 'Washing with soap and clean water',
        explanation: 'Soap and clean water lift and wash away germs.',
      },
      {
        id: 'g5h-ex2',
        prompt: 'What is a reliable way to kill germs in creek water before drinking?',
        type: 'mcq',
        options: ['Boiling it and letting it cool', 'Shaking it in a bottle', 'Leaving it uncovered', 'Adding sand'],
        correctAnswer: 'Boiling it and letting it cool',
        explanation: 'Boiling water kills harmful germs.',
      },
      {
        id: 'g5h-ex3',
        prompt: 'When MUST you always wash your hands?',
        type: 'mcq',
        options: ['After using the toilet', 'Before eating', 'Both before eating and after using the toilet', 'Only on Sundays'],
        correctAnswer: 'Both before eating and after using the toilet',
        explanation: 'Both times are essential for preventing stomach illness.',
      },
      {
        id: 'g5h-ex4',
        prompt: 'Why should drinking water jugs be kept covered?',
        type: 'mcq',
        options: ['To keep dust, flies, and germs out', 'To make the jug heavier', 'To hide the water', 'To warm the water'],
        correctAnswer: 'To keep dust, flies, and germs out',
        explanation: 'Covers stop flies and dust from contaminating clean water.',
      },
      {
        id: 'g5h-ex5',
        prompt: 'What word describes tiny living things too small to see that can make us sick?',
        type: 'fill',
        correctAnswer: 'germs',
        explanation: 'Germs are microscopic organisms that can cause disease.',
      },
    ],
    realLifeActivity: {
      title: 'Home Water & Handwashing Spot Check',
      materials: ['Soap', 'Clean water', 'A clean towel or air-dry'],
      instructions:
        'Check your family’s handwashing area at home. Practise the 20-second soap wash and teach a younger brother or sister the five steps.',
    },
    quickRevision: [
      'Wash hands with soap before eating and after using the toilet.',
      'Boil unsafe water and store drinking water in clean, covered containers.',
      'Good hygiene protects you, your family, and your classmates.',
    ],
    assessment: [
      {
        id: 'g5h-as1',
        prompt: 'Which combination cleans hands properly?',
        type: 'mcq',
        options: ['Clean water and soap', 'Cold water alone for 2 seconds', 'Dry leaves', 'Dust'],
        correctAnswer: 'Clean water and soap',
        explanation: 'Soap and clean water together remove germs effectively.',
      },
      {
        id: 'g5h-as2',
        prompt: 'True or False: Clear creek water never contains germs.',
        type: 'fill',
        correctAnswer: 'False',
        explanation: 'False — germs are invisible, so clear water may still need boiling.',
      },
      {
        id: 'g5h-as3',
        prompt: 'How many seconds should a proper handwash take?',
        type: 'fill',
        correctAnswer: '20',
        explanation: '20 seconds of scrubbing cleans palms, fingers, and thumbs.',
      },
    ],
  },

  // GRADE 6 STARTER LESSONS
  'lesson-g6-math-percentages': {
    id: 'lesson-g6-math-percentages',
    grade: 6,
    subject: 'Mathematics',
    topic: 'Fractions, Percentages & Market Discounts',
    classification: 'PNG SBC Core',
    title: 'Mathematics: Connecting Fractions and Percentages in PNG Trade Stores',
    learningObjective:
      'By the end of this lesson, you will convert common fractions to percentages and calculate simple percentage discounts in Kina (K) for Grade 7 readiness.',
    introduction:
      'In Grade 6, you step into Senior Primary problem-solving! When a trade store advertises "25% off" or a class test says you scored 80%, percentages tell us how many parts out of 100 we have.',
    hardWords: [
      { word: 'Percent (%)', meaning: '"Out of 100". So 50% means 50 out of 100, which is half.' },
      { word: 'Discount', meaning: 'An amount taken off the normal price of an item.' },
      { word: 'Equivalent', meaning: 'Different ways of writing the exact same value, like 1/2 = 0.5 = 50%.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Meaning of Percent',
        explanation:
          '"Per cent" means out of 100. If a school uniform costs K100 and there is a 10% discount, you save K10 out of K100 and pay K90.',
      },
      {
        heading: 'Step 2: Key Benchmark Conversions',
        explanation:
          'Memorise these helpful equivalents after understanding them: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, and 1/10 = 10%. Notice that 10% of any Kina amount is easy—just divide by 10!',
      },
      {
        heading: 'Step 3: Solving Two-Step Store Problems',
        explanation:
          'Suppose a backpack costs K40 and is on sale for 25% off. Since 25% = 1/4, find 1/4 of K40 = K10 off. Then subtract: K40 − K10 = K30 sale price.',
      },
    ],
    examples: [
      { title: 'Example 1: 50% Off School Shoes', detail: 'Normal price K60. 50% is 1/2. 1/2 of K60 = K30 discount, so you pay K30.' },
      { title: 'Example 2: 10% Savings Deposit', detail: 'A student earns K50 selling vegetables and saves 10%. 10% of K50 = K5 saved.' },
      { title: 'Example 3: Exam Score Percentage', detail: 'Scoring 15 out of 20 = 3/4 = 75%.' },
    ],
    visualLearning: {
      type: 'kina-market',
      title: 'Interactive Kina Discount & Percentage Bar',
      caption: 'Adjust the item price in Kina and the percentage discount to see how the fraction bar splits into savings and final cost.',
    },
    guidedPractice: [
      {
        question: 'A textbook costs K20. A bookstore offers a 10% discount. What is the new price?',
        steps: [
          '10% is 1/10.',
          'Find 10% of K20: K20 ÷ 10 = K2 discount.',
          'Subtract the discount from the normal price: K20 − K2 = K18.',
        ],
        answer: 'K18',
      },
      {
        question: 'Convert 3/4 into a percentage.',
        steps: ['We know 1/4 = 25%.', 'So 3/4 = 3 × 25% = 75%.'],
        answer: '75%',
      },
    ],
    independentExercises: [
      {
        id: 'g6m-ex1',
        prompt: 'What percentage is equal to 1/4?',
        type: 'mcq',
        options: ['10%', '20%', '25%', '40%'],
        correctAnswer: '25%',
        explanation: '100 ÷ 4 = 25, so 1/4 = 25%.',
      },
      {
        id: 'g6m-ex2',
        prompt: 'Find 10% of K80.',
        type: 'mcq',
        options: ['K4', 'K8', 'K10', 'K16'],
        correctAnswer: 'K8',
        explanation: 'To find 10%, divide by 10: K80 ÷ 10 = K8.',
      },
      {
        id: 'g6m-ex3',
        prompt: 'A football costs K40. It has a 50% discount. How much do you pay?',
        type: 'mcq',
        options: ['K10', 'K20', 'K30', 'K35'],
        correctAnswer: 'K20',
        explanation: '50% is half. Half of K40 is K20.',
      },
      {
        id: 'g6m-ex4',
        prompt: 'Which fraction equals 75%?',
        type: 'mcq',
        options: ['1/2', '2/3', '3/4', '4/5'],
        correctAnswer: '3/4',
        explanation: '3 quarters out of 4 is 75 out of 100 (75%).',
      },
      {
        id: 'g6m-ex5',
        prompt: 'A shirt costs K20 and is discounted by 25%. What is the final price in Kina? (Write e.g. K15)',
        type: 'fill',
        correctAnswer: 'K15',
        explanation: '25% of K20 = K5 off. K20 − K5 = K15.',
      },
    ],
    realLifeActivity: {
      title: 'Trade Store Price Comparison',
      materials: ['Exercise book', 'Pencil'],
      instructions:
        'Look at prices of 3 household items at a local store or market (e.g. rice, soap, tinned fish). Calculate what 10% off each item would save your family in Kina.',
    },
    quickRevision: [
      'Percent (%) means out of 100.',
      '1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/10 = 10%.',
      'Always read carefully whether a question asks for the discount saved OR the final price after subtracting.',
    ],
    assessment: [
      {
        id: 'g6m-as1',
        prompt: 'What is 25% of K100?',
        type: 'mcq',
        options: ['K10', 'K25', 'K50', 'K75'],
        correctAnswer: 'K25',
        explanation: '25% means 25 out of 100, so K25.',
      },
      {
        id: 'g6m-as2',
        prompt: 'If you score 18 out of 20 on a quiz, what is your percentage? (Hint: 18/20 = 90/100)',
        type: 'mcq',
        options: ['80%', '85%', '90%', '95%'],
        correctAnswer: '90%',
        explanation: 'Multiply top and bottom by 5: 18×5 = 90 out of 100 = 90%.',
      },
      {
        id: 'g6m-as3',
        prompt: 'What is 10% of K120? (Write K...)',
        type: 'fill',
        correctAnswer: 'K12',
        explanation: 'K120 ÷ 10 = K12.',
      },
    ],
  },

  'lesson-g6-english-paragraphs': {
    id: 'lesson-g6-english-paragraphs',
    grade: 6,
    subject: 'English',
    topic: 'Paragraph Writing & Adverbs in Context',
    classification: 'PNG SBC Core',
    title: 'English: Writing Strong Paragraphs & Using Adverbs Accurately',
    learningObjective:
      'By the end of this lesson, you will structure a clear paragraph with a topic sentence, supporting details, and a concluding sentence, enriched with adverbs.',
    introduction:
      'As you prepare for Grade 7, teachers look for writing that is well-organised—not just single sentences, but focused paragraphs where every sentence works together around one main idea.',
    hardWords: [
      { word: 'Topic sentence', meaning: 'The opening sentence that states the main idea of the whole paragraph.' },
      { word: 'Supporting details', meaning: 'Middle sentences that give facts, reasons, or examples explaining the topic sentence.' },
      { word: 'Adverb', meaning: 'A word that describes a verb—telling how, when, or where an action happens (like carefully, yesterday, outside).' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: The Three-Part Paragraph Frame',
        explanation:
          'A strong paragraph has three parts: (1) Topic Sentence (main idea), (2) 2–3 Supporting Details (evidence or examples), and (3) Concluding Sentence (wraps up the idea).',
      },
      {
        heading: 'Step 2: Using Adverbs to Show Precision',
        explanation:
          'Instead of just writing "The students worked", write "The students worked carefully during science." "Carefully" is an adverb telling us HOW they worked.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Topic Sentence',
        detail: '"Our school vegetable garden teaches us valuable lessons every week."',
      },
      {
        title: 'Example 2: Supporting Detail with Adverb',
        detail: '"Every morning, Grade 6 students water the young cabbages gently before assembly."',
      },
      {
        title: 'Example 3: Concluding Sentence',
        detail: '"Thanks to our teamwork, the garden provides healthy food for our school lunch."',
      },
    ],
    visualLearning: {
      type: 'sentence-blocks',
      title: 'Interactive Paragraph & Adverb Builder',
      caption: 'Practise choosing precise adverbs and linking ideas into clear, expressive sentences.',
    },
    guidedPractice: [
      {
        question: 'Identify the adverb in: "The canoe glided smoothly across the calm harbour."',
        steps: [
          'Find the verb: "glided".',
          'Ask: HOW did it glide? "Smoothly".',
          'So "smoothly" is the adverb.',
        ],
        answer: 'smoothly',
      },
      {
        question: 'Which sentence does NOT belong in a paragraph about keeping our school clean?',
        steps: [
          'Sentence A: Students place rubbish in bins every afternoon.',
          'Sentence B: I like eating pineapple on Saturday.',
          'Sentence B is about fruit, not keeping the school clean.',
        ],
        answer: 'Sentence B',
      },
    ],
    independentExercises: [
      {
        id: 'g6e-ex1',
        prompt: 'What is the job of the topic sentence in a paragraph?',
        type: 'mcq',
        options: ['To introduce the main idea', 'To end the story', 'To list spelling words', 'To ask for lunch'],
        correctAnswer: 'To introduce the main idea',
        explanation: 'The topic sentence states the main idea of the paragraph.',
      },
      {
        id: 'g6e-ex2',
        prompt: 'Which word is an ADVERB in: "She spoke politely to the village elder."',
        type: 'mcq',
        options: ['She', 'spoke', 'politely', 'elder'],
        correctAnswer: 'politely',
        explanation: '"Politely" tells us HOW she spoke.',
      },
      {
        id: 'g6e-ex3',
        prompt: 'Which adverb tells WHEN an action happened?',
        type: 'mcq',
        options: ['yesterday', 'quietly', 'brightly', 'heavy'],
        correctAnswer: 'yesterday',
        explanation: '"Yesterday" tells when the verb occurred.',
      },
      {
        id: 'g6e-ex4',
        prompt: 'A well-written paragraph should focus on:',
        type: 'mcq',
        options: ['One clear main idea', 'Ten unrelated topics', 'Only single words', 'No punctuation'],
        correctAnswer: 'One clear main idea',
        explanation: 'Keeping one main idea per paragraph makes writing easy to follow.',
      },
      {
        id: 'g6e-ex5',
        prompt: 'Type the adverb in: "The choir sang joyfully on Independence Day."',
        type: 'fill',
        correctAnswer: 'joyfully',
        explanation: '"Joyfully" describes how the choir sang.',
      },
    ],
    realLifeActivity: {
      title: 'My Community Hero Paragraph',
      materials: ['Exercise book', 'Pen or pencil'],
      instructions:
        'Write one 5-sentence paragraph about someone helpful in your community (a teacher, nurse, farmer, or parent). Underline your topic sentence and circle two adverbs you used.',
    },
    quickRevision: [
      'A paragraph has a Topic Sentence, Supporting Details, and a Concluding Sentence.',
      'All sentences in one paragraph must stay on the same main idea.',
      'Adverbs describe verbs by telling how, when, or where.',
    ],
    assessment: [
      {
        id: 'g6e-as1',
        prompt: 'Which part of a paragraph gives facts and examples supporting the main idea?',
        type: 'mcq',
        options: ['Title', 'Supporting details', 'Signature', 'Margin'],
        correctAnswer: 'Supporting details',
        explanation: 'Supporting details explain and back up the topic sentence.',
      },
      {
        id: 'g6e-as2',
        prompt: 'Identify the adverb: "The rain fell heavily overnight."',
        type: 'mcq',
        options: ['rain', 'fell', 'heavily', 'the'],
        correctAnswer: 'heavily',
        explanation: '"Heavily" describes how the rain fell.',
      },
      {
        id: 'g6e-as3',
        prompt: 'True or False: Every sentence in a paragraph should connect to the topic sentence.',
        type: 'fill',
        correctAnswer: 'True',
        explanation: 'True — staying focused on the topic keeps your paragraph clear.',
      },
    ],
  },

  'lesson-g6-mal-budget': {
    id: 'lesson-g6-mal-budget',
    grade: 6,
    subject: 'Making a Living',
    topic: 'Needs, Wants & Family Market Budgeting in Kina',
    classification: 'PNG SBC Core',
    title: 'Making a Living: Budgeting, Saving & Running a Small Market Table',
    learningObjective:
      'By the end of this lesson, you will distinguish needs from wants, prepare a simple Kina budget, and calculate profit from buying and selling.',
    introduction:
      'In Grade 6 Making a Living, we learn practical skills that help families and communities thrive. Whether your family sells garden produce, fish, or crafts at a PNG market, knowing how to budget and save in Kina turns hard work into lasting security.',
    hardWords: [
      { word: 'Needs', meaning: 'Essential things people must have to live safely and healthily (clean water, nutritious food, shelter, school basics).' },
      { word: 'Wants', meaning: 'Extra things that are nice to have but not essential (lollies, extra toys, fizzy drinks).' },
      { word: 'Profit', meaning: 'The money left over after subtracting all your costs from the total sales money received.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Putting Needs Before Wants',
        explanation:
          'Every budget starts by paying for needs first—rice, garden tools, soap, and school exercise books—before spending Kina on wants.',
      },
      {
        heading: 'Step 2: Calculating Sales, Costs, and Profit',
        explanation:
          'Suppose Anna spends K20 to buy coconuts and bus fare to the market. She sells all coconuts for K35. Her Profit = K35 (Sales) − K20 (Costs) = K15.',
      },
      {
        heading: 'Step 3: Saving Part of Your Profit',
        explanation:
          'Smart young entrepreneurs do not spend all their profit at once. Saving a portion (for example, K5 out of K15) builds emergency savings or funds to grow the business next week.',
      },
    ],
    examples: [
      { title: 'Example 1: School Canteen Decision', detail: 'Choosing a K2 banana and water (need) instead of K2 lolly water (want).' },
      { title: 'Example 2: Kaukau Stall Profit', detail: 'Costs K15 for bags/transport, total sales K32 -> Profit = K17.' },
      { title: 'Example 3: Weekly Saving Goal', detail: 'Saving K4 every Friday for 5 weeks gives 5 × K4 = K20.' },
    ],
    visualLearning: {
      type: 'making-living-budget',
      title: 'Interactive PNG Market Stall Budget Planner',
      caption: 'Adjust stall costs, sales prices in Kina, and weekly savings to see profit and savings grow.',
    },
    guidedPractice: [
      {
        question: 'Tom spends K12 on flour and oil to bake buns. He sells all buns for K25. What is his profit?',
        steps: [
          'Total Sales = K25.',
          'Total Costs = K12.',
          'Profit = Sales − Costs = K25 − K12 = K13.',
        ],
        answer: 'K13',
      },
      {
        question: 'Sort these into Needs and Wants: Clean drinking water, Sugary soda, School pencil.',
        steps: [
          'Clean drinking water -> Need.',
          'School pencil -> Need for learning.',
          'Sugary soda -> Want.',
        ],
        answer: 'Needs: water, pencil; Want: sugary soda',
      },
    ],
    independentExercises: [
      {
        id: 'g6mal-ex1',
        prompt: 'Which item is a NEED rather than a want?',
        type: 'mcq',
        options: ['Clean drinking water', 'Video game', 'Bubblegum', 'Fancy sunglasses'],
        correctAnswer: 'Clean drinking water',
        explanation: 'Clean water is essential for health and survival.',
      },
      {
        id: 'g6mal-ex2',
        prompt: 'If total market sales are K40 and costs were K18, what is the profit?',
        type: 'mcq',
        options: ['K58', 'K22', 'K18', 'K32'],
        correctAnswer: 'K22',
        explanation: 'Profit = K40 − K18 = K22.',
      },
      {
        id: 'g6mal-ex3',
        prompt: 'Why is saving part of your profit important?',
        type: 'mcq',
        options: ['It helps in emergencies and grows future work', 'Money disappears in a jar', 'So you never buy needs', 'It lowers your sales'],
        correctAnswer: 'It helps in emergencies and grows future work',
        explanation: 'Savings protect families during emergencies and fund future projects.',
      },
      {
        id: 'g6mal-ex4',
        prompt: 'If a student saves K3 each week for 6 weeks, how much is saved in total?',
        type: 'mcq',
        options: ['K9', 'K15', 'K18', 'K21'],
        correctAnswer: 'K18',
        explanation: '6 × K3 = K18.',
      },
      {
        id: 'g6mal-ex5',
        prompt: 'Complete the formula: Profit = Total Sales − ___',
        type: 'fill',
        correctAnswer: 'Costs',
        explanation: 'Profit equals total sales minus all costs.',
      },
    ],
    realLifeActivity: {
      title: 'Family Weekly Needs & Savings Plan',
      materials: ['Notebook', 'Pencil'],
      instructions:
        'List 4 needs your family buys each week and estimate their cost in Kina. Talk with a parent about one smart way to save K2–K5 each week.',
    },
    quickRevision: [
      'Always prioritise Needs before Wants in a budget.',
      'Profit = Total Sales − Total Costs.',
      'Saving a small part of profit every week builds lasting financial security.',
    ],
    assessment: [
      {
        id: 'g6mal-as1',
        prompt: 'Maria spends K25 on garden seeds and sells vegetables for K60. What is her profit?',
        type: 'mcq',
        options: ['K85', 'K35', 'K25', 'K45'],
        correctAnswer: 'K35',
        explanation: 'K60 − K25 = K35.',
      },
      {
        id: 'g6mal-as2',
        prompt: 'Which is a WANT?',
        type: 'mcq',
        options: ['Nutritious food', 'Soap', 'Sweet lollies', 'School exercise book'],
        correctAnswer: 'Sweet lollies',
        explanation: 'Sweet lollies are an extra treat (want), not a basic need.',
      },
      {
        id: 'g6mal-as3',
        prompt: 'If you save K5 a week for 4 weeks, how much do you have? (Write K...)',
        type: 'fill',
        correctAnswer: 'K20',
        explanation: '4 × K5 = K20.',
      },
    ],
  },

  'lesson-g6-science-soil': {
    id: 'lesson-g6-science-soil',
    grade: 6,
    subject: 'Science',
    topic: 'Soil Health, Water Conservation & Environment',
    classification: 'PNG SBC Core',
    title: 'Science: Soil Types, Composting & Protecting PNG Gardens',
    learningObjective:
      'By the end of this lesson, you will compare sandy, clay, and loam soils and design a simple experiment to test how water drains through soil.',
    introduction:
      'Healthy soil feeds every village and town across Papua New Guinea. When farmers plant kaukau, taro, or bananas, they look carefully at soil colour, texture, and how well it holds moisture.',
    hardWords: [
      { word: 'Loam', meaning: 'Rich, dark garden soil with a balanced mix of sand, clay, and decayed plant matter (humus).' },
      { word: 'Humus', meaning: 'Dark nutrients formed when leaves, peelings, and plants break down naturally.' },
      { word: 'Erosion', meaning: 'When heavy rain or wind washes away fertile topsoil.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Three Main Soil Types',
        explanation:
          'Sandy soil has large gritty grains and drains water very fast. Clay soil feels sticky when wet and holds too much water. Loam soil is dark, crumbly, and holds just the right amount of water and air for plant roots!',
      },
      {
        heading: 'Step 2: Preventing Soil Erosion in PNG Hillsides',
        explanation:
          'Planting vetiver grass, keeping tree roots in place, and adding mulch (dry leaves) stops heavy tropical rain from washing away fertile soil.',
      },
    ],
    examples: [
      { title: 'Example 1: Coastal Beach Sand', detail: 'Water pours straight through sandy soil in seconds.' },
      { title: 'Example 2: Riverbank Clay', detail: 'Sticky clay used for traditional Motu or Sepik pottery.' },
      { title: 'Example 3: Highland Garden Loam', detail: 'Dark crumbly soil rich in composted leaves where kaukau grows well.' },
    ],
    visualLearning: {
      type: 'water-cycle',
      title: 'PNG Valley Soil & Water Flow Study',
      caption: 'Explore how mountain rainforest cover slows rainfall runoff and protects valley taro gardens.',
      imagePath: '/src/assets/images/visual_png_water_cycle_1796696215314.jpg',
    },
    guidedPractice: [
      {
        question: 'Why do garden crops grow best in loam rather than pure sand?',
        steps: ['Sand loses water too fast.', 'Loam holds both moisture and humus nutrients for roots.'],
        answer: 'Loam holds the right balance of water, air, and humus nutrients.',
      },
      {
        question: 'How does laying dry banana leaves (mulch) over garden soil help?',
        steps: ['Mulch shields soil from heavy rain drops and keeps moisture in under hot sun.'],
        answer: 'It reduces erosion and keeps soil moist.',
      },
    ],
    independentExercises: [
      {
        id: 'g6s-ex1',
        prompt: 'Which soil type is best for growing most garden vegetables?',
        type: 'mcq',
        options: ['Pure sand', 'Loam', 'Gravel', 'Hard clay'],
        correctAnswer: 'Loam',
        explanation: 'Loam combines sand, clay, and rich humus.',
      },
      {
        id: 'g6s-ex2',
        prompt: 'What do we call dark nutrients from rotted leaves and kitchen peelings?',
        type: 'mcq',
        options: ['Humus', 'Plastic', 'Salt', 'Chalk'],
        correctAnswer: 'Humus',
        explanation: 'Humus enriches soil naturally.',
      },
      {
        id: 'g6s-ex3',
        prompt: 'What happens when heavy rain washes away uncovered hillside soil?',
        type: 'mcq',
        options: ['Condensation', 'Soil erosion', 'Multiplication', 'Composting'],
        correctAnswer: 'Soil erosion',
        explanation: 'Erosion removes valuable topsoil.',
      },
      {
        id: 'g6s-ex4',
        prompt: 'Which soil feels sticky when wet and is used to shape clay pots?',
        type: 'mcq',
        options: ['Clay soil', 'Sand', 'Gravel', 'Ash'],
        correctAnswer: 'Clay soil',
        explanation: 'Clay particles stick tightly together when wet.',
      },
      {
        id: 'g6s-ex5',
        prompt: 'True or False: Tree roots help hold soil in place during heavy rain.',
        type: 'fill',
        correctAnswer: 'True',
        explanation: 'True — roots anchor soil and reduce erosion.',
      },
    ],
    realLifeActivity: {
      title: 'Jar Soil Layer Investigation',
      materials: ['1 clear plastic jar', 'A handful of garden soil', 'Clean water'],
      instructions:
        'Put soil halfway into the jar, fill with water, shake gently, and let it settle for 30 minutes. Observe the heavy sand at the bottom and dark humus floating near the top!',
    },
    quickRevision: [
      'Sandy soil drains fast; clay holds water tightly; loam is balanced and fertile.',
      'Humus from compost feeds plants naturally.',
      'Planting trees and using mulch protects PNG gardens from erosion.',
    ],
    assessment: [
      {
        id: 'g6s-as1',
        prompt: 'Which soil lets water pass through fastest?',
        type: 'mcq',
        options: ['Sandy soil', 'Clay soil', 'Loam', 'Mud'],
        correctAnswer: 'Sandy soil',
        explanation: 'Large gaps between sand grains let water drain rapidly.',
      },
      {
        id: 'g6s-as2',
        prompt: 'What helps stop soil erosion on steep gardens?',
        type: 'mcq',
        options: ['Cutting all trees', 'Planting grass strips and keeping mulch', 'Burning leaves bare', 'Pouring oil'],
        correctAnswer: 'Planting grass strips and keeping mulch',
        explanation: 'Plants and mulch hold soil firmly during rain.',
      },
      {
        id: 'g6s-as3',
        prompt: 'Name the balanced garden soil containing sand, clay, and humus:',
        type: 'fill',
        correctAnswer: 'Loam',
        explanation: 'Loam is the ideal garden soil.',
      },
    ],
  },

  'lesson-g6-social-independence': {
    id: 'lesson-g6-social-independence',
    grade: 6,
    subject: 'Social Science',
    topic: 'PNG Independence, Leadership & National Identity',
    classification: 'PNG SBC Core',
    title: 'Social Science: PNG Independence (1975) & Good Citizenship',
    learningObjective:
      'By the end of this lesson, you will explain the meaning of Papua New Guinea’s independence on 16 September 1975 and the responsibilities of citizens.',
    introduction:
      'Every September 16th, schools across Papua New Guinea raise the red, black, and gold flag featuring the Bird of Paradise and the Southern Cross. Understanding how our nation became independent helps us become thoughtful future leaders.',
    hardWords: [
      { word: 'Independence', meaning: 'When a country governs itself and makes its own laws.' },
      { word: 'Constitution', meaning: 'The highest set of rules and values guiding a nation.' },
      { word: 'Democracy', meaning: 'A system where citizens choose their leaders by voting fairly.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Becoming an Independent Nation',
        explanation:
          'On 16 September 1975, Papua New Guinea gained peaceful independence, led by our first Prime Minister, Grand Chief Sir Michael Somare.',
      },
      {
        heading: 'Step 2: National Symbols & Unity in Diversity',
        explanation:
          'Our national flag (designed by Susan Karike), national anthem ("O Arise All You Sons"), and motto "Unity in Diversity" remind us that hundreds of distinct cultures stand together as one country.',
      },
    ],
    examples: [
      { title: 'Example 1: National Flag Symbols', detail: 'Red and black represent traditional art colours; the golden Bird of Paradise represents freedom and unity.' },
      { title: 'Example 2: School Prefect Voting', detail: 'Students voting fairly for school captains practises democracy.' },
      { title: 'Example 3: Obeying Community Rules', detail: 'Caring for public parks, roads, and school desks shows active citizenship.' },
    ],
    visualLearning: {
      type: 'png-provinces',
      title: 'PNG Regions & National Unity Explorer',
      caption: 'See how all four regions and 22 province-level areas unite under PNG’s Constitution.',
    },
    guidedPractice: [
      {
        question: 'Who was Papua New Guinea’s first Prime Minister in 1975?',
        steps: ['Think of the leader known as the Father of the Nation.', 'Grand Chief Sir Michael Somare.'],
        answer: 'Sir Michael Somare',
      },
      {
        question: 'Why is Susan Karike honoured in PNG history?',
        steps: ['She designed Papua New Guinea’s national flag while a young student in 1971.'],
        answer: 'She designed PNG’s national flag.',
      },
    ],
    independentExercises: [
      {
        id: 'g6ss-ex1',
        prompt: 'On what date did Papua New Guinea gain independence?',
        type: 'mcq',
        options: ['16 September 1975', '1 January 1980', '25 December 1970', '10 October 1990'],
        correctAnswer: '16 September 1975',
        explanation: 'PNG achieved peaceful independence on 16 September 1975.',
      },
      {
        id: 'g6ss-ex2',
        prompt: 'Which bird appears on Papua New Guinea’s national flag?',
        type: 'mcq',
        options: ['Eagle', 'Raggiana Bird of Paradise', 'Seagull', 'Pelican'],
        correctAnswer: 'Raggiana Bird of Paradise',
        explanation: 'The golden Bird of Paradise symbolises PNG’s spirit and freedom.',
      },
      {
        id: 'g6ss-ex3',
        prompt: 'How do citizens in a democracy choose Members of Parliament?',
        type: 'mcq',
        options: ['By peaceful voting in elections', 'By guessing numbers', 'By running a race', 'By luck'],
        correctAnswer: 'By peaceful voting in elections',
        explanation: 'Citizens vote in free elections to choose representatives.',
      },
      {
        id: 'g6ss-ex4',
        prompt: 'Who designed the PNG national flag?',
        type: 'mcq',
        options: ['Susan Karike', 'Queen Elizabeth', 'Captain Cook', 'John Guise'],
        correctAnswer: 'Susan Karike',
        explanation: 'Susan Karike designed the national flag as a 15-year-old student.',
      },
      {
        id: 'g6ss-ex5',
        prompt: 'Which star constellation appears in white on the black half of the PNG flag?',
        type: 'fill',
        correctAnswer: 'Southern Cross',
        explanation: 'The five white stars form the Southern Cross.',
      },
    ],
    realLifeActivity: {
      title: 'Flag Symbol Sketch & Meaning Card',
      materials: ['Paper', 'Red, black, and yellow crayons/pencils'],
      instructions:
        'Draw PNG’s national flag carefully and label the Bird of Paradise and the Southern Cross. Write two sentences explaining how you can be a good citizen at school.',
    },
    quickRevision: [
      'PNG gained peaceful independence on 16 September 1975.',
      'Sir Michael Somare was our first Prime Minister; Susan Karike designed our flag.',
      'Good citizens respect laws, care for shared property, and treat all cultures fairly.',
    ],
    assessment: [
      {
        id: 'g6ss-as1',
        prompt: 'What year did PNG become an independent nation?',
        type: 'fill',
        correctAnswer: '1975',
        explanation: 'PNG became independent on 16 September 1975.',
      },
      {
        id: 'g6ss-as2',
        prompt: 'What does "Unity in Diversity" mean for PNG?',
        type: 'mcq',
        options: [
          'Different cultures living together respectfully as one nation',
          'Everyone speaking only one language',
          'Closing provincial borders',
          'Forgetting traditional dances',
        ],
        correctAnswer: 'Different cultures living together respectfully as one nation',
        explanation: 'It celebrates PNG’s many cultures working together in peace.',
      },
      {
        id: 'g6ss-as3',
        prompt: 'Who was PNG’s first Prime Minister?',
        type: 'mcq',
        options: ['Sir Michael Somare', 'Sir Julius Chan', 'Susan Karike', 'Sir John Guise'],
        correctAnswer: 'Sir Michael Somare',
        explanation: 'Grand Chief Sir Michael Somare served as PNG’s first Prime Minister.',
      },
    ],
  },

  'lesson-g6-hpe-nutrition': {
    id: 'lesson-g6-hpe-nutrition',
    grade: 6,
    subject: 'Health and Physical Education',
    topic: 'Balanced PNG Nutrition & Active Fitness',
    classification: 'PNG SBC Core',
    title: 'Health & PE: Local PNG Food Groups & Daily Fitness',
    learningObjective:
      'By the end of this lesson, you will classify local PNG foods into energy, body-building, and protective groups, and explain safe warm-ups for physical fitness.',
    introduction:
      'In Grade 6, Health and Physical Education work hand in hand! Just like a canoe needs both a strong hull and a steady paddle, your body needs nutritious local food and regular physical activity to stay energetic.',
    hardWords: [
      { word: 'Energy foods', meaning: 'Foods like kaukau, taro, sago, rice, and bananas that fuel our movement.' },
      { word: 'Body-building foods', meaning: 'Protein foods like fish, eggs, beans, peanuts, and chicken that grow strong muscles.' },
      { word: 'Protective foods', meaning: 'Greens (like aibika), pawpaw, oranges, and tomatoes packed with vitamins that fight sickness.' },
    ],
    letsLearn: [
      {
        heading: 'Step 1: Three Food Groups on Your PNG Plate',
        explanation:
          'A balanced meal includes all three groups: Energy food (e.g. boiled kaukau), Body-building food (e.g. grilled fish or peanuts), and Protective food (e.g. steamed aibika greens and pawpaw).',
      },
      {
        heading: 'Step 2: Safe Warm-Up & Active Play',
        explanation:
          'Before running or playing netball, touch rugby, or volleyball, spend 5 minutes doing gentle stretches and light jogging so muscles warm up and avoid sprains.',
      },
    ],
    examples: [
      { title: 'Example 1: Balanced Village Dinner', detail: 'Taro (Energy) + Reef fish (Body-building) + Aibika greens (Protective).' },
      { title: 'Example 2: Pre-Game Warm-Up', detail: 'Arm circles, ankle rolls, and 2 minutes of easy jogging before sprinting.' },
      { title: 'Example 3: Sportsmanship', detail: 'Shaking hands after a match and cheering fair play, win or lose.' },
    ],
    visualLearning: {
      type: 'healthy-plate',
      title: 'Interactive Balanced PNG Meal & Fitness Planner',
      caption: 'Combine PNG energy, body-building, and protective foods to score a balanced plate.',
    },
    guidedPractice: [
      {
        question: 'Which food group does steamed aibika and ripe pawpaw belong to?',
        steps: ['Greens and fruits give vitamins that protect us from colds and sickness.', 'Protective foods!'],
        answer: 'Protective foods',
      },
      {
        question: 'Why should athletes warm up before fast sprinting?',
        steps: ['Warming up increases blood flow to muscles and prevents painful pulls or sprains.'],
        answer: 'To prepare muscles safely and prevent injuries.',
      },
    ],
    independentExercises: [
      {
        id: 'g6hpe-ex1',
        prompt: 'Kaukau, taro, and sago mainly give our bodies:',
        type: 'mcq',
        options: ['Energy', 'Plastic', 'Salt', 'Water only'],
        correctAnswer: 'Energy',
        explanation: 'Starchy staples like kaukau and taro are primary energy foods.',
      },
      {
        id: 'g6hpe-ex2',
        prompt: 'Which local food is a strong body-building (protein) food?',
        type: 'mcq',
        options: ['Fresh fish and peanuts', 'Lolly water', 'White sugar', 'Ice cubes'],
        correctAnswer: 'Fresh fish and peanuts',
        explanation: 'Fish, eggs, beans, and peanuts help muscles and tissues grow.',
      },
      {
        id: 'g6hpe-ex3',
        prompt: 'What is the purpose of stretching and jogging lightly before a game?',
        type: 'mcq',
        options: ['Warming up safely to prevent injury', 'Getting tired before starting', 'Breaking school rules', 'Skipping hydration'],
        correctAnswer: 'Warming up safely to prevent injury',
        explanation: 'Warm-ups protect muscles and joints.',
      },
      {
        id: 'g6hpe-ex4',
        prompt: 'Good sportsmanship means:',
        type: 'mcq',
        options: ['Playing fairly and respecting referees and opponents', 'Arguing every call', 'Teasing slower runners', 'Cheating when winning'],
        correctAnswer: 'Playing fairly and respecting referees and opponents',
        explanation: 'Fair play and respect are core PE values.',
      },
      {
        id: 'g6hpe-ex5',
        prompt: 'Which PNG green vegetable is rich in vitamins and acts as a protective food?',
        type: 'fill',
        correctAnswer: 'aibika',
        explanation: 'Aibika (and other leafy greens) are nutritious protective foods.',
      },
    ],
    realLifeActivity: {
      title: '5-Minute Family Stretch & Balance Circuit',
      materials: ['Flat yard or classroom space', 'Drinking water'],
      instructions:
        'Practise standing on one leg for 15 seconds each side, 10 gentle arm circles, and 10 star jumps. Drink clean water afterwards and design tomorrow’s balanced PNG lunch.',
    },
    quickRevision: [
      'Include Energy, Body-building, and Protective foods in daily meals.',
      'Warm up gently before exercise and drink clean water afterwards.',
      'True sportsmanship values teamwork, safety, and respect.',
    ],
    assessment: [
      {
        id: 'g6hpe-as1',
        prompt: 'Which food group builds strong muscles?',
        type: 'mcq',
        options: ['Body-building foods', 'Sweets', 'Fizzy drinks', 'Salt'],
        correctAnswer: 'Body-building foods',
        explanation: 'Body-building foods provide protein for muscles.',
      },
      {
        id: 'g6hpe-as2',
        prompt: 'Give one example of an energy food common in PNG:',
        type: 'fill',
        correctAnswer: 'kaukau',
        explanation: 'Kaukau, taro, banana, sago, and rice are common PNG energy foods.',
      },
      {
        id: 'g6hpe-as3',
        prompt: 'What should you drink after running or playing sports?',
        type: 'mcq',
        options: ['Clean water', 'Sugary soda', 'Sea water', 'Coffee'],
        correctAnswer: 'Clean water',
        explanation: 'Clean water replaces fluids lost through sweat.',
      },
    ],
  },
};

export function getDiagnosticQuestions(grade: GradeLevel, subject: string): DiagnosticQuestion[] {
  if (grade === 5) {
    if (subject === 'Mathematics') {
      return [
        {
          id: 'd5m-1',
          prompt: 'What is the value of the digit 4 in the number 348?',
          options: ['4 ones', '40 (4 tens)', '400 (4 hundreds)', '4,000'],
          correctAnswer: '40 (4 tens)',
          explanation: 'In 348, 3 is hundreds, 4 is tens (40), and 8 is ones.',
        },
        {
          id: 'd5m-2',
          prompt: 'If 1 banana costs K2, how much do 4 bananas cost?',
          options: ['K6', 'K8', 'K10', 'K12'],
          correctAnswer: 'K8',
          explanation: '4 × K2 = K8.',
        },
        {
          id: 'd5m-3',
          prompt: 'What is 56 + 27?',
          options: ['73', '83', '82', '93'],
          correctAnswer: '83',
          explanation: '50 + 20 = 70, 6 + 7 = 13, and 70 + 13 = 83.',
        },
        {
          id: 'd5m-4',
          prompt: 'You pay with a K10 note for rice costing K7. How much change should you get?',
          options: ['K2', 'K3', 'K4', 'K17'],
          correctAnswer: 'K3',
          explanation: 'K10 − K7 = K3 change.',
        },
        {
          id: 'd5m-5',
          prompt: 'Which shape has 4 equal sides and 4 square corners?',
          options: ['Triangle', 'Circle', 'Square', 'Oval'],
          correctAnswer: 'Square',
          explanation: 'A square has 4 equal sides and 4 right angles.',
        },
      ];
    }

    return [
      {
        id: 'd5g-1',
        prompt: 'Which word is an action word (verb)?',
        options: ['Kaukau', 'Runs', 'Green', 'Lae'],
        correctAnswer: 'Runs',
        explanation: '"Runs" tells us an action someone is doing.',
      },
      {
        id: 'd5g-2',
        prompt: 'If 3 pencils cost K2 each, what is the total cost?',
        options: ['K5', 'K6', 'K8', 'K4'],
        correctAnswer: 'K6',
        explanation: '3 × K2 = K6.',
      },
      {
        id: 'd5g-3',
        prompt: 'Which of these is a living thing?',
        options: ['River stone', 'Bird of Paradise', 'Wooden desk', 'Rainwater'],
        correctAnswer: 'Bird of Paradise',
        explanation: 'A bird breathes, grows, eats, and reproduces—it is a living thing.',
      },
      {
        id: 'd5g-4',
        prompt: 'When should we always wash our hands with soap?',
        options: ['Before eating and after using the toilet', 'Only when hands look muddy', 'Once a month', 'Never'],
        correctAnswer: 'Before eating and after using the toilet',
        explanation: 'Washing with soap before eating and after using the toilet stops germs.',
      },
      {
        id: 'd5g-5',
        prompt: 'What should every complete sentence end with?',
        options: ['A comma', 'A full stop (or question/exclamation mark)', 'Nothing', 'A capital letter'],
        correctAnswer: 'A full stop (or question/exclamation mark)',
        explanation: 'Every sentence finishes with end punctuation such as a full stop.',
      },
    ];
  }

  // Grade 6 friendly check (does not assume full Grade 5 mastery)
  if (subject === 'Mathematics') {
    return [
      {
        id: 'd6m-1',
        prompt: 'What is 6 × 7?',
        options: ['36', '42', '48', '49'],
        correctAnswer: '42',
        explanation: '6 groups of 7 equals 42.',
      },
      {
        id: 'd6m-2',
        prompt: 'Which fraction is equal to half (50%)?',
        options: ['1/4', '1/2', '3/4', '1/3'],
        correctAnswer: '1/2',
        explanation: 'One half (1/2) equals 50 out of 100, or 50%.',
      },
      {
        id: 'd6m-3',
        prompt: 'A garden plot is 5 m long and 3 m wide. What is its perimeter (distance all around)?',
        options: ['8 m', '15 m', '16 m', '20 m'],
        correctAnswer: '16 m',
        explanation: 'Perimeter = 5 + 3 + 5 + 3 = 16 m.',
      },
      {
        id: 'd6m-4',
        prompt: 'You buy fish for K14 and greens for K4. How much change from K20?',
        options: ['K2', 'K4', 'K6', 'K18'],
        correctAnswer: 'K2',
        explanation: 'Total spent = K14 + K4 = K18. Change = K20 − K18 = K2.',
      },
      {
        id: 'd6m-5',
        prompt: 'What is 240 ÷ 4?',
        options: ['40', '50', '60', '80'],
        correctAnswer: '60',
        explanation: '24 ÷ 4 = 6, so 240 ÷ 4 = 60.',
      },
    ];
  }

  return [
    {
      id: 'd6g-1',
      prompt: 'Which sentence uses an adverb correctly?',
      options: [
        'She wrote neatly in her book.',
        'She neatly book in wrote.',
        'She wrote neat in her book.',
        'Book wrote she neatly.',
      ],
      correctAnswer: 'She wrote neatly in her book.',
      explanation: '"Neatly" is an adverb describing how she wrote.',
    },
    {
      id: 'd6g-2',
      prompt: 'In Making a Living, if your sales are K30 and costs are K12, what is your profit?',
      options: ['K42', 'K18', 'K12', 'K20'],
      correctAnswer: 'K18',
      explanation: 'Profit = Sales (K30) − Costs (K12) = K18.',
    },
    {
      id: 'd6g-3',
      prompt: 'In what year did Papua New Guinea gain independence?',
      options: ['1965', '1975', '1985', '1995'],
      correctAnswer: '1975',
      explanation: 'PNG gained independence on 16 September 1975.',
    },
    {
      id: 'd6g-4',
      prompt: 'Which type of soil has a balanced mix of sand, clay, and humus for growing crops?',
      options: ['Pure sand', 'Loam', 'Gravel', 'Chalk'],
      correctAnswer: 'Loam',
      explanation: 'Loam is fertile garden soil that holds moisture and nutrients well.',
    },
    {
      id: 'd6g-5',
      prompt: 'What is 25% of K40?',
      options: ['K5', 'K10', 'K15', 'K20'],
      correctAnswer: 'K10',
      explanation: '25% is one quarter (1/4). K40 ÷ 4 = K10.',
    },
  ];
}

export function findDefaultLessonForSubject(grade: GradeLevel, subject: string): StructuredLesson {
  const match = Object.values(STARTER_LESSONS).find(
    (lesson) => lesson.grade === grade && lesson.subject === subject
  );
  if (match) return match;

  // Fallback to first lesson for that grade
  const gradeMatch = Object.values(STARTER_LESSONS).find((lesson) => lesson.grade === grade);
  return gradeMatch || STARTER_LESSONS['lesson-g5-math-multiplication'];
}
