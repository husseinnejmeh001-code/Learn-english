/** Essay prompts and academic transition phrases for the writing studio. */

export const ESSAY_PROMPTS = [
  {
    id: 'ep-1',
    type: 'Problem-Solution / Opinion Essay',
    title: 'Social Media & Lebanese Teenagers',
    prompt:
      'Many Lebanese teenagers spend several hours daily on social media platforms. In a well-organized essay of 4 paragraphs (150–200 words), discuss two negative effects of excessive social media use on students and suggest practical solutions to achieve a healthy balance.',
    modelHook:
      'In today’s hyper-connected world, social media has become an inseparable part of almost every Lebanese teenager’s daily routine.',
    modelThesis:
      'Although online platforms facilitate communication, excessive screen time harms academic focus and sleep quality; therefore, students must adopt strict time-management habits and engage in offline activities.',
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
      'Preserving Lebanon’s environment is vital for public health and future generations, and teenagers can lead this change through school recycling initiatives and community clean-up campaigns.',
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
      'Preparing for a major academic milestone taught me that consistent daily effort and self-belief can turn initial fear into lasting confidence.',
  },
];

export const TRANSITION_BANK = {
  Introduction: ['In today’s modern world,', 'Over the past decade,', 'It is widely acknowledged that'],
  'Body Paragraph 1': ['First and foremost,', 'To begin with,', 'One major factor is that'],
  'Body Paragraph 2': ['Furthermore,', 'In addition to this,', 'On the other hand,', 'Conversely,'],
  'Cause & Result': ['Consequently,', 'As a result,', 'Therefore,', 'Due to this,'],
  Conclusion: ['In conclusion,', 'To sum up,', 'All things considered,'],
};
