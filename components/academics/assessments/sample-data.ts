/**
 * Sample Assessment Data
 * 
 * This file demonstrates the structure of assessment questions for all 4 levels.
 * Copy this structure to create your own assessment data.
 */

import { 
  Level1Question, 
  Level2Question, 
  Level3Question, 
  Level4Question,
  TopicAssessment 
} from './types';

// ============================================================================
// LEVEL 1: Single Choice Questions (MCQ)
// ============================================================================

export const sampleLevel1Questions: Level1Question[] = [
  {
    id: "l1-q1",
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: "Paris"
  },
  {
    id: "l1-q2",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars"
  },
  {
    id: "l1-q3",
    question: "What is 15 + 27?",
    options: ["40", "41", "42", "43"],
    correctAnswer: "42"
  },
  {
    id: "l1-q4",
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: "William Shakespeare"
  },
  {
    id: "l1-q5",
    question: "What is the chemical symbol for water?",
    options: ["H2O", "CO2", "O2", "H2"],
    correctAnswer: "H2O"
  }
];

// ============================================================================
// LEVEL 2: Multiple Choice (Exactly 2 Correct Answers)
// ============================================================================

export const sampleLevel2Questions: Level2Question[] = [
  {
    id: "l2-q1",
    text: "Which of the following are prime numbers?",
    options: ["2", "3", "4", "5", "6"],
    correctAnswers: ["2", "3"]
  },
  {
    id: "l2-q2",
    text: "Which two continents are completely in the Southern Hemisphere?",
    options: ["Africa", "Antarctica", "Australia", "South America", "Asia"],
    correctAnswers: ["Antarctica", "Australia"]
  },
  {
    id: "l2-q3",
    text: "Which two programming languages are primarily used for web development?",
    options: ["Python", "JavaScript", "HTML", "C++", "Java"],
    correctAnswers: ["JavaScript", "HTML"]
  },
  {
    id: "l2-q4",
    text: "Which two elements are gases at room temperature?",
    options: ["Oxygen", "Nitrogen", "Iron", "Gold", "Carbon"],
    correctAnswers: ["Oxygen", "Nitrogen"]
  },
  {
    id: "l2-q5",
    text: "Which two countries border the United States?",
    options: ["Mexico", "Canada", "Cuba", "Brazil", "Russia"],
    correctAnswers: ["Mexico", "Canada"]
  }
];

// ============================================================================
// LEVEL 3: Sequence Ordering (Drag and Drop)
// ============================================================================

export const sampleLevel3Questions: Level3Question[] = [
  {
    id: "l3-q1",
    question: "Arrange the stages of the water cycle in the correct order:",
    correctSequence: [
      "Evaporation",
      "Condensation",
      "Precipitation",
      "Collection"
    ]
  },
  {
    id: "l3-q2",
    question: "Arrange the steps of photosynthesis in order:",
    correctSequence: [
      "Light absorption by chlorophyll",
      "Water splitting",
      "Carbon dioxide fixation",
      "Sugar production"
    ]
  },
  {
    id: "l3-q3",
    question: "Order these historical events from earliest to latest:",
    correctSequence: [
      "Declaration of Independence (1776)",
      "French Revolution (1789)",
      "World War I (1914-1918)",
      "Moon Landing (1969)"
    ]
  },
  {
    id: "l3-q4",
    question: "Arrange the software development lifecycle phases in order:",
    correctSequence: [
      "Requirements Analysis",
      "Design",
      "Implementation",
      "Testing",
      "Deployment",
      "Maintenance"
    ]
  }
];

// ============================================================================
// LEVEL 4: Multiple Choice (0-4 Correct Answers)
// ============================================================================

export const sampleLevel4Questions: Level4Question[] = [
  {
    id: "l4-q1",
    text: "Which of the following are renewable energy sources?",
    options: [
      "Solar Power",
      "Wind Energy",
      "Coal",
      "Natural Gas",
      "Hydroelectric Power",
      "None of the Options are correct"
    ],
    correctAnswers: ["Solar Power", "Wind Energy", "Hydroelectric Power"]
  },
  {
    id: "l4-q2",
    text: "Which programming paradigms does Python support?",
    options: [
      "Object-Oriented",
      "Functional",
      "Procedural",
      "Assembly-level only",
      "None of the Options are correct"
    ],
    correctAnswers: ["Object-Oriented", "Functional", "Procedural"]
  },
  {
    id: "l4-q3",
    text: "Which of these are primary colors in the RGB color model?",
    options: [
      "Red",
      "Green",
      "Blue",
      "Yellow",
      "Magenta",
      "None of the Options are correct"
    ],
    correctAnswers: ["Red", "Green", "Blue"]
  },
  {
    id: "l4-q4",
    text: "Which mathematical operations are associative?",
    options: [
      "Addition",
      "Subtraction",
      "Multiplication",
      "Division",
      "None of the Options are correct"
    ],
    correctAnswers: ["Addition", "Multiplication"]
  },
  {
    id: "l4-q5",
    text: "Which of these statements about triangles are always true?",
    options: [
      "Sum of interior angles is 180°",
      "All triangles have equal sides",
      "A triangle can have two right angles",
      "None of the Options are correct"
    ],
    correctAnswers: ["Sum of interior angles is 180°"]
  }
];

// ============================================================================
// Complete Topic Assessment Structure
// ============================================================================

export const sampleTopicAssessment: TopicAssessment = {
  topicId: "algebra-basics",
  level1Questions: sampleLevel1Questions,
  level2Questions: sampleLevel2Questions,
  level3Questions: sampleLevel3Questions,
  level4Questions: sampleLevel4Questions,
  completedLevels: {
    Level1: false,
    Level2: false,
    Level3: false,
    Level4: false
  },
  results: []
};

// ============================================================================
// Subject-Specific Examples
// ============================================================================

// Mathematics Assessment Example
export const mathAssessmentExample: TopicAssessment = {
  topicId: "quadratic-equations",
  level1Questions: [
    {
      id: "math-l1-1",
      question: "What is the standard form of a quadratic equation?",
      options: [
        "ax + b = 0",
        "ax² + bx + c = 0",
        "ax³ + bx² + cx + d = 0",
        "y = mx + b"
      ],
      correctAnswer: "ax² + bx + c = 0"
    }
  ],
  level2Questions: [
    {
      id: "math-l2-1",
      text: "Which two methods can be used to solve quadratic equations?",
      options: [
        "Factoring",
        "Quadratic Formula",
        "Long Division",
        "Cross Multiplication",
        "Integration"
      ],
      correctAnswers: ["Factoring", "Quadratic Formula"]
    }
  ],
  level3Questions: [
    {
      id: "math-l3-1",
      question: "Arrange the steps to solve a quadratic equation using the quadratic formula:",
      correctSequence: [
        "Identify coefficients a, b, and c",
        "Calculate the discriminant (b² - 4ac)",
        "Substitute into the formula x = (-b ± √(b² - 4ac)) / 2a",
        "Simplify to find the two solutions"
      ]
    }
  ],
  level4Questions: [
    {
      id: "math-l4-1",
      text: "For the equation x² - 5x + 6 = 0, which statements are true?",
      options: [
        "The roots are 2 and 3",
        "The discriminant is positive",
        "The equation has no real solutions",
        "The vertex is at x = 2.5",
        "None of the Options are correct"
      ],
      correctAnswers: ["The roots are 2 and 3", "The discriminant is positive", "The vertex is at x = 2.5"]
    }
  ],
  completedLevels: {},
  results: []
};

// Science Assessment Example
export const scienceAssessmentExample: TopicAssessment = {
  topicId: "cell-biology",
  level1Questions: [
    {
      id: "sci-l1-1",
      question: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Apparatus"],
      correctAnswer: "Mitochondria"
    }
  ],
  level2Questions: [
    {
      id: "sci-l2-1",
      text: "Which two organelles are involved in protein synthesis?",
      options: ["Ribosome", "Endoplasmic Reticulum", "Mitochondria", "Chloroplast", "Vacuole"],
      correctAnswers: ["Ribosome", "Endoplasmic Reticulum"]
    }
  ],
  level3Questions: [
    {
      id: "sci-l3-1",
      question: "Arrange the stages of mitosis in order:",
      correctSequence: [
        "Prophase",
        "Metaphase",
        "Anaphase",
        "Telophase"
      ]
    }
  ],
  level4Questions: [
    {
      id: "sci-l4-1",
      text: "Which organelles are found ONLY in plant cells?",
      options: [
        "Cell Wall",
        "Chloroplasts",
        "Large Central Vacuole",
        "Mitochondria",
        "Nucleus",
        "None of the Options are correct"
      ],
      correctAnswers: ["Cell Wall", "Chloroplasts", "Large Central Vacuole"]
    }
  ],
  completedLevels: {},
  results: []
};

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get assessment data for a specific topic
 * @param topicId - The unique identifier for the topic
 * @returns TopicAssessment object or null if not found
 */
export function getAssessmentByTopicId(topicId: string): TopicAssessment | null {
  // In a real application, this would fetch from a database or API
  const assessments: Record<string, TopicAssessment> = {
    "algebra-basics": sampleTopicAssessment,
    "quadratic-equations": mathAssessmentExample,
    "cell-biology": scienceAssessmentExample
  };
  
  return assessments[topicId] || null;
}

/**
 * Validate question format
 * @param questions - Array of questions to validate
 * @param level - Level number (1-4)
 * @returns Boolean indicating if questions are valid
 */
export function validateQuestions(questions: any[], level: number): boolean {
  if (!Array.isArray(questions) || questions.length === 0) {
    return false;
  }

  switch (level) {
    case 1:
      return questions.every(q => 
        q.id && q.question && Array.isArray(q.options) && q.correctAnswer
      );
    case 2:
      return questions.every(q => 
        q.id && q.text && Array.isArray(q.options) && 
        Array.isArray(q.correctAnswers) && q.correctAnswers.length === 2
      );
    case 3:
      return questions.every(q => 
        q.id && q.question && Array.isArray(q.correctSequence)
      );
    case 4:
      return questions.every(q => 
        q.id && q.text && Array.isArray(q.options) && 
        Array.isArray(q.correctAnswers)
      );
    default:
      return false;
  }
}
