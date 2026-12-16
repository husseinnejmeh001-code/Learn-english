/** Mock Brevet exam questions (100 points total). */

export const MOCK_EXAM_QUESTIONS = [
  {
    id: 'me-1',
    section: 'Part I: Reading Comprehension',
    question:
      'Excerpt: "While renewable solar energy has expanded rapidly across Lebanese households, battery maintenance remains costly for low-income families." What is the relationship between the two clauses?',
    options: ['Cause and Effect', 'Contrast / Concession', 'Chronological Order', 'Example'],
    correctIndex: 1,
    points: 20,
  },
  {
    id: 'me-2',
    section: 'Part II: Brevet Grammar & Structure',
    question: 'Rewrite correctly: "Although he studied hard, but he felt nervous before the exam."',
    options: [
      'Although he studied hard, he felt nervous before the exam.',
      'Despite he studied hard, he felt nervous before the exam.',
      'Although studying hard, but he felt nervous before the exam.',
      'However he studied hard, he felt nervous before the exam.',
    ],
    correctIndex: 0,
    points: 20,
  },
  {
    id: 'me-3',
    section: 'Part II: Brevet Grammar & Structure',
    question: 'Transform into Passive Voice: "The Ministry of Education will announce the Brevet results next week."',
    options: [
      'The Brevet results will announce next week.',
      'The Brevet results will be announced by the Ministry of Education next week.',
      'The Brevet results are announced by the Ministry of Education next week.',
      'The Brevet results would be announced next week.',
    ],
    correctIndex: 1,
    points: 20,
  },
  {
    id: 'me-4',
    section: 'Part II: Brevet Grammar & Structure',
    question:
      'Select the error in: "Neither the teacher nor the students (A) was aware (B) that the schedule (C) had changed (D)."',
    options: ['(A) the students', '(B) was aware → should be "were aware"', '(C) the schedule', '(D) had changed'],
    correctIndex: 1,
    points: 20,
  },
  {
    id: 'me-5',
    section: 'Part III: Academic Writing Mechanics',
    question: 'Which sentence is the strongest, most formal Thesis Statement for a Grade 9 Brevet essay?',
    options: [
      'In this essay I am going to write about why pollution is very bad in Lebanon.',
      'Pollution is bad and people should stop throwing garbage everywhere.',
      'Because unchecked pollution threatens Lebanon’s ecosystems and public health, strict government laws and youth awareness campaigns are urgently required.',
      'Let me tell you two reasons why pollution is a big problem.',
    ],
    correctIndex: 2,
    points: 20,
  },
];
