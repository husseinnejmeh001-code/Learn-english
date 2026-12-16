/** Brevet grammar drills and common Lebanese/French interference errors. */

export const BREVET_GRAMMAR_DRILLS = [
  {
    id: 'g1',
    category: 'Passive Voice (Brevet Standard)',
    prompt: 'Rewrite in the Passive Voice: "Lebanese students organize an annual science fair."',
    options: [
      'An annual science fair is organized by Lebanese students.',
      'An annual science fair was organized by Lebanese students.',
      'An annual science fair is organizing by Lebanese students.',
      'An annual science fair are organized by Lebanese students.',
    ],
    correctIndex: 0,
    explanation: '"Organize" is in the Simple Present, and "An annual science fair" is singular → "is organized".',
  },
  {
    id: 'g2',
    category: 'Linking Words (Contrast)',
    prompt:
      'Choose the correct connector: "________ the heavy traffic in Beirut, we arrived at the conference on time."',
    options: ['Although', 'Despite', 'However', 'Because'],
    correctIndex: 1,
    explanation:
      '"the heavy traffic in Beirut" is a noun phrase (no verb), so we must use "Despite" (or "In spite of").',
  },
  {
    id: 'g3',
    category: 'Reported Speech (Tense Backshift)',
    prompt: 'Convert to Reported Speech: Maya said, "I will submit my research project tomorrow."',
    options: [
      'Maya said that she will submit her research project tomorrow.',
      'Maya said that she would submit her research project the following day.',
      'Maya said that I would submit my research project the following day.',
      'Maya said that she submitted her research project yesterday.',
    ],
    correctIndex: 1,
    explanation:
      'In Reported Speech: "I" → "she", "my" → "her", "will" → "would", and "tomorrow" → "the following day".',
  },
  {
    id: 'g4',
    category: 'Conditionals (Type 2 - Hypothetical)',
    prompt:
      'Complete the sentence: "If people ________ less plastic, our Mediterranean beaches would be much cleaner."',
    options: ['use', 'will use', 'used', 'had used'],
    correctIndex: 2,
    explanation: 'The main clause has "would be" (Conditional Type 2), so the If-clause requires Simple Past ("used").',
  },
  {
    id: 'g5',
    category: 'Present Perfect vs. Simple Past',
    prompt: 'Identify the correct verb form: "Rami ________ in Tripoli since he was five years old."',
    options: ['lives', 'is living', 'has lived', 'lived'],
    correctIndex: 2,
    explanation:
      '"Since + past point in time" signals an action that started in the past and continues now → Present Perfect ("has lived").',
  },
  {
    id: 'g6',
    category: 'Relative Clauses',
    prompt: 'Combine the sentences: "Dr. Salma is a dedicated scientist. Her research helps protect cedar forests."',
    options: [
      'Dr. Salma is a dedicated scientist who her research helps protect cedar forests.',
      'Dr. Salma is a dedicated scientist whose research helps protect cedar forests.',
      'Dr. Salma is a dedicated scientist which research helps protect cedar forests.',
      'Dr. Salma is a dedicated scientist whom research helps protect cedar forests.',
    ],
    correctIndex: 1,
    explanation: '"Her research" shows possession, so we replace "Her" with the possessive relative pronoun "whose".',
  },
];

export const LEBANESE_FRENCH_TRAPS = [
  {
    id: 'trap-1',
    origin: 'French / Arabic Interference',
    wrong: 'The teacher gave us many useful informations.',
    correct: 'The teacher gave us a lot of useful information.',
    arNote:
      'بالفرنسي بنقول "des informations"، بس بالإنجليزي كلمة "information" غير معدودة (Uncountable) وما بتاخد "s" أبداً!',
    rule: 'Uncountable nouns (information, advice, homework, equipment, research) NEVER take a plural "-s".',
  },
  {
    id: 'trap-2',
    origin: 'Lebanese Arabic Literal Transfer',
    wrong: 'I am living in Lebanon since 14 years.',
    correct: 'I have lived in Lebanon for 14 years.',
    arNote: 'بالعربي بنقول "عايش بلبنان من ١٤ سنة"، بس بالإنجليزي المدة الزمنية بتاخد "for" مع زمن Present Perfect.',
    rule: 'Use Present Perfect (have/has + V3) + "for" + duration of time.',
  },
  {
    id: 'trap-3',
    origin: 'French "Faire" Transfer',
    wrong: 'We will make a big party after the Brevet exams.',
    correct: 'We will have / throw a big party after the Brevet exams.',
    arNote: 'بالفرنسي "faire une fête" وبالعربي "نعمل حفلة"، بس بالإنجليزي بنقول "have a party" أو "throw a party".',
    rule: 'Collocation rule: Use "have/throw a party", "make a mistake", "do homework".',
  },
  {
    id: 'trap-4',
    origin: 'Lebanese Arabic "Open/Close"',
    wrong: 'Please open the light and close the TV before studying.',
    correct: 'Please turn on the light and turn off the TV before studying.',
    arNote: '"افتح الضو وسكّر التلفزيون" هي ترجمة حرفية. الأجهزة والكهرباء بتاخد Turn on / Turn off.',
    rule: 'Use "open/close" for doors, windows, and books; use "turn on/turn off" for lights and electronics.',
  },
  {
    id: 'trap-5',
    origin: 'Double Subject Trap',
    wrong: 'My brother he goes to Grade 9 this year.',
    correct: 'My brother goes to Grade 9 this year.',
    arNote: 'بالعامية بنقول "خيّي هو بيروح..."، بالإنجليزي ممنوع نحط الفاعل والضمير سوا بنفس الجملة!',
    rule: 'Never repeat the subject with a pronoun immediately after it.',
  },
  {
    id: 'trap-6',
    origin: 'French "Assister" Faux Ami',
    wrong: 'Over 300 students assisted the environmental seminar.',
    correct: 'Over 300 students attended the environmental seminar.',
    arNote: 'بالفرنسي "assister à" يعني يحضر، بس بالإنجليزي "assist" معناها يساعد! للحضور استعمل "attend".',
    rule: '"Attend" = be present at an event. "Assist" = help someone.',
  },
];
