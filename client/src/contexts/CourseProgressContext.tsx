import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface CourseProgressContextType {
  completedModules: Set<number>;
  completedLessons: Set<number>;
  quizScores: Map<number, number>;
  completeLesson: (lessonId: number) => void;
  completeModule: (moduleId: number) => void;
  saveQuizScore: (moduleId: number, score: number) => void;
  resetProgress: () => void;
}

const CourseProgressContext = createContext<CourseProgressContextType | undefined>(undefined);

const STORAGE_KEY = "course_progress";

interface StoredProgress {
  completedModules: number[];
  completedLessons: number[];
  quizScores: [number, number][];
}

export function CourseProgressProvider({ children }: { children: ReactNode }) {
  const [completedModules, setCompletedModules] = useState<Set<number>>(new Set());
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
  const [quizScores, setQuizScores] = useState<Map<number, number>>(new Map());

  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data: StoredProgress = JSON.parse(stored);
        setCompletedModules(new Set(data.completedModules));
        setCompletedLessons(new Set(data.completedLessons));
        setQuizScores(new Map(data.quizScores));
      }
    } catch (error) {
      console.error("Failed to load progress:", error);
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    try {
      const data: StoredProgress = {
        completedModules: Array.from(completedModules),
        completedLessons: Array.from(completedLessons),
        quizScores: Array.from(quizScores.entries()),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  }, [completedModules, completedLessons, quizScores]);

  const completeLesson = (lessonId: number) => {
    setCompletedLessons(prev => new Set(prev).add(lessonId));
  };

  const completeModule = (moduleId: number) => {
    setCompletedModules(prev => new Set(prev).add(moduleId));
  };

  const saveQuizScore = (moduleId: number, score: number) => {
    setQuizScores(prev => new Map(prev).set(moduleId, score));
  };

  const resetProgress = () => {
    setCompletedModules(new Set());
    setCompletedLessons(new Set());
    setQuizScores(new Map());
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <CourseProgressContext.Provider
      value={{
        completedModules,
        completedLessons,
        quizScores,
        completeLesson,
        completeModule,
        saveQuizScore,
        resetProgress,
      }}
    >
      {children}
    </CourseProgressContext.Provider>
  );
}

export function useCourseProgress() {
  const context = useContext(CourseProgressContext);
  if (!context) {
    throw new Error("useCourseProgress must be used within CourseProgressProvider");
  }
  return context;
}
