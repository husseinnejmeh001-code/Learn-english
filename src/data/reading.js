/** Grade 9 reading comprehension passages in the CRDP exam style. */

export const READING_PASSAGES = [
  {
    id: 'pass-1',
    theme: 'Technology & Lebanese Youth',
    title: 'Digital Balance: How Lebanese Teens Are Reclaiming Their Focus',
    level: 'Grade 9 Brevet Official Standard',
    paragraphs: [
      '1. Over the past decade, smartphones have transformed how teenagers in Lebanon communicate, study, and entertain themselves. While digital platforms allow students to collaborate on school projects and access global educational resources, excessive screen time has quietly created a new set of challenges. Many Grade 9 students report feeling exhausted during morning classes because they spend late hours scrolling through short-form videos.',
      '2. Educational psychologists warn that constant notifications fragment a teenager’s attention span. When a student checks messages every few minutes while studying, the brain struggles to transfer information into long-term memory. Consequently, tasks that should take thirty minutes often stretch into two unproductive hours, increasing exam anxiety.',
      '3. However, a growing number of youth initiatives across Beirut, Sidon, and Tripoli are promoting "digital minimalism." Instead of abandoning technology completely, students are adopting practical habits: keeping phones outside the bedroom at night, using focus timers during homework, and replacing passive scrolling with sports or community volunteering. Those who practice these habits consistently report sharper concentration and improved academic results.',
    ],
    glossary: [
      { word: 'collaborate', meaning: 'work together jointly', ar: 'يتعاونوا' },
      { word: 'fragment', meaning: 'break into small, disconnected pieces', ar: 'يشتّت / يقسّم' },
      { word: 'consequently', meaning: 'as a result; therefore', ar: 'ونتيجةً لذلك' },
      { word: 'abandoning', meaning: 'giving up completely', ar: 'التخلّي عن' },
      { word: 'passive', meaning: 'accepting without active participation', ar: 'سلبي / بدون تفاعل' },
    ],
    questions: [
      {
        id: 'rq1',
        type: 'Main Idea',
        question: 'What is the main idea of the passage?',
        options: [
          'Smartphones should be completely banned in all Lebanese schools.',
          'Excessive smartphone use harms teen focus, but balanced digital habits can restore academic performance.',
          'Lebanese teenagers only use smartphones for playing video games.',
          'Short-form videos help students memorize lessons faster.',
        ],
        correctIndex: 1,
        explanation:
          'The passage explains the negative effects of excessive screen time (Paragraphs 1–2) and presents balanced digital minimalism habits that improve focus (Paragraph 3).',
      },
      {
        id: 'rq2',
        type: 'Pronoun Reference',
        question: 'What does the pronoun "they" in Paragraph 1 ("because they spend late hours...") refer to?',
        options: ['morning classes', 'global educational resources', 'many Grade 9 students', 'digital platforms'],
        correctIndex: 2,
        explanation:
          'In the sentence "Many Grade 9 students report feeling exhausted during morning classes because they spend late hours...", "they" refers back to "Many Grade 9 students".',
      },
      {
        id: 'rq3',
        type: 'Vocabulary in Context',
        question: 'Based on Paragraph 2, the word "fragment" is closest in meaning to:',
        options: ['strengthen', 'interrupt and divide', 'organize', 'protect'],
        correctIndex: 1,
        explanation:
          'Context clues ("checks messages every few minutes", "struggles to transfer information") show that notifications break up or divide attention.',
      },
      {
        id: 'rq4',
        type: 'Comprehension & Inference',
        question: 'According to Paragraph 3, how does "digital minimalism" differ from quitting technology?',
        options: [
          'It encourages teens to buy more expensive phones.',
          'It focuses on smart, controlled usage habits rather than total avoidance.',
          'It requires students to study without using the internet at all.',
          'It only applies during summer vacation.',
        ],
        correctIndex: 1,
        explanation:
          'Paragraph 3 explicitly states: "Instead of abandoning technology completely, students are adopting practical habits..."',
      },
    ],
  },
  {
    id: 'pass-2',
    theme: 'Environment & Sustainability in Lebanon',
    title: 'Guardians of the Cedars: Youth-Led Reforestation in Lebanon',
    level: 'Grade 9 Brevet Official Standard',
    paragraphs: [
      '1. Lebanon’s iconic cedar forests have stood as a symbol of resilience for thousands of years. Yet, in recent decades, wildfires, urban expansion, and climate change have severely threatened these precious ecosystems. Recognizing that waiting for solutions is no longer an option, hundreds of Lebanese high school and middle school students have stepped forward to protect their natural heritage.',
      '2. Every autumn, student volunteers partner with environmental organizations in the Chouf and Tannourine reserves to plant native saplings. Before planting begins, experts train the young volunteers on soil preparation and water conservation techniques. Although the physical labor on steep mountain slopes is exhausting, participants describe the experience as deeply rewarding.',
      '3. Beyond planting trees, these youth ambassadors return to their local communities to raise awareness about waste sorting and wildfire prevention. Their efforts demonstrate that when young citizens combine environmental knowledge with collective action, they can create lasting positive change for future generations.',
    ],
    glossary: [
      { word: 'resilience', meaning: 'ability to recover quickly from difficulties', ar: 'الصمود / المرونة' },
      { word: 'ecosystems', meaning: 'communities of living organisms and their environment', ar: 'الأنظمة البيئية' },
      { word: 'saplings', meaning: 'young trees', ar: 'شتلات الأشجار الصغيرة' },
      { word: 'rewarding', meaning: 'giving satisfaction and fulfillment', ar: 'مُرضٍ / ذو قيمة' },
      { word: 'collective', meaning: 'done by people acting as a group', ar: 'جماعي' },
    ],
    questions: [
      {
        id: 'rq2-1',
        type: 'Cause & Effect',
        question:
          'According to Paragraph 1, which of the following is NOT mentioned as a threat to Lebanon’s cedar forests?',
        options: ['Wildfires', 'Urban expansion', 'Climate change', 'Tourism festivals'],
        correctIndex: 3,
        explanation:
          'Paragraph 1 lists "wildfires, urban expansion, and climate change" as threats; tourism festivals are not mentioned.',
      },
      {
        id: 'rq2-2',
        type: 'Pronoun Reference',
        question: 'What does "Their" in Paragraph 3 ("Their efforts demonstrate...") refer to?',
        options: ['local communities', 'these youth ambassadors', 'future generations', 'mountain slopes'],
        correctIndex: 1,
        explanation:
          'The previous sentence begins with "these youth ambassadors return to their local communities...", so "Their efforts" belongs to the youth ambassadors.',
      },
      {
        id: 'rq2-3',
        type: 'Contrast & Comprehension',
        question: 'How do student volunteers feel about planting saplings on mountain slopes?',
        options: [
          'They find it easy and effortless.',
          'They feel it is tiring physically, yet emotionally fulfilling.',
          'They refuse to work without financial payment.',
          'They prefer staying in classrooms.',
        ],
        correctIndex: 1,
        explanation:
          'Paragraph 2 states: "Although the physical labor on steep mountain slopes is exhausting, participants describe the experience as deeply rewarding."',
      },
    ],
  },
];
