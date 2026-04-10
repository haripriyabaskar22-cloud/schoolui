// Questions and courses remain for mock testing

export const mockCourses = [
  {
    id: 'c1',
    title: 'Mathematics Advanced',
    subject: 'Maths',
    description: 'Calculus, Algebra, and Probability concepts for advanced level.',
    questionCount: 5,
    duration: 10, // minutes
  },
  {
    id: 'c2',
    title: 'English Literature',
    subject: 'English',
    description: 'Comprehension, grammar, and vocabulary evaluation.',
    questionCount: 5,
    duration: 10,
  }
];

export const mockQuestions = {
  'c1': [
    {
      id: 'q1',
      questionText: 'What is the derivative of x^2?',
      options: ['x', '2x', 'x^2/2', '2'],
      correctAnswer: '2x'
    },
    {
      id: 'q2',
      questionText: 'If 3x + 5 = 14, what is x?',
      options: ['2', '3', '4', '5'],
      correctAnswer: '3'
    },
    {
      id: 'q3',
      questionText: 'What is the value of Pi to two decimal places?',
      options: ['3.12', '3.14', '3.16', '3.18'],
      correctAnswer: '3.14'
    },
    {
      id: 'q4',
      questionText: 'What is 15% of 200?',
      options: ['20', '30', '40', '50'],
      correctAnswer: '30'
    },
    {
      id: 'q5',
      questionText: 'Solve for y: y/4 = 5',
      options: ['10', '15', '20', '25'],
      correctAnswer: '20'
    }
  ],
  'c2': [
    {
      id: 'q6',
      questionText: 'Which of the following is a synonym for "Enormous"?',
      options: ['Tiny', 'Vast', 'Average', 'Soft'],
      correctAnswer: 'Vast'
    },
    {
      id: 'q7',
      questionText: 'Identify the verb in the sentence: "The cat jumps over the wall."',
      options: ['cat', 'jumps', 'over', 'wall'],
      correctAnswer: 'jumps'
    },
    {
      id: 'q8',
      questionText: 'What is the antonym of "Complex"?',
      options: ['Hard', 'Simple', 'Complicated', 'Intricate'],
      correctAnswer: 'Simple'
    },
    {
      id: 'q9',
      questionText: 'Choose the correct spelling:',
      options: ['Accomodation', 'Acommodation', 'Accommodation', 'Acomodation'],
      correctAnswer: 'Accommodation'
    },
    {
      id: 'q10',
      questionText: 'Which punctuation mark is used at the end of a question?',
      options: ['.', '!', ',', '?'],
      correctAnswer: '?'
    }
  ]
};
