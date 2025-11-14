// Assessment Types

export interface Level1Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Level2Question {
  id: string;
  text: string;
  options: string[];
  correctAnswers: string[]; // Max 2 correct answers
}

export interface Level3Question {
  id: string;
  question: string;
  correctSequence: string[];
}

export interface Level4Question {
  id: string;
  text: string;
  options: string[];
  correctAnswers: string[]; // Up to 4 correct answers
}

export interface CompletedLevels {
  Level1?: boolean;
  Level2?: boolean;
  Level3?: boolean;
  Level4?: boolean;
}

export interface AssessmentResult {
  level: string;
  grade: string;
  attempts: number;
  timeTaken: number;
  completedAt: string;
}

export interface TopicAssessment {
  topicId: string;
  level1Questions: Level1Question[];
  level2Questions: Level2Question[];
  level3Questions: Level3Question[];
  level4Questions: Level4Question[];
  completedLevels: CompletedLevels;
  results: AssessmentResult[];
}
