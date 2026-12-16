/** Six-stage roadmap from zero to the Grade 9 Lebanese Brevet (CRDP aligned). */

export const CURRICULUM_STAGES = [
  {
    id: 'stage-1',
    number: 1,
    levelTag: 'ZERO → GRADE 5',
    title: 'Foundations from Zero',
    subtitle: 'Phonics, Pronouns, Be/Have & Simple Tenses',
    description: 'Eliminate Lebanese pronunciation traps (P/B, V/F, TH) and master core English sentence mechanics.',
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
            trap: 'Never say "I have 14 years" (literal Arabic/French transfer).',
          },
          {
            en: 'Physics and biology are my favorite subjects at school.',
            ar: 'الفيزياء والبيولوجيا هنّي موادّي المفضّلة بالمدرسة.',
            arabizi: 'El-physics wel-biology henne mawadde el-mfaddale bel-madrase.',
            trap: 'Practice the "P" air-puff in Physics and "V" vibration in Favorite.',
          },
          {
            en: 'They are ready for the Brevet challenge this year.',
            ar: 'هنّي جاهزين لتحدّي البريفيه هيدي السنة.',
            arabizi: 'Henne jehzeen la-tahadde el-Brevet hayde el-sene.',
            trap: 'Put tongue lightly between teeth for "Th" in They and This.',
          },
        ],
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
            trap: 'Study → Studies (y changes to ies after a consonant with He/She/It).',
          },
          {
            en: 'Yesterday, we visited Baalbek and took amazing photos.',
            ar: 'مبارح زرنا بعلبك وأخدنا صور بتجنّن.',
            arabizi: 'Mberih zerna Baalbek w akhadna sowar btetjannan.',
            trap: 'Take → Took (Irregular past). Never say "taked".',
          },
        ],
      },
    ],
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
            trap: '"Yet" is a high-scoring Grade 9 alternative to "but".',
          },
          {
            en: 'Lebanon faces electricity challenges, so many homes use solar panels.',
            ar: 'لبنان بيواجه تحدّيات بالكهرباء، لهيك كتير بيوت بيستعملوا طاقة شمسية.',
            arabizi: 'Lebnen bywejeh tahaddiyet bel-kahraba, laheik kteer byout byesta3mlo ta2a shamsiyye.',
            trap: 'Use ", so" to show result between two complete sentences.',
          },
        ],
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
            trap: 'Never say "should to limit" or "should limits".',
          },
          {
            en: 'Students must manage their time effectively during official exams.',
            ar: 'الطلاب لازم ينظّموا وقتن بفعالية خلال الامتحانات الرسمية.',
            arabizi: 'El-tollab lezim ynazzmo wa2ton b-fa3aliyye khilel el-imtihanet el-rasmiyye.',
            trap: '"Must" expresses strong necessity or school/exam rules.',
          },
        ],
      },
    ],
  },
  {
    id: 'stage-3',
    number: 3,
    levelTag: 'GRADE 8',
    title: 'Intermediate Clauses & Perfect Tense',
    subtitle: 'Present Perfect vs. Past Simple, Conditionals 0/1/2 & Relative Clauses',
    description: 'Master the core grammar structures required for Grade 8–9 transition and complex sentence writing.',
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
            trap: 'Use "for" + duration (six months); use "since" + starting point (September / 2025).',
          },
          {
            en: 'Have you ever volunteered in an environmental clean-up campaign?',
            ar: 'شي مرّة تطوّعت بحملة تنظيف بيئية؟',
            arabizi: 'Shee marra tatawwa3t b-hamlet tanzeef bi2iyye?',
            trap: 'Use "ever" in questions about life experiences.',
          },
        ],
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
            trap: 'Never put "will" inside the "If" clause!',
          },
          {
            en: 'If I were the Minister of Environment, I would enforce strict recycling laws in Lebanon.',
            ar: 'لو كنت وزير البيئة، كنت فرضت قوانين إعادة تدوير صارمة بلبنان.',
            arabizi: 'Law kent wazeer el-bi2a, kent faradet qawaneen i3adet tadweer sarme b-Lebnen.',
            trap: 'In Type 2 Conditionals, use "If I were" (formal Brevet standard) + "would + base verb".',
          },
        ],
      },
    ],
  },
  {
    id: 'stage-4',
    number: 4,
    levelTag: 'GRADE 9 BREVET',
    title: 'Brevet Official Exam Grammar',
    subtitle: 'Passive Voice, Reported Speech, Conditional Type 3 & Linking Words',
    description: 'High-yield grammar transformations directly tested in Lebanese Official Grade 9 (Brevet) Exams.',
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
            trap: 'Check singular vs. plural! "Five hundred trees" is plural → WERE planted (not was).',
          },
          {
            en: 'Active: Factories are polluting the Litani River. → Passive: The Litani River is being polluted by factories.',
            ar: 'المصانع عم تلوّث نهر الليطاني ← نهر الليطاني عم يتلوّث من قبل المصانع.',
            arabizi: 'Nahr el-Litani 3am yetlawwath men qibal el-masani3.',
            trap: 'Present Continuous Passive requires: is/are + BEING + V3.',
          },
        ],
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
            trap: 'Yesterday → the day before / the previous day; Simple Past → Past Perfect (had + V3).',
          },
          {
            en: 'Although social media connects teens, it can cause anxiety. = Despite connecting teens, social media can cause anxiety.',
            ar: 'بالرغم إنّو السوشال ميديا بتقرّب المراهقين، بس ممكن تسبّب قلق.',
            arabizi: 'Bel-roghm enno el-social media bt2arreb el-mourahiqeen, bas momken tsabbeb qalaq.',
            trap: 'NEVER write "Despite of" or "Although + Verb-ing"!',
          },
        ],
      },
    ],
  },
  {
    id: 'stage-5',
    number: 5,
    levelTag: 'GRADE 9 BREVET',
    title: 'Reading Comprehension Mastery',
    subtitle: 'Main Ideas, Pronoun Referents, Context Clues & Inference',
    description: 'Learn the exact strategies to score full marks on Grade 9 CRDP reading comprehension passages.',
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
            trap: 'Ensure exact number agreement: "they" must refer to a plural noun.',
          },
          {
            en: 'Text: "Unlike his apathetic classmates, Rami eagerly organized the charity drive." → "Apathetic" means uninterested / indifferent.',
            ar: '"Unlike" بتدلّ ع التناقض، فـ "apathetic" عكس "eagerly" يعني غير مهتم.',
            arabizi: '"Unlike" betdell 3al-tanaqod, fa "apathetic" ya3ne ghayr mouhtamm.',
            trap: 'Signal words like "unlike", "however", and "whereas" reveal opposite meanings!',
          },
        ],
      },
    ],
  },
  {
    id: 'stage-6',
    number: 6,
    levelTag: 'GRADE 9 BREVET',
    title: 'Brevet 4-Paragraph Essay Architecture',
    subtitle: 'Hook, Thesis Statement, Topic Sentences, Evidence & Conclusion',
    description: 'Master the official Grade 9 writing rubric: Content, Organization, Grammar, and Mechanics.',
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
            trap: 'Never start an essay with "In this essay I will talk about...". Write a formal thesis!',
          },
        ],
      },
    ],
  },
];
