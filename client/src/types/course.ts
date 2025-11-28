export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  image: string;
  lessons: Lesson[];
  quiz: Quiz;
}
