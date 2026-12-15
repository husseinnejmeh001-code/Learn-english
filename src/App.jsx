import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  GraduationCap,
  PenTool,
  FileText,
  Award,
  Volume2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Flame,
  Zap,
  Globe,
  AlertTriangle,
  ChevronRight,
  RotateCcw,
  Layers,
  Clock,
  CheckSquare,
  Lightbulb,
  Target,
  ShieldCheck,
  Search
} from 'lucide-react';

// ============================================================================
// 1. CURRICULUM DATA: ZERO TO GRADE 9 BREVET (LEBANESE CRDP ALIGNED)
// ============================================================================

const CURRICULUM_STAGES = [
  {
    id: 'stage-1',
    number: 1,
    levelTag: 'ZERO → GRADE 5',
    title: 'Foundations from Zero',
    subtitle: 'Phonics, Pronouns, Be/Have & Simple Tenses',
    description:
      'Eliminate Lebanese pronunciation traps (P/B, V/F, TH) and master core English sentence mechanics.',
    bridgeNote:
      'In Lebanese Arabic, we drop "am/is/are" in the present (e.g., "أنا طالب" = "I student"). In English, every sentence MUST have a verb: "I AM a student." Also remember: push air for P (Pizza) and vibrate teeth on lip for V (Video).',
    lessons: [
      {
        id: 's1-l1',
        title: 'Pronunciation Traps & Subject Pronouns + Verb "To Be"',
        rule: 'Subject + am / is / are + Complement. Use "I am", "He/She/It is", "We/You/They are". Never use "have" for age!',
        examples: [
          {
            en: 'I am fourteen years old and I live in Sidon, Lebanon.',
            ar: 'عمري ١٤ سنة وعايش بصيدا، لبنان.',
            arabizi: 'Omre 14 sene w 3ayesh b-Saida, Lebnen.',
            trap: 'Never say "I have 14 years" (literal Arabic/French transfer).'
          },
          {
            en: 'Physics and biology are my favorite subjects at school.',
            ar: 'الفيزياء والبيولوجيا هنّي موادّي المفضّلة بالمدرسة.',
            arabizi: 'El-physics wel-biology henne mawadde el-mfaddale bel-madrase.',
            trap: 'Practice the "P" air-puff in Physics and "V" vibration in Favorite.'
          },
          {
            en: 'They are ready for the Brevet challenge this year.',
            ar: 'هنّي جاهزين لتحدّي البريفيه هيدي السنة.',
            arabizi: 'Henne jehzeen la-tahadde el-Brevet hayde el-sene.',
            trap: 'Put tongue lightly between teeth for "Th" in They and This.'
          }
        ]
      },
      {
        id: 's1-l2',
        title: 'Simple Present vs. Simple Past (Habits vs. Completed Actions)',
        rule: 'Simple Present: Habits/facts (Add -s/-es for He/She/It). Simple Past: Finished actions at a specific past time (Verb + -ed or Irregular Verb).',
        examples: [
          {
            en: 'Hussein studies English every evening after football practice.',
            ar: 'حسين بيدرس إنجليزي كل عشية بعد تمرين الفوتبول.',
            arabizi: 'Hussein byedros English kell 3ashiyye ba3d tamreen el-football.',
            trap: 'Study → Studies (y changes to ies after a consonant with He/She/It).'
          },
          {
            en: 'Yesterday, we visited Baalbek and took amazing photos.',
            ar: 'مبارح زرنا بعلبك وأخدنا صور بتجنّن.',
            arabizi: 'Mberih zerna Baalbek w akhadna sowar btetjannan.',
            trap: 'Take → Took (Irregular past). Never say "taked".'
          }
        ]
      }
    ]
  },
  {
    id: 'stage-2',
    number: 2,
    levelTag: 'GRADE 6 → 7',
    title: 'Core Sentences & Tenses',
    subtitle: 'Continuous, Future, Modals & FANBOYS Conjunctions',
    description:
      'Stop writing choppy or run-on sentences. Connect ideas smoothly using FANBOYS and express future plans and obligations.',
    bridgeNote:
      'Lebanese students often connect two full sentences with just a comma (Comma Splice). Fix it using FANBOYS: For, And, Nor, But, Or, Yet, So!',
    lessons: [
      {
        id: 's2-l1',
        title: 'Compound Sentences with FANBOYS (Fixing Run-Ons)',
        rule: 'Independent Clause + , + [for / and / nor / but / or / yet / so] + Independent Clause.',
        examples: [
          {
            en: 'The exam was challenging, yet Hussein answered every question carefully.',
            ar: 'الامتحان كان صعب، بس حسين جاوب ع كل سؤال بتركيز.',
            arabizi: 'El-imtihan ken sa3b, bas Hussein jewab 3a kell sou2al b-tarkeez.',
            trap: '"Yet" is a high-scoring Grade 9 alternative to "but".'
          },
          {
            en: 'Lebanon faces electricity challenges, so many homes use solar panels.',
            ar: 'لبنان بيواجه تحدّيات بالكهرباء، لهيك كتير بيوت بيستعملوا طاقة شمسية.',
            arabizi: 'Lebnen bywejeh tahaddiyet bel-kahraba, laheik kteer byout byesta3mlo ta2a shamsiyye.',
            trap: 'Use ", so" to show result between two complete sentences.'
          }
        ]
      },
      {
        id: 's2-l2',
        title: 'Modals of Advice, Ability & Obligation (Should, Must, Have to)',
        rule: 'Modal + Base Verb (Infinitive without "to"). Never add "-s" or "-ed" after a modal!',
        examples: [
          {
            en: 'Teenagers should limit their screen time before sleeping.',
            ar: 'المراهقين لازم يخففوا وقت الشاشة قبل النوم.',
            arabizi: 'El-mourahiqeen lezim ykhaffefo wa2t el-sheshé abl el-nawm.',
            trap: 'Never say "should to limit" or "should limits".'
          },
          {
            en: 'Students must manage their time effectively during official exams.',
            ar: 'الطلاب لازم ينظّموا وقتن بفعالية خلال الامتحانات الرسمية.',
            arabizi: 'El-tollab lezim ynazzmo wa2ton b-fa3aliyye khilel el-imtihanet el-rasmiyye.',
            trap: '"Must" expresses strong necessity or school/exam rules.'
          }
        ]
      }
    ]
  },
  {
    id: 'stage-3',
    number: 3,
    levelTag: 'GRADE 8',
    title: 'Intermediate Clauses & Perfect Tense',
    subtitle: 'Present Perfect vs. Past Simple, Conditionals 0/1/2 & Relative Clauses',
    description:
      'Master the core grammar structures required for Grade 8–9 transition and complex sentence writing.',
    bridgeNote:
      'French interference alert! In French/Arabic we say "J’habite ici depuis 3 ans" ("I live here since 3 years"). In English, an action that started in the past and continues NOW uses Present Perfect + FOR/SINCE: "I have lived here for 3 years."',
    lessons: [
      {
        id: 's3-l1',
        title: 'Present Perfect (Have/Has + Past Participle) vs. Simple Past',
        rule: 'Use Present Perfect for unspecified past time, life experience, or actions continuing until now (with for, since, already, yet, ever, never).',
        examples: [
          {
            en: 'Hussein has studied English for six months, and his writing has improved dramatically.',
            ar: 'حسين عم يدرس إنجليزي صارلو ست أشهر، وكتابته تحسّنت بشكل كبير.',
            arabizi: 'Hussein 3am yedros English sarlo sett eshhor, w ktabto thassanet b-shakel kbeer.',
            trap: 'Use "for" + duration (six months); use "since" + starting point (September / 2025).'
          },
          {
            en: 'Have you ever volunteered in an environmental clean-up campaign?',
            ar: 'شي مرّة تطوّعت بحملة تنظيف بيئية؟',
            arabizi: 'Shee marra tatawwa3t b-hamlet tanzeef bi2iyye?',
            trap: 'Use "ever" in questions about life experiences.'
          }
        ]
      },
      {
        id: 's3-l2',
        title: 'Conditionals (Type 1 Real vs. Type 2 Imaginary) & Relative Clauses',
        rule: 'Type 1: If + Present Simple, will + V1. Type 2: If + Past Simple, would + V1. Relative Pronouns: who (people), which (things), where (places), whose (possession).',
        examples: [
          {
            en: 'If students read English articles daily, they will expand their vocabulary.',
            ar: 'إذا الطلاب بيقروا مقالات إنجليزي يومياً، رح يوسّعوا مفرداتن.',
            arabizi: 'Iza el-tollab byeqro maqalet English yawmiyyan, rah ywasse3o moufradaton.',
            trap: 'Never put "will" inside the "If" clause!'
          },
          {
            en: 'If I were the Minister of Environment, I would enforce strict recycling laws in Lebanon.',
            ar: 'لو كنت وزير البيئة، كنت فرضت قوانين إعادة تدوير صارمة بلبنان.',
            arabizi: 'Law kent wazeer el-bi2a, kent faradet qawaneen i3adet tadweer sarme b-Lebnen.',
            trap: 'In Type 2 Conditionals, use "If I were" (formal Brevet standard) + "would + base verb".'
          }
        ]
      }
    ]
  },
  {
    id: 'stage-4',
    number: 4,
    levelTag: 'GRADE 9 BREVET',
    title: 'Brevet Official Exam Grammar',
    subtitle: 'Passive Voice, Reported Speech, Conditional Type 3 & Linking Words',
    description:
      'High-yield grammar transformations directly tested in Lebanese Official Grade 9 (Brevet) Exams.',
    bridgeNote:
      'In Grade 9 Brevet exams, "Rewrite the following sentences" always tests Passive Voice, Reported Speech, and Contrast Connectors (Although vs. Despite). Pay close attention to tense backshifting!',
    lessons: [
      {
        id: 's4-l1',
        title: 'Passive Voice (All Brevet Tenses)',
        rule: 'Object becomes Subject + [Appropriate form of "to be"] + Past Participle (V3) + (by + Agent).',
        examples: [
          {
            en: 'Active: Volunteers planted five hundred cedar trees. → Passive: Five hundred cedar trees were planted by volunteers.',
            ar: 'المتطوّعين زرعوا خمسمية شجرة أرز ← خمسمية شجرة أرز انزرعت من قبل المتطوّعين.',
            arabizi: 'Khamsmeet shajret arz inzara3et men qibal el-moutatawwi3een.',
            trap: 'Check singular vs. plural! "Five hundred trees" is plural → WERE planted (not was).'
          },
          {
            en: 'Active: Factories are polluting the Litani River. → Passive: The Litani River is being polluted by factories.',
            ar: 'المصانع عم تلوّث نهر الليطاني ← نهر الليطاني عم يتلوّث من قبل المصانع.',
            arabizi: 'Nahr el-Litani 3am yetlawwath men qibal el-masani3.',
            trap: 'Present Continuous Passive requires: is/are + BEING + V3.'
          }
        ]
      },
      {
        id: 's4-l2',
        title: 'Reported Speech & Brevet Linking Words (Although vs. Despite)',
        rule: 'Reported Speech: Shift tense one step back (Present → Past, Past → Past Perfect, will → would). Contrast: Although + Subject + Verb | Despite / In spite of + Noun / Verb-ing.',
        examples: [
          {
            en: 'Direct: "I finished my essay yesterday," Karim said. → Reported: Karim said that he had finished his essay the day before.',
            ar: 'كريم قال إنّو خلّص موضوعه قبل بيوم.',
            arabizi: 'Karim 2al enno khallas mawdou3o abl b-yawm.',
            trap: 'Yesterday → the day before / the previous day; Simple Past → Past Perfect (had + V3).'
          },
          {
            en: 'Although social media connects teens, it can cause anxiety. = Despite connecting teens, social media can cause anxiety.',
            ar: 'بالرغم إنّو السوشال ميديا بتقرّب المراهقين، بس ممكن تسبّب قلق.',
            arabizi: 'Bel-roghm enno el-social media bt2arreb el-mourahiqeen, bas momken tsabbeb qalaq.',
            trap: 'NEVER write "Despite of" or "Although + Verb-ing"!'
          }
        ]
      }
    ]
  },
  {
    id: 'stage-5',
    number: 5,
    levelTag: 'GRADE 9 BREVET',
    title: 'Reading Comprehension Mastery',
    subtitle: 'Main Ideas, Pronoun Referents, Context Clues & Inference',
    description:
      'Learn the exact strategies to score full marks on Grade 9 CRDP reading comprehension passages.',
    bridgeNote:
      'On the Brevet exam, NEVER copy a whole paragraph blindly! For "Justify" questions, quote briefly or paraphrase accurately. For "Pronoun Reference", look backwards in the same or previous sentence and check singular/plural.',
    lessons: [
      {
        id: 's5-l1',
        title: 'Decoding Brevet Question Types (Referents, Vocabulary & Inference)',
        rule: '1. Pronoun Reference: Replace the pronoun with your candidate noun to see if it makes sense. 2. Vocabulary in Context: Look at surrounding contrast/example clues. 3. Inference: Read between the lines.',
        examples: [
          {
            en: 'Text: "Many Lebanese youths migrate abroad because they seek better job opportunities." → Question: What does "they" refer to? Answer: Lebanese youths.',
            ar: 'الضمير "they" بيعود لـ "Lebanese youths" (الشباب اللبناني).',
            arabizi: 'El-dameer "they" by3oud la "Lebanese youths".',
            trap: 'Ensure exact number agreement: "they" must refer to a plural noun.'
          },
          {
            en: 'Text: "Unlike his apathetic classmates, Rami eagerly organized the charity drive." → "Apathetic" means uninterested / indifferent.',
            ar: '"Unlike" بتدلّ ع التناقض، فـ "apathetic" عكس "eagerly" يعني غير مهتم.',
            arabizi: '"Unlike" betdell 3al-tanaqod, fa "apathetic" ya3ne ghayr mouhtamm.',
            trap: 'Signal words like "unlike", "however", and "whereas" reveal opposite meanings!'
          }
        ]
      }
    ]
  },
  {
    id: 'stage-6',
    number: 6,
    levelTag: 'GRADE 9 BREVET',
    title: 'Brevet 4-Paragraph Essay Architecture',
    subtitle: 'Hook, Thesis Statement, Topic Sentences, Evidence & Conclusion',
    description:
      'Master the official Grade 9 writing rubric: Content, Organization, Grammar, and Mechanics.',
    bridgeNote:
      'A Grade 9 Brevet essay MUST have 4 clear, indented paragraphs (150–200 words): (1) Introduction with Hook + Thesis, (2) Body Paragraph 1 with Topic Sentence + Supporting Details, (3) Body Paragraph 2, and (4) Conclusion restating thesis + final thought.',
    lessons: [
      {
        id: 's6-l1',
        title: 'The Golden 4-Paragraph Formula & High-Scoring Connectors',
        rule: 'Intro: General Hook → Background → Clear Thesis Statement (with 2 main points). Body 1: First, ... Body 2: Furthermore / On the other hand, ... Conclusion: In conclusion, ...',
        examples: [
          {
            en: 'Thesis Example: "Although smartphones offer instant access to educational resources, excessive usage negatively affects teenagers’ academic performance and mental health."',
            ar: 'جملة الأطروحة (Thesis): بتحدّد فكرتين أساسيتين رح ينشرحوا بالفقرتين التانية والتالتة.',
            arabizi: 'Jomlet el-otrouha bthadded fekrtein asesiyytein rah yensharaho bel-faqratein el-tenye wel-telte.',
            trap: 'Never start an essay with "In this essay I will talk about...". Write a formal thesis!'
          }
        ]
      }
    ]
  }
];

// ============================================================================
// 2. GRAMMAR & SENTENCE LAB DATA (DRILLS + LEBANESE/FRENCH TRAP FIXER)
// ============================================================================

const BREVET_GRAMMAR_DRILLS = [
  {
    id: 'g1',
    category: 'Passive Voice (Brevet Standard)',
    prompt: 'Rewrite in the Passive Voice: "Lebanese students organize an annual science fair."',
    options: [
      'An annual science fair is organized by Lebanese students.',
      'An annual science fair was organized by Lebanese students.',
      'An annual science fair is organizing by Lebanese students.',
      'An annual science fair are organized by Lebanese students.'
    ],
    correctIndex: 0,
    explanation:
      '"Organize" is in the Simple Present, and "An annual science fair" is singular → "is organized".'
  },
  {
    id: 'g2',
    category: 'Linking Words (Contrast)',
    prompt: 'Choose the correct connector: "________ the heavy traffic in Beirut, we arrived at the conference on time."',
    options: ['Although', 'Despite', 'However', 'Because'],
    correctIndex: 1,
    explanation:
      '"the heavy traffic in Beirut" is a noun phrase (no verb), so we must use "Despite" (or "In spite of").'
  },
  {
    id: 'g3',
    category: 'Reported Speech (Tense Backshift)',
    prompt: 'Convert to Reported Speech: Maya said, "I will submit my research project tomorrow."',
    options: [
      'Maya said that she will submit her research project tomorrow.',
      'Maya said that she would submit her research project the following day.',
      'Maya said that I would submit my research project the following day.',
      'Maya said that she submitted her research project yesterday.'
    ],
    correctIndex: 1,
    explanation:
      'In Reported Speech: "I" → "she", "my" → "her", "will" → "would", and "tomorrow" → "the following day".'
  },
  {
    id: 'g4',
    category: 'Conditionals (Type 2 - Hypothetical)',
    prompt: 'Complete the sentence: "If people ________ less plastic, our Mediterranean beaches would be much cleaner."',
    options: ['use', 'will use', 'used', 'had used'],
    correctIndex: 2,
    explanation:
      'The main clause has "would be" (Conditional Type 2), so the If-clause requires Simple Past ("used").'
  },
  {
    id: 'g5',
    category: 'Present Perfect vs. Simple Past',
    prompt: 'Identify the correct verb form: "Rami ________ in Tripoli since he was five years old."',
    options: ['lives', 'is living', 'has lived', 'lived'],
    correctIndex: 2,
    explanation:
      '"Since + past point in time" signals an action that started in the past and continues now → Present Perfect ("has lived").'
  },
  {
    id: 'g6',
    category: 'Relative Clauses',
    prompt: 'Combine the sentences: "Dr. Salma is a dedicated scientist. Her research helps protect cedar forests."',
    options: [
      'Dr. Salma is a dedicated scientist who her research helps protect cedar forests.',
      'Dr. Salma is a dedicated scientist whose research helps protect cedar forests.',
      'Dr. Salma is a dedicated scientist which research helps protect cedar forests.',
      'Dr. Salma is a dedicated scientist whom research helps protect cedar forests.'
    ],
    correctIndex: 1,
    explanation:
      '"Her research" shows possession, so we replace "Her" with the possessive relative pronoun "whose".'
  }
];

const LEBANESE_FRENCH_TRAPS = [
  {
    id: 'trap-1',
    origin: 'French / Arabic Interference',
    wrong: 'The teacher gave us many useful informations.',
    correct: 'The teacher gave us a lot of useful information.',
    arNote: 'بالفرنسي بنقول "des informations"، بس بالإنجليزي كلمة "information" غير معدودة (Uncountable) وما بتاخد "s" أبداً!',
    rule: 'Uncountable nouns (information, advice, homework, equipment, research) NEVER take a plural "-s".'
  },
  {
    id: 'trap-2',
    origin: 'Lebanese Arabic Literal Transfer',
    wrong: 'I am living in Lebanon since 14 years.',
    correct: 'I have lived in Lebanon for 14 years.',
    arNote: 'بالعربي بنقول "عايش بلبنان من ١٤ سنة"، بس بالإنجليزي المدة الزمنية بتاخد "for" مع زمن Present Perfect.',
    rule: 'Use Present Perfect (have/has + V3) + "for" + duration of time.'
  },
  {
    id: 'trap-3',
    origin: 'French "Faire" Transfer',
    wrong: 'We will make a big party after the Brevet exams.',
    correct: 'We will have / throw a big party after the Brevet exams.',
    arNote: 'بالفرنسي "faire une fête" وبالعربي "نعمل حفلة"، بس بالإنجليزي بنقول "have a party" أو "throw a party".',
    rule: 'Collocation rule: Use "have/throw a party", "make a mistake", "do homework".'
  },
  {
    id: 'trap-4',
    origin: 'Lebanese Arabic "Open/Close"',
    wrong: 'Please open the light and close the TV before studying.',
    correct: 'Please turn on the light and turn off the TV before studying.',
    arNote: '"افتح الضو وسكّر التلفزيون" هي ترجمة حرفية. الأجهزة والكهرباء بتاخد Turn on / Turn off.',
    rule: 'Use "open/close" for doors, windows, and books; use "turn on/turn off" for lights and electronics.'
  },
  {
    id: 'trap-5',
    origin: 'Double Subject Trap',
    wrong: 'My brother he goes to Grade 9 this year.',
    correct: 'My brother goes to Grade 9 this year.',
    arNote: 'بالعامية بنقول "خيّي هو بيروح..."، بالإنجليزي ممنوع نحط الفاعل والضمير سوا بنفس الجملة!',
    rule: 'Never repeat the subject with a pronoun immediately after it.'
  },
  {
    id: 'trap-6',
    origin: 'French "Assister" Faux Ami',
    wrong: 'Over 300 students assisted the environmental seminar.',
    correct: 'Over 300 students attended the environmental seminar.',
    arNote: 'بالفرنسي "assister à" يعني يحضر، بس بالإنجليزي "assist" معناها يساعد! للحضور استعمل "attend".',
    rule: '"Attend" = be present at an event. "Assist" = help someone.'
  }
];

// ============================================================================
// 3. BREVET READING COMPREHENSION PASSAGES (GRADE 9 CRDP STYLE)
// ============================================================================

const READING_PASSAGES = [
  {
    id: 'pass-1',
    theme: 'Technology & Lebanese Youth',
    title: 'Digital Balance: How Lebanese Teens Are Reclaiming Their Focus',
    level: 'Grade 9 Brevet Official Standard',
    paragraphs: [
      '1. Over the past decade, smartphones have transformed how teenagers in Lebanon communicate, study, and entertain themselves. While digital platforms allow students to collaborate on school projects and access global educational resources, excessive screen time has quietly created a new set of challenges. Many Grade 9 students report feeling exhausted during morning classes because they spend late hours scrolling through short-form videos.',
      '2. Educational psychologists warn that constant notifications fragment a teenager’s attention span. When a student checks messages every few minutes while studying, the brain struggles to transfer information into long-term memory. Consequently, tasks that should take thirty minutes often stretch into two unproductive hours, increasing exam anxiety.',
      '3. However, a growing number of youth initiatives across Beirut, Sidon, and Tripoli are promoting "digital minimalism." Instead of abandoning technology completely, students are adopting practical habits: keeping phones outside the bedroom at night, using focus timers during homework, and replacing passive scrolling with sports or community volunteering. Those who practice these habits consistently report sharper concentration and improved academic results.'
    ],
    glossary: [
      { word: 'collaborate', meaning: 'work together jointly', ar: 'يتعاونوا' },
      { word: 'fragment', meaning: 'break into small, disconnected pieces', ar: 'يشتّت / يقسّم' },
      { word: 'consequently', meaning: 'as a result; therefore', ar: 'ونتيجةً لذلك' },
      { word: 'abandoning', meaning: 'giving up completely', ar: 'التخلّي عن' },
      { word: 'passive', meaning: 'accepting without active participation', ar: 'سلبي / بدون تفاعل' }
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
          'Short-form videos help students memorize lessons faster.'
        ],
        correctIndex: 1,
        explanation:
          'The passage explains the negative effects of excessive screen time (Paragraphs 1–2) and presents balanced digital minimalism habits that improve focus (Paragraph 3).'
      },
      {
        id: 'rq2',
        type: 'Pronoun Reference',
        question: 'What does the pronoun "they" in Paragraph 1 ("because they spend late hours...") refer to?',
        options: [
          'morning classes',
          'global educational resources',
          'many Grade 9 students',
          'digital platforms'
        ],
        correctIndex: 2,
        explanation:
          'In the sentence "Many Grade 9 students report feeling exhausted during morning classes because they spend late hours...", "they" refers back to "Many Grade 9 students".'
      },
      {
        id: 'rq3',
        type: 'Vocabulary in Context',
        question: 'Based on Paragraph 2, the word "fragment" is closest in meaning to:',
        options: ['strengthen', 'interrupt and divide', 'organize', 'protect'],
        correctIndex: 1,
        explanation:
          'Context clues ("checks messages every few minutes", "struggles to transfer information") show that notifications break up or divide attention.'
      },
      {
        id: 'rq4',
        type: 'Comprehension & Inference',
        question: 'According to Paragraph 3, how does "digital minimalism" differ from quitting technology?',
        options: [
          'It encourages teens to buy more expensive phones.',
          'It focuses on smart, controlled usage habits rather than total avoidance.',
          'It requires students to study without using the internet at all.',
          'It only applies during summer vacation.'
        ],
        correctIndex: 1,
        explanation:
          'Paragraph 3 explicitly states: "Instead of abandoning technology completely, students are adopting practical habits..."'
      }
    ]
  },
  {
    id: 'pass-2',
    theme: 'Environment & Sustainability in Lebanon',
    title: 'Guardians of the Cedars: Youth-Led Reforestation in Lebanon',
    level: 'Grade 9 Brevet Official Standard',
    paragraphs: [
      '1. Lebanon’s iconic cedar forests have stood as a symbol of resilience for thousands of years. Yet, in recent decades, wildfires, urban expansion, and climate change have severely threatened these precious ecosystems. Recognizing that waiting for solutions is no longer an option, hundreds of Lebanese high school and middle school students have stepped forward to protect their natural heritage.',
      '2. Every autumn, student volunteers partner with environmental organizations in the Chouf and Tannourine reserves to plant native saplings. Before planting begins, experts train the young volunteers on soil preparation and water conservation techniques. Although the physical labor on steep mountain slopes is exhausting, participants describe the experience as deeply rewarding.',
      '3. Beyond planting trees, these youth ambassadors return to their local communities to raise awareness about waste sorting and wildfire prevention. Their efforts demonstrate that when young citizens combine environmental knowledge with collective action, they can create lasting positive change for future generations.'
    ],
    glossary: [
      { word: 'resilience', meaning: 'ability to recover quickly from difficulties', ar: 'الصمود / المرونة' },
      { word: 'ecosystems', meaning: 'communities of living organisms and their environment', ar: 'الأنظمة البيئية' },
      { word: 'saplings', meaning: 'young trees', ar: 'شتلات الأشجار الصغيرة' },
      { word: 'rewarding', meaning: 'giving satisfaction and fulfillment', ar: 'مُرضٍ / ذو قيمة' },
      { word: 'collective', meaning: 'done by people acting as a group', ar: 'جماعي' }
    ],
    questions: [
      {
        id: 'rq2-1',
        type: 'Cause & Effect',
        question: 'According to Paragraph 1, which of the following is NOT mentioned as a threat to Lebanon’s cedar forests?',
        options: ['Wildfires', 'Urban expansion', 'Climate change', 'Tourism festivals'],
        correctIndex: 3,
        explanation:
          'Paragraph 1 lists "wildfires, urban expansion, and climate change" as threats; tourism festivals are not mentioned.'
      },
      {
        id: 'rq2-2',
        type: 'Pronoun Reference',
        question: 'What does "Their" in Paragraph 3 ("Their efforts demonstrate...") refer to?',
        options: [
          'local communities',
          'these youth ambassadors',
          'future generations',
          'mountain slopes'
        ],
        correctIndex: 1,
        explanation:
          'The previous sentence begins with "these youth ambassadors return to their local communities...", so "Their efforts" belongs to the youth ambassadors.'
      },
      {
        id: 'rq2-3',
        type: 'Contrast & Comprehension',
        question: 'How do student volunteers feel about planting saplings on mountain slopes?',
        options: [
          'They find it easy and effortless.',
          'They feel it is tiring physically, yet emotionally fulfilling.',
          'They refuse to work without financial payment.',
          'They prefer staying in classrooms.'
        ],
        correctIndex: 1,
        explanation:
          'Paragraph 2 states: "Although the physical labor on steep mountain slopes is exhausting, participants describe the experience as deeply rewarding."'
      }
    ]
  }
];

// ============================================================================
// 4. GRADE 9 ESSAY WRITING STUDIO PROMPTS & TRANSITION BANK
// ============================================================================

const ESSAY_PROMPTS = [
  {
    id: 'ep-1',
    type: 'Problem-Solution / Opinion Essay',
    title: 'Social Media & Lebanese Teenagers',
    prompt:
      'Many Lebanese teenagers spend several hours daily on social media platforms. In a well-organized essay of 4 paragraphs (150–200 words), discuss two negative effects of excessive social media use on students and suggest practical solutions to achieve a healthy balance.',
    modelHook:
      'In today’s hyper-connected world, social media has become an inseparable part of almost every Lebanese teenager’s daily routine.',
    modelThesis:
      'Although online platforms facilitate communication, excessive screen time harms academic focus and sleep quality; therefore, students must adopt strict time-management habits and engage in offline activities.'
  },
  {
    id: 'ep-2',
    type: 'Environmental / Civic Essay',
    title: 'Protecting Lebanon’s Natural Environment',
    prompt:
      'Pollution and littering threaten Lebanon’s beaches, rivers, and forests. Write a 4-paragraph essay explaining why protecting the environment is essential and describing two concrete actions youth can take in their schools and neighborhoods.',
    modelHook:
      'Blessed with breathtaking mountains and a historic Mediterranean coastline, Lebanon possesses natural beauty that deserves urgent protection.',
    modelThesis:
      'Preserving Lebanon’s environment is vital for public health and future generations, and teenagers can lead this change through school recycling initiatives and community clean-up campaigns.'
  },
  {
    id: 'ep-3',
    type: 'Narrative / Reflective Essay',
    title: 'A Challenge That Taught Me Perseverance',
    prompt:
      'Write a 4-paragraph narrative essay about a difficult academic or personal challenge you faced, how you overcame it, and what valuable lesson you learned from the experience.',
    modelHook:
      'True growth rarely happens when life is effortless; rather, it emerges when we confront obstacles that test our determination.',
    modelThesis:
      'Preparing for a major academic milestone taught me that consistent daily effort and self-belief can turn initial fear into lasting confidence.'
  }
];

const TRANSITION_BANK = {
  Introduction: ['In today’s modern world,', 'Over the past decade,', 'It is widely acknowledged that'],
  'Body Paragraph 1': ['First and foremost,', 'To begin with,', 'One major factor is that'],
  'Body Paragraph 2': ['Furthermore,', 'In addition to this,', 'On the other hand,', 'Conversely,'],
  'Cause & Result': ['Consequently,', 'As a result,', 'Therefore,', 'Due to this,'],
  Conclusion: ['In conclusion,', 'To sum up,', 'All things considered,']
};

// ============================================================================
// 5. MOCK BREVET EXAM SIMULATOR DATA
// ============================================================================

const MOCK_EXAM_QUESTIONS = [
  {
    id: 'me-1',
    section: 'Part I: Reading Comprehension',
    question:
      'Excerpt: "While renewable solar energy has expanded rapidly across Lebanese households, battery maintenance remains costly for low-income families." What is the relationship between the two clauses?',
    options: ['Cause and Effect', 'Contrast / Concession', 'Chronological Order', 'Example'],
    correctIndex: 1,
    points: 20
  },
  {
    id: 'me-2',
    section: 'Part II: Brevet Grammar & Structure',
    question:
      'Rewrite correctly: "Although he studied hard, but he felt nervous before the exam."',
    options: [
      'Although he studied hard, he felt nervous before the exam.',
      'Despite he studied hard, he felt nervous before the exam.',
      'Although studying hard, but he felt nervous before the exam.',
      'However he studied hard, he felt nervous before the exam.'
    ],
    correctIndex: 0,
    points: 20
  },
  {
    id: 'me-3',
    section: 'Part II: Brevet Grammar & Structure',
    question:
      'Transform into Passive Voice: "The Ministry of Education will announce the Brevet results next week."',
    options: [
      'The Brevet results will announce next week.',
      'The Brevet results will be announced by the Ministry of Education next week.',
      'The Brevet results are announced by the Ministry of Education next week.',
      'The Brevet results would be announced next week.'
    ],
    correctIndex: 1,
    points: 20
  },
  {
    id: 'me-4',
    section: 'Part II: Brevet Grammar & Structure',
    question:
      'Select the error in: "Neither the teacher nor the students (A) was aware (B) that the schedule (C) had changed (D)."',
    options: ['(A) the students', '(B) was aware → should be "were aware"', '(C) the schedule', '(D) had changed'],
    correctIndex: 1,
    points: 20
  },
  {
    id: 'me-5',
    section: 'Part III: Academic Writing Mechanics',
    question:
      'Which sentence is the strongest, most formal Thesis Statement for a Grade 9 Brevet essay?',
    options: [
      'In this essay I am going to write about why pollution is very bad in Lebanon.',
      'Pollution is bad and people should stop throwing garbage everywhere.',
      'Because unchecked pollution threatens Lebanon’s ecosystems and public health, strict government laws and youth awareness campaigns are urgently required.',
      'Let me tell you two reasons why pollution is a big problem.'
    ],
    correctIndex: 2,
    points: 20
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persistent User State
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(1);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [lebaneseBridge, setLebaneseBridge] = useState(true);
  const [accent, setAccent] = useState('en-US');

  // Navigation & Active Tabs
  const [activeTab, setActiveTab] = useState('roadmap'); // roadmap | grammar | reading | writing | exam
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);

  // Grammar Lab State
  const [drillIdx, setDrillIdx] = useState(0);
  const [selectedDrillOption, setSelectedDrillOption] = useState(null);
  const [drillSubmitted, setDrillSubmitted] = useState(false);

  // Reading Comprehension State
  const [selectedPassageIdx, setSelectedPassageIdx] = useState(0);
  const [readingAnswers, setReadingAnswers] = useState({});
  const [readingChecked, setReadingChecked] = useState(false);

  // Essay Writing Studio State
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [essayDraft, setEssayDraft] = useState({
    intro: '',
    body1: '',
    body2: '',
    conclusion: ''
  });
  const [activeDraftField, setActiveDraftField] = useState('intro');
  const [showModelExample, setShowModelExample] = useState(false);

  // Mock Exam Simulator State
  const [examAnswers, setExamAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examSecondsLeft, setExamSecondsLeft] = useState(600); // 10-minute sprint
  const [examTimerRunning, setExamTimerRunning] = useState(false);

  // Toast Notification
  const [toast, setToast] = useState(null);

  // Load saved progress from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hussein_brevet_academy_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.xp === 'number') setXp(parsed.xp);
        if (typeof parsed.streak === 'number') setStreak(parsed.streak);
        if (Array.isArray(parsed.completedLessons)) setCompletedLessons(parsed.completedLessons);
        if (typeof parsed.lebaneseBridge === 'boolean') setLebaneseBridge(parsed.lebaneseBridge);
        if (parsed.accent) setAccent(parsed.accent);
      }
    } catch (e) {
      // Fallback safely if localStorage is restricted
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        'hussein_brevet_academy_v2',
        JSON.stringify({ xp, streak, completedLessons, lebaneseBridge, accent })
      );
    } catch (e) {
      // Ignore storage errors
    }
  }, [xp, streak, completedLessons, lebaneseBridge, accent]);

  // Mock Exam Timer Effect
  useEffect(() => {
    if (!examTimerRunning || examSubmitted) return;
    const timer = setInterval(() => {
      setExamSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setExamSubmitted(true);
          setExamTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examTimerRunning, examSubmitted]);

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const awardXP = (amount, label) => {
    setXp((prev) => prev + amount);
    triggerToast(`+${amount} XP • ${label}`);
  };

  // Text-to-Speech Helper
  const speakText = (text, rate = 1.0) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      triggerToast('Voice playback is not supported on this device.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  // Toggle Lesson Completion
  const toggleLessonComplete = (lessonId) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter((id) => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
      awardXP(30, 'Lesson Mastered!');
    }
  };

  // Calculate Brevet Readiness Percentage
  const totalLessonsCount = useMemo(
    () => CURRICULUM_STAGES.reduce((acc, st) => acc + st.lessons.length, 0),
    []
  );

  const brevetReadiness = useMemo(() => {
    const lessonWeight = (completedLessons.length / totalLessonsCount) * 60;
    const xpWeight = Math.min(40, (xp / 600) * 40);
    return Math.min(100, Math.round(lessonWeight + xpWeight));
  }, [completedLessons, totalLessonsCount, xp]);

  const rankTitle = useMemo(() => {
    if (brevetReadiness < 20) return 'Stage 1: Zero Foundations';
    if (brevetReadiness < 45) return 'Stage 2: Sentence Builder';
    if (brevetReadiness < 70) return 'Stage 3: Grade 8 Scholar';
    if (brevetReadiness < 90) return 'Stage 4: Brevet Contender';
    return 'Grade 9 Brevet Distinction';
  }, [brevetReadiness]);

  // Essay Heuristic Analyzer
  const essayAnalysis = useMemo(() => {
    const fullText = `${essayDraft.intro} ${essayDraft.body1} ${essayDraft.body2} ${essayDraft.conclusion}`.trim();
    const words = fullText ? fullText.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;

    const allConnectors = Object.values(TRANSITION_BANK).flat().map((c) => c.toLowerCase().replace(',', ''));
    const lowerText = fullText.toLowerCase();
    const usedConnectors = allConnectors.filter((conn) => lowerText.includes(conn));

    const weakWordsList = ['very good', 'very bad', 'things', 'stuff', 'a lot of', 'nice', 'big problem'];
    const foundWeakWords = weakWordsList.filter((w) => lowerText.includes(w));

    const filledParagraphs = [
      essayDraft.intro.trim().length > 15,
      essayDraft.body1.trim().length > 20,
      essayDraft.body2.trim().length > 20,
      essayDraft.conclusion.trim().length > 15
    ].filter(Boolean).length;

    let estimatedScore = 0;
    if (wordCount > 0) {
      estimatedScore += Math.min(4, filledParagraphs); // up to 4 pts for 4-paragraph structure
      estimatedScore += wordCount >= 140 && wordCount <= 230 ? 3 : wordCount >= 80 ? 2 : 1; // length
      estimatedScore += usedConnectors.length >= 3 ? 2 : usedConnectors.length >= 1 ? 1 : 0; // cohesion
      estimatedScore += foundWeakWords.length === 0 && wordCount >= 60 ? 1 : 0; // vocabulary precision
    }

    return {
      wordCount,
      usedConnectors,
      foundWeakWords,
      filledParagraphs,
      estimatedScore
    };
  }, [essayDraft]);

  const insertTransitionWord = (phrase) => {
    setEssayDraft((prev) => {
      const current = prev[activeDraftField];
      const spacer = current && !current.endsWith(' ') ? ' ' : '';
      return {
        ...prev,
        [activeDraftField]: current + spacer + phrase + ' '
      };
    });
  };

  const currentStage = CURRICULUM_STAGES[selectedStageIdx];
  const currentDrill = BREVET_GRAMMAR_DRILLS[drillIdx];
  const currentPassage = READING_PASSAGES[selectedPassageIdx];
  const currentEssayPrompt = ESSAY_PROMPTS[selectedPromptIdx];

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* TOP ACADEMIC HEADER */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Student & Curriculum Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-emerald-500/20">
              H9
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base sm:text-lg tracking-tight text-white">
                  HUSSEIN’S BREVET ACADEMY
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Lebanese CRDP Grade 9
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Zero to Grade 9 Mastery • Grammar, Reading & Essay Writing 🇱🇧
              </p>
            </div>
          </div>

          {/* Controls: Lebanese Bridge Toggle, Accent & XP */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <button
              onClick={() => setLebaneseBridge(!lebaneseBridge)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                lebaneseBridge
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
              title="Toggle Arabic/Arabizi & Lebanese/French Interference Notes"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Lebanese Bridge: {lebaneseBridge ? 'ON' : 'OFF'}</span>
            </button>

            <select
              value={accent}
              onChange={(e) => setAccent(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="en-US">🇺🇸 US Voice</option>
              <option value="en-GB">🇬🇧 UK Voice</option>
            </select>

            <div className="flex items-center gap-2.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold">
              <span className="flex items-center gap-1 text-amber-400">
                <Flame className="w-3.5 h-3.5" /> {streak}d
              </span>
              <span className="text-slate-700">|</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <Zap className="w-3.5 h-3.5" /> {xp} XP
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* BREVET READINESS DASHBOARD BANNER */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Target: Official Grade 9 Brevet Certification</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                Welcome back, Hussein! Build your Grade 9 English mastery step by step.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Progress systematically from foundational phonics and sentence structure up to official Brevet Passive Voice, Reported Speech, Reading Analysis, and 4-Paragraph Essays.
              </p>
            </div>

            {/* Readiness Meter Card */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 sm:p-5 min-w-[280px] sm:min-w-[320px] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                    Brevet Readiness Meter
                  </span>
                  <h3 className="font-bold text-base text-emerald-400">{rankTitle}</h3>
                </div>
                <span className="text-2xl font-extrabold text-white">{brevetReadiness}%</span>
              </div>

              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                  style={{ width: `${brevetReadiness}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  Lessons: <strong className="text-white">{completedLessons.length}</strong>/{totalLessonsCount}
                </span>
                <button
                  onClick={() => {
                    setXp(0);
                    setCompletedLessons([]);
                    triggerToast('Progress reset to Zero.');
                  }}
                  className="text-slate-500 hover:text-rose-400 flex items-center gap-1 transition"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5 PRIMARY WORKSPACE TABS */}
        <nav className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {[
            { id: 'roadmap', label: '1. Zero → Brevet Roadmap', icon: Layers },
            { id: 'grammar', label: '2. Grammar & Trap Lab', icon: Sparkles },
            { id: 'reading', label: '3. Brevet Comprehension', icon: BookOpen },
            { id: 'writing', label: '4. Essay Writing Studio', icon: PenTool },
            { id: 'exam', label: '5. Mock Brevet Exam', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  active
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* ==================================================================== */}
        {/* VIEW 1: 6-STAGE ZERO TO GRADE 9 BREVET CURRICULUM ROADMAP            */}
        {/* ==================================================================== */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            {/* 6 Stages Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CURRICULUM_STAGES.map((stage, idx) => {
                const isSelected = idx === selectedStageIdx;
                const stageCompletedCount = stage.lessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setSelectedStageIdx(idx)}
                    className={`text-left p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? 'bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                      <span className={isSelected ? 'text-emerald-400' : 'text-slate-400'}>
                        STAGE {stage.number} • {stage.levelTag}
                      </span>
                      <span className="text-emerald-400">
                        {stageCompletedCount}/{stage.lessons.length} Done
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-white">{stage.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{stage.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 text-xs font-bold">
                    STAGE {currentStage.number} ({currentStage.levelTag})
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  {currentStage.title}
                </h2>
                <p className="text-sm text-slate-400">{currentStage.description}</p>
              </div>

              {/* Lebanese Bridge Strategic Alert */}
              {lebaneseBridge && (
                <div className="bg-emerald-950/35 border border-emerald-500/30 rounded-xl p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm space-y-1">
                    <p className="font-bold text-emerald-300">
                      Lebanese & French Interference Bridge:
                    </p>
                    <p className="text-slate-300 leading-relaxed">{currentStage.bridgeNote}</p>
                  </div>
                </div>
              )}

              {/* Lessons List inside Current Stage */}
              <div className="space-y-5">
                {currentStage.lessons.map((lesson) => {
                  const isDone = completedLessons.includes(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      className={`bg-slate-950 border rounded-2xl p-5 space-y-4 transition ${
                        isDone ? 'border-emerald-500/40' : 'border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-lg text-white">{lesson.title}</h3>
                          <p className="text-xs sm:text-sm text-cyan-300 font-medium mt-1">
                            📐 Rule: {lesson.rule}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleLessonComplete(lesson.id)}
                          className={`self-start sm:self-center px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                            isDone
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                              : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{isDone ? 'Completed (+30 XP)' : 'Mark Lesson Mastered'}</span>
                        </button>
                      </div>

                      {/* Examples with Audio + Lebanese Bridge */}
                      <div className="grid grid-cols-1 gap-3 pt-2">
                        {lesson.examples.map((ex, eIdx) => (
                          <div
                            key={eIdx}
                            className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/90 space-y-2"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <p className="font-semibold text-sm sm:text-base text-white">
                                {ex.en}
                              </p>
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  onClick={() => speakText(ex.en, 1.0)}
                                  className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 text-xs font-bold flex items-center gap-1"
                                >
                                  <Volume2 className="w-3.5 h-3.5" /> Listen
                                </button>
                                <button
                                  onClick={() => speakText(ex.en, 0.68)}
                                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                                >
                                  0.7x Slow
                                </button>
                              </div>
                            </div>

                            {lebaneseBridge && (
                              <div className="pt-2 border-t border-slate-800/80 space-y-1 text-xs">
                                <p className="text-emerald-400 font-bold" dir="rtl">
                                  {ex.ar}
                                </p>
                                <p className="text-slate-400">{ex.arabizi}</p>
                                <p className="text-amber-300/90 font-medium">
                                  ⚠️ Exam Tip: {ex.trap}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* VIEW 2: GRAMMAR & SENTENCE LAB (DRILLS + LEBANESE/FRENCH TRAP FIXER) */}
        {/* ==================================================================== */}
        {activeTab === 'grammar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 6 Cols: Interactive Grade 9 Brevet Grammar Drill */}
            <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">
                    BREVET GRAMMAR DRILL ({drillIdx + 1}/{BREVET_GRAMMAR_DRILLS.length})
                  </span>
                  <span className="text-xs font-bold text-amber-400">+25 XP</span>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    {currentDrill.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 leading-snug">
                    {currentDrill.prompt}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {currentDrill.options.map((opt, idx) => {
                    let style =
                      'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700';
                    if (drillSubmitted) {
                      if (idx === currentDrill.correctIndex) {
                        style = 'bg-emerald-950/70 border-emerald-500 text-emerald-300 font-bold';
                      } else if (idx === selectedDrillOption) {
                        style = 'bg-rose-950/70 border-rose-500 text-rose-300';
                      }
                    } else if (selectedDrillOption === idx) {
                      style = 'bg-slate-800 border-cyan-500 text-white';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          if (!drillSubmitted) setSelectedDrillOption(idx);
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {drillSubmitted && (
                  <div
                    className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                      selectedDrillOption === currentDrill.correctIndex
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    <strong>Explanation:</strong> {currentDrill.explanation}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-2">
                {!drillSubmitted ? (
                  <button
                    disabled={selectedDrillOption === null}
                    onClick={() => {
                      setDrillSubmitted(true);
                      if (selectedDrillOption === currentDrill.correctIndex) {
                        awardXP(25, 'Brevet Grammar Rule Mastered!');
                      }
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 disabled:opacity-40 text-slate-950 font-bold text-sm transition"
                  >
                    Verify Answer
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setDrillIdx((prev) => (prev + 1) % BREVET_GRAMMAR_DRILLS.length);
                      setSelectedDrillOption(null);
                      setDrillSubmitted(false);
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-1"
                  >
                    <span>Next Grammar Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right 6 Cols: Lebanese & French Interference Trap Fixer */}
            <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">
                  LEBANESE & FRENCH INTERFERENCE FIXER
                </span>
                <h3 className="text-lg font-bold text-white mt-2">
                  Eliminate "Faux Amis" & Literal Arabic Transfers
                </h3>
                <p className="text-xs text-slate-400">
                  Graders in Lebanese Official Exams immediately spot these 6 errors. Tap any card to hear the natural English version.
                </p>
              </div>

              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {LEBANESE_FRENCH_TRAPS.map((trap) => (
                  <div
                    key={trap.id}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        {trap.origin}
                      </span>
                      <button
                        onClick={() => speakText(trap.correct, 1.0)}
                        className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Hear Correct
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-rose-400 line-through">
                      ✗ {trap.wrong}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-400 font-bold">
                      ✓ {trap.correct}
                    </p>
                    <p className="text-xs text-slate-300">{trap.rule}</p>
                    {lebaneseBridge && (
                      <p className="text-xs text-slate-400 pt-1 border-t border-slate-900" dir="rtl">
                        {trap.arNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* VIEW 3: BREVET READING COMPREHENSION & TEXT ANALYSIS TRAINER         */}
        {/* ==================================================================== */}
        {activeTab === 'reading' && (
          <div className="space-y-6">
            {/* Passage Selector */}
            <div className="flex flex-wrap items-center gap-3">
              {READING_PASSAGES.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPassageIdx(idx);
                    setReadingAnswers({});
                    setReadingChecked(false);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
                    selectedPassageIdx === idx
                      ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Text {idx + 1}: {p.theme}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Reading Passage & Academic Glossary (7 Cols) */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {currentPassage.level}
                    </span>
                    <h2 className="text-xl font-extrabold text-white mt-1">
                      {currentPassage.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => speakText(currentPassage.paragraphs.join(' '), 0.95)}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Volume2 className="w-4 h-4" /> Read Passage Aloud
                  </button>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {currentPassage.paragraphs.map((para, idx) => (
                    <p key={idx} className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Context Vocabulary Box */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5" /> Key Brevet Vocabulary in Context
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentPassage.glossary.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex items-center justify-between gap-2"
                      >
                        <div>
                          <strong className="text-cyan-300">{item.word}:</strong>{' '}
                          <span className="text-slate-300">{item.meaning}</span>
                        </div>
                        {lebaneseBridge && (
                          <span className="text-emerald-400 font-bold shrink-0" dir="rtl">
                            {item.ar}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Brevet Comprehension Questions (5 Cols) */}
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="font-bold text-lg text-white">Brevet Text Analysis Questions</h3>
                  <p className="text-xs text-slate-400">
                    Answer all questions before checking your Brevet comprehension score.
                  </p>
                </div>

                <div className="space-y-5">
                  {currentPassage.questions.map((q, qIdx) => {
                    const userChoice = readingAnswers[q.id];
                    return (
                      <div key={q.id} className="space-y-2.5">
                        <span className="inline-block px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 text-[10px] font-bold uppercase">
                          Q{qIdx + 1} • {q.type}
                        </span>
                        <p className="text-sm font-bold text-white">{q.question}</p>

                        <div className="space-y-1.5">
                          {q.options.map((opt, oIdx) => {
                            let cls =
                              'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700';
                            if (readingChecked) {
                              if (oIdx === q.correctIndex) {
                                cls =
                                  'bg-emerald-950/70 border-emerald-500 text-emerald-300 font-bold';
                              } else if (userChoice === oIdx) {
                                cls = 'bg-rose-950/70 border-rose-500 text-rose-300';
                              }
                            } else if (userChoice === oIdx) {
                              cls = 'bg-slate-800 border-cyan-500 text-white';
                            }

                            return (
                              <button
                                key={oIdx}
                                onClick={() => {
                                  if (!readingChecked) {
                                    setReadingAnswers({ ...readingAnswers, [q.id]: oIdx });
                                  }
                                }}
                                className={`w-full text-left p-3 rounded-xl border text-xs transition ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {readingChecked && (
                          <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800">
                            💡 {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => {
                    if (!readingChecked) {
                      setReadingChecked(true);
                      const correctCount = currentPassage.questions.filter(
                        (q) => readingAnswers[q.id] === q.correctIndex
                      ).length;
                      if (correctCount > 0) {
                        awardXP(correctCount * 15, `Reading Score: ${correctCount}/${currentPassage.questions.length}`);
                      }
                    } else {
                      setReadingAnswers({});
                      setReadingChecked(false);
                    }
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
                >
                  {readingChecked ? 'Reset Comprehension Questions' : 'Check Comprehension Answers'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* VIEW 4: GRADE 9 GUIDED & FREE ESSAY WRITING STUDIO                   */}
        {/* ==================================================================== */}
        {activeTab === 'writing' && (
          <div className="space-y-6">
            {/* Prompt Selector Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {ESSAY_PROMPTS.map((ep, idx) => (
                <button
                  key={ep.id}
                  onClick={() => {
                    setSelectedPromptIdx(idx);
                    setShowModelExample(false);
                  }}
                  className={`text-left p-4 rounded-2xl border transition ${
                    selectedPromptIdx === idx
                      ? 'bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    {ep.type}
                  </span>
                  <h3 className="font-bold text-sm text-white mt-0.5">{ep.title}</h3>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 8 Cols: 4-Paragraph Interactive Essay Builder */}
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-bold text-amber-400 uppercase">
                      Official Grade 9 Writing Prompt
                    </span>
                    <button
                      onClick={() => setShowModelExample(!showModelExample)}
                      className="text-xs font-bold text-cyan-400 hover:underline"
                    >
                      {showModelExample ? 'Hide Model Hook & Thesis' : 'View Model Hook & Thesis'}
                    </button>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {currentEssayPrompt.prompt}
                  </p>

                  {showModelExample && (
                    <div className="pt-3 mt-2 border-t border-slate-800 space-y-1.5 text-xs">
                      <p className="text-emerald-300">
                        <strong>Model Hook:</strong> "{currentEssayPrompt.modelHook}"
                      </p>
                      <p className="text-cyan-300">
                        <strong>Model Thesis:</strong> "{currentEssayPrompt.modelThesis}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Transition Word Quick-Insert Bar */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400">
                    Click a Grade 9 Transition Phrase to insert into your active paragraph ({activeDraftField.toUpperCase()}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(TRANSITION_BANK).map(([group, phrases]) =>
                      phrases.map((phrase) => (
                        <button
                          key={group + phrase}
                          onClick={() => insertTransitionWord(phrase)}
                          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-emerald-500/20 border border-slate-800 hover:border-emerald-500/40 text-xs text-slate-300 hover:text-emerald-300 transition"
                        >
                          + {phrase}
                        </button>
                      ))
                    )}
                  </div>
                </div>

                {/* 4 Structured Paragraphs */}
                <div className="space-y-4">
                  {[
                    {
                      key: 'intro',
                      label: 'Paragraph 1: Introduction (Hook + Background + Clear Thesis Statement)',
                      placeholder:
                        'Start with a strong general hook, introduce the topic in Lebanon/modern society, and end with your 2-part thesis statement...'
                    },
                    {
                      key: 'body1',
                      label: 'Paragraph 2: Body Paragraph 1 (Topic Sentence + Supporting Details/Example)',
                      placeholder:
                        'First and foremost, state your first main point clearly and support it with a concrete explanation or real-life example...'
                    },
                    {
                      key: 'body2',
                      label: 'Paragraph 3: Body Paragraph 2 (Second Main Point / Solution + Evidence)',
                      placeholder:
                        'Furthermore, introduce your second major argument or practical solution and explain its impact...'
                    },
                    {
                      key: 'conclusion',
                      label: 'Paragraph 4: Conclusion (Restate Thesis + Final Advice/Call to Action)',
                      placeholder:
                        'In conclusion, summarize your main points in fresh words and leave the reader with a memorable final thought...'
                    }
                  ].map((field) => (
                    <div key={field.key} className="space-y-1.5">
                      <label className="block text-xs font-bold text-emerald-400">
                        {field.label}
                      </label>
                      <textarea
                        rows={3}
                        value={essayDraft[field.key]}
                        onFocus={() => setActiveDraftField(field.key)}
                        onChange={(e) =>
                          setEssayDraft({ ...essayDraft, [field.key]: e.target.value })
                        }
                        placeholder={field.placeholder}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3.5 text-sm text-white placeholder-slate-600 focus:outline-none leading-relaxed"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() =>
                      setEssayDraft({ intro: '', body1: '', body2: '', conclusion: '' })
                    }
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                  >
                    Clear Draft
                  </button>
                  <button
                    onClick={() => {
                      if (essayAnalysis.wordCount >= 80) {
                        awardXP(50, 'Grade 9 Essay Evaluated!');
                      } else {
                        triggerToast('Write at least 80 words to earn Essay XP!');
                      }
                    }}
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
                  >
                    Submit Draft for XP (+50 XP)
                  </button>
                </div>
              </div>

              {/* Right 4 Cols: Automated CRDP Rubric & Live Draft Analyzer */}
              <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 h-fit">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="font-bold text-lg text-white flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span>CRDP Rubric Live Analyzer</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Real-time feedback based on Lebanese Grade 9 Official Writing Standards.
                  </p>
                </div>

                {/* Word Count & Estimated Score */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-bold uppercase">
                      Word Count
                    </span>
                    <p
                      className={`text-xl font-extrabold mt-0.5 ${
                        essayAnalysis.wordCount >= 140 && essayAnalysis.wordCount <= 230
                          ? 'text-emerald-400'
                          : 'text-white'
                      }`}
                    >
                      {essayAnalysis.wordCount}{' '}
                      <span className="text-xs font-normal text-slate-500">/ 150-200</span>
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-bold uppercase">
                      Rubric Score
                    </span>
                    <p className="text-xl font-extrabold text-cyan-400 mt-0.5">
                      {essayAnalysis.estimatedScore}{' '}
                      <span className="text-xs font-normal text-slate-500">/ 10 pts</span>
                    </p>
                  </div>
                </div>

                {/* Rubric Checklist */}
                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">4-Paragraph Structure</span>
                    <span
                      className={
                        essayAnalysis.filledParagraphs === 4
                          ? 'text-emerald-400 font-bold'
                          : 'text-amber-400 font-bold'
                      }
                    >
                      {essayAnalysis.filledParagraphs}/4 Paragraphs
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Academic Connectors Used</span>
                    <span
                      className={
                        essayAnalysis.usedConnectors.length >= 3
                          ? 'text-emerald-400 font-bold'
                          : 'text-amber-400 font-bold'
                      }
                    >
                      {essayAnalysis.usedConnectors.length} Found
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Informal / Weak Vocabulary</span>
                      <span
                        className={
                          essayAnalysis.foundWeakWords.length === 0
                            ? 'text-emerald-400 font-bold'
                            : 'text-rose-400 font-bold'
                        }
                      >
                        {essayAnalysis.foundWeakWords.length === 0
                          ? 'Clean ✓'
                          : `${essayAnalysis.foundWeakWords.length} Alert(s)`}
                      </span>
                    </div>
                    {essayAnalysis.foundWeakWords.length > 0 && (
                      <p className="text-[11px] text-rose-300 pt-1">
                        Replace weak phrases ({essayAnalysis.foundWeakWords.join(', ')}) with formal alternatives like <em>beneficial, detrimental, significant</em>.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* VIEW 5: MOCK BREVET OFFICIAL EXAM SIMULATOR                          */}
        {/* ==================================================================== */}
        {activeTab === 'exam' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">
                  OFFICIAL BREVET SIMULATION
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                  Grade 9 Comprehensive Assessment (100 Points)
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Tests Reading Comprehension, Passive Voice, Contrast Clauses, Error Identification, and Thesis Writing.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2 text-sm font-mono font-bold text-cyan-400">
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(examSecondsLeft)}</span>
                </div>
                {!examTimerRunning && !examSubmitted && (
                  <button
                    onClick={() => setExamTimerRunning(true)}
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
                  >
                    Start Timer
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {MOCK_EXAM_QUESTIONS.map((q, idx) => {
                const chosen = examAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-emerald-400">{q.section}</span>
                      <span className="text-slate-500">{q.points} Points</span>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-white">
                      {idx + 1}. {q.question}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                      {q.options.map((opt, oIdx) => {
                        let style =
                          'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';
                        if (examSubmitted) {
                          if (oIdx === q.correctIndex) {
                            style =
                              'bg-emerald-950/70 border-emerald-500 text-emerald-300 font-bold';
                          } else if (chosen === oIdx) {
                            style = 'bg-rose-950/70 border-rose-500 text-rose-300';
                          }
                        } else if (chosen === oIdx) {
                          style = 'bg-slate-800 border-cyan-500 text-white';
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => {
                              if (!examSubmitted) {
                                setExamAnswers({ ...examAnswers, [q.id]: oIdx });
                              }
                            }}
                            className={`text-left p-3.5 rounded-xl border text-xs sm:text-sm transition ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {examSubmitted ? (
              <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    Exam Score:{' '}
                    <span className="text-emerald-400">
                      {MOCK_EXAM_QUESTIONS.reduce(
                        (sum, q) => sum + (examAnswers[q.id] === q.correctIndex ? q.points : 0),
                        0
                      )}{' '}
                      / 100
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Review any highlighted answers above to strengthen your weak areas before your next attempt.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setExamAnswers({});
                    setExamSubmitted(false);
                    setExamSecondsLeft(600);
                    setExamTimerRunning(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
                >
                  Retake Mock Exam
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setExamSubmitted(true);
                  setExamTimerRunning(false);
                  const totalScore = MOCK_EXAM_QUESTIONS.reduce(
                    (sum, q) => sum + (examAnswers[q.id] === q.correctIndex ? q.points : 0),
                    0
                  );
                  if (totalScore > 0) {
                    awardXP(totalScore, `Mock Brevet Score: ${totalScore}/100`);
                  }
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20"
              >
                Submit Official Mock Exam & Calculate Score
              </button>
            )}
          </div>
        )}
      </main>

      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-emerald-500/50 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-bold animate-bounce">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}