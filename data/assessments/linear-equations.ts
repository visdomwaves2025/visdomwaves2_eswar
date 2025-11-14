import { Level1Question, Level2Question, Level3Question, Level4Question } from "@/components/academics/assessments/types";

// LEVEL 1 — Foundational Concepts (Single Correct Answer)
export const linearEquationsLevel1: Level1Question[] = [
  {
    id: "1",
    question: "Solve for x: 3x + 5 = 11",
    options: ["x = 1", "x = 2", "x = 3", "x = 6"],
    correctAnswer: "x = 2"
  },
  {
    id: "2",
    question: "What is the variable in 5y – 7 = 8?",
    options: ["5", "7", "y", "8"],
    correctAnswer: "y"
  },
  {
    id: "3",
    question: "Which of the following is a linear equation?",
    options: ["x² + 2x = 8", "3x + 4 = 0", "x³ – x = 1", "2/x = 5"],
    correctAnswer: "3x + 4 = 0"
  },
  {
    id: "4",
    question: "Solve: 2x – 9 = 3",
    options: ["x = 4", "x = 6", "x = 3", "x = –3"],
    correctAnswer: "x = 6"
  },
  {
    id: "5",
    question: "Find x if x/3 = 7",
    options: ["x = 9", "x = 18", "x = 21", "x = 10"],
    correctAnswer: "x = 21"
  },
  {
    id: "6",
    question: "Simplify and solve: 4x + 8 = 24",
    options: ["x = 2", "x = 3", "x = 4", "x = 5"],
    correctAnswer: "x = 4"
  },
  {
    id: "7",
    question: "Solve for y: 7y = 49",
    options: ["y = 5", "y = 6", "y = 7", "y = 8"],
    correctAnswer: "y = 7"
  },
  {
    id: "8",
    question: "The equation of a line parallel to x + 2y = 4 will have slope?",
    options: ["–1/2", "–2", "1/2", "2"],
    correctAnswer: "–1/2"
  },
  {
    id: "9",
    question: "What is the degree of the equation 5x + 2 = 0?",
    options: ["0", "1", "2", "3"],
    correctAnswer: "1"
  },
  {
    id: "10",
    question: "Solve: 8x – 6 = 10",
    options: ["x = 2", "x = 1.5", "x = 3", "x = 4"],
    correctAnswer: "x = 2"
  }
];

// LEVEL 2 — Multi-Select (Choose up to 2 Correct Answers)
export const linearEquationsLevel2: Level2Question[] = [
  {
    id: "1",
    text: "Which of the following are linear equations in x and y?",
    options: ["x + y = 7", "xy = 9", "2x – 3y = 6", "x² + y = 5"],
    correctAnswers: ["x + y = 7", "2x – 3y = 6"]
  },
  {
    id: "2",
    text: "Select all equations that are linear in one variable.",
    options: ["3x – 4 = 0", "5/x = 2", "x + 7 = 3", "x² = 9"],
    correctAnswers: ["3x – 4 = 0", "x + 7 = 3"]
  },
  {
    id: "3",
    text: "Which statements are true for a linear equation?",
    options: [
      "Graph is a straight line",
      "Highest power of variable = 1",
      "Graph is a parabola",
      "It has two degrees"
    ],
    correctAnswers: ["Graph is a straight line", "Highest power of variable = 1"]
  },
  {
    id: "4",
    text: "Which of the following pairs represent parallel lines?",
    options: [
      "2x + 3y = 6",
      "4x + 6y = 12",
      "x – 2y = 5",
      "2x – 4y = 10"
    ],
    correctAnswers: ["2x + 3y = 6", "4x + 6y = 12"]
  },
  {
    id: "5",
    text: "Select the correct pairs of consistent equations.",
    options: [
      "x + y = 10 and 2x + 2y = 20",
      "x – y = 2 and x + y = 8",
      "2x + y = 7 and 4x + 2y = 15",
      "x + 2y = 5 and 2x + 4y = 10"
    ],
    correctAnswers: ["x – y = 2 and x + y = 8", "x + 2y = 5 and 2x + 4y = 10"]
  },
  {
    id: "6",
    text: "Choose all examples of linear equations.",
    options: ["3a + 2 = 0", "a² + b = 5", "2/p + 4 = 0", "x + y – z = 9"],
    correctAnswers: ["3a + 2 = 0", "x + y – z = 9"]
  },
  {
    id: "7",
    text: "Which of the following have slope = 2?",
    options: ["y = 2x + 5", "y = –2x + 4", "y = 1/2x", "y = 2x – 1"],
    correctAnswers: ["y = 2x + 5", "y = 2x – 1"]
  },
  {
    id: "8",
    text: "Select all forms of a linear equation in two variables.",
    options: ["Ax + By + C = 0", "y = mx + c", "x² + y = 0", "2/x + y = 4"],
    correctAnswers: ["Ax + By + C = 0", "y = mx + c"]
  }
];

// LEVEL 3 — Sequencing / Drag-and-Drop (Order the Steps)
export const linearEquationsLevel3: Level3Question[] = [
  {
    id: "1",
    question: "Arrange the steps to solve 2x + 3 = 11",
    correctSequence: [
      "Subtract 3 from both sides",
      "Simplify the right-hand side",
      "Divide both sides by 2"
    ]
  },
  {
    id: "2",
    question: "Arrange the correct order to solve 4x – 7 = 9",
    correctSequence: [
      "Add 7 to both sides",
      "Simplify",
      "Divide both sides by 4"
    ]
  },
  {
    id: "3",
    question: "Steps to isolate x in x/5 + 2 = 6",
    correctSequence: [
      "Subtract 2 from both sides",
      "Multiply both sides by 5",
      "Simplify"
    ]
  },
  {
    id: "4",
    question: "Arrange steps to solve 3x – 4 = 11",
    correctSequence: [
      "Add 4 to both sides",
      "Simplify",
      "Divide both sides by 3"
    ]
  },
  {
    id: "5",
    question: "Arrange the correct steps to solve 7x + 2 = 23",
    correctSequence: [
      "Subtract 2 from both sides",
      "Simplify",
      "Divide both sides by 7"
    ]
  },
  {
    id: "6",
    question: "Steps to solve 5x – 3 = 2x + 9",
    correctSequence: [
      "Subtract 2x from both sides",
      "Add 3 to both sides",
      "Simplify the equation"
    ]
  },
  {
    id: "7",
    question: "Arrange to solve (x/2) + 3 = 7",
    correctSequence: [
      "Subtract 3 from both sides",
      "Multiply both sides by 2",
      "Simplify"
    ]
  },
  {
    id: "8",
    question: "Steps to isolate y in 4y – 8 = 0",
    correctSequence: [
      "Add 8 to both sides",
      "Simplify",
      "Divide both sides by 4"
    ]
  }
];

// LEVEL 4 — Advanced Multi-Select (Up to 4 answers + "None of the Options are Correct")
export const linearEquationsLevel4: Level4Question[] = [
  {
    id: "1",
    text: "A number when doubled and increased by 3 gives 11. Which equation represents it?",
    options: [
      "2x + 3 = 11",
      "x + 3 = 11",
      "2x – 3 = 11",
      "x/2 + 3 = 11",
      "None of the Options are Correct"
    ],
    correctAnswers: ["2x + 3 = 11"]
  },
  {
    id: "2",
    text: "If 3x – 2 = 4x + 5, find x.",
    options: [
      "x = –7",
      "x = 7",
      "x = –5",
      "x = 5",
      "None of the Options are Correct"
    ],
    correctAnswers: ["x = –7"]
  },
  {
    id: "3",
    text: "Select all equations representing coincident lines.",
    options: [
      "2x + 3y = 6",
      "4x + 6y = 12",
      "x + 2y = 5",
      "2x + 4y = 10",
      "None of the Options are Correct"
    ],
    correctAnswers: ["2x + 3y = 6", "4x + 6y = 12"]
  },
  {
    id: "4",
    text: "A train travels at x km/h. It covers 120 km in 2 hours less than it would at 60 km/h. Which equation models this?",
    options: [
      "120/x = 120/60 – 2",
      "120/x + 2 = 120/60",
      "x/120 = 60 – 2",
      "None of the Options are Correct"
    ],
    correctAnswers: ["120/x = 120/60 – 2"]
  },
  {
    id: "5",
    text: "Which of these are equations in slope-intercept form (y = mx + c)?",
    options: [
      "y = 2x + 1",
      "2y – 4x = 5",
      "x = 3y + 2",
      "y – 3 = 2(x – 1)",
      "None of the Options are Correct"
    ],
    correctAnswers: ["y = 2x + 1", "y – 3 = 2(x – 1)"]
  },
  {
    id: "6",
    text: "Select all correct solutions of 2x + 3 = 7.",
    options: ["x = 1", "x = 2", "x = 3", "x = –1", "None of the Options are Correct"],
    correctAnswers: ["x = 2"]
  },
  {
    id: "7",
    text: "A line passes through (0,2) with slope 3. Which equations represent it?",
    options: [
      "y = 3x + 2",
      "y = 2x + 3",
      "3x – y + 2 = 0",
      "y – 2 = 3x",
      "None of the Options are Correct"
    ],
    correctAnswers: ["y = 3x + 2", "y – 2 = 3x"]
  },
  {
    id: "8",
    text: "If 5x + 2 = 17, then which statements are true?",
    options: [
      "x = 3",
      "x = 5",
      "x = –3",
      "The equation is linear",
      "None of the Options are Correct"
    ],
    correctAnswers: ["x = 3", "The equation is linear"]
  },
  {
    id: "9",
    text: "Which equations represent lines with negative slope?",
    options: [
      "y = –2x + 4",
      "y = x – 1",
      "y = 3x + 2",
      "y = –x/2 + 5",
      "None of the Options are Correct"
    ],
    correctAnswers: ["y = –2x + 4", "y = –x/2 + 5"]
  },
  {
    id: "10",
    text: "A sum of two numbers is 10, and their difference is 4. Choose the pair of linear equations representing this.",
    options: [
      "x + y = 10",
      "x – y = 4",
      "2x + y = 10",
      "x + 2y = 4",
      "None of the Options are Correct"
    ],
    correctAnswers: ["x + y = 10", "x – y = 4"]
  }
];
