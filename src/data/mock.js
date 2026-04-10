// Questions and courses remain for mock testing

export const mockCourses = [
  {
    id: 'c1',
    title: 'Mathematics Advanced',
    subject: 'Maths',
    description: 'Calculus, Algebra, and Probability concepts for advanced level.',
    questionCount: 10,
    duration: 15, // minutes
  },
  {
    id: 'c2',
    title: 'English Literature',
    subject: 'English',
    description: 'Comprehension, grammar, and vocabulary evaluation.',
    questionCount: 10,
    duration: 15,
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
    },
    {
      id: 'q11',
      questionText: 'What is the square root of 144?',
      options: ['10', '11', '12', '14'],
      correctAnswer: '12'
    },
    {
      id: 'q12',
      questionText: 'What is the sum of angles in a triangle?',
      options: ['90°', '180°', '270°', '360°'],
      correctAnswer: '180°'
    },
    {
      id: 'q13',
      questionText: 'What is 7 squared?',
      options: ['14', '49', '56', '64'],
      correctAnswer: '49'
    },
    {
      id: 'q14',
      questionText: 'Solve for x: 2x - 4 = 10',
      options: ['3', '5', '7', '9'],
      correctAnswer: '7'
    },
    {
      id: 'q15',
      questionText: 'What is the value of 5! (5 factorial)?',
      options: ['60', '100', '120', '150'],
      correctAnswer: '120'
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
    },
    {
      id: 'q16',
      questionText: 'Who wrote "Romeo and Juliet"?',
      options: ['Charles Dickens', 'William Shakespeare', 'Mark Twain', 'Jane Austen'],
      correctAnswer: 'William Shakespeare'
    },
    {
      id: 'q17',
      questionText: 'What is a person who writes a book called?',
      options: ['Painter', 'Author', 'Actor', 'Director'],
      correctAnswer: 'Author'
    },
    {
      id: 'q18',
      questionText: 'Which of these is a noun?',
      options: ['Run', 'Beautiful', 'Apple', 'Quickly'],
      correctAnswer: 'Apple'
    },
    {
      id: 'q19',
      questionText: 'What is the plural of "Child"?',
      options: ['Childs', 'Children', 'Childrens', 'Childes'],
      correctAnswer: 'Children'
    },
    {
      id: 'q20',
      questionText: 'Which word is an adjective?',
      options: ['Table', 'Blue', 'Sing', 'Happily'],
      correctAnswer: 'Blue'
    }
  ]
};
