import { useState, useEffect } from "react";
import { useCourseProgress } from "@/contexts/CourseProgressContext";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, BookOpen, CheckCircle2, PlayCircle } from "lucide-react";
import { courseModules } from "@/data/courseData";
import { Streamdown } from "streamdown";
import Quiz from "@/components/Quiz";

export default function ModuleDetail() {
  const [, params] = useRoute("/module/:id");
  const moduleId = params?.id ? parseInt(params.id) : null;
  const module = courseModules.find(m => m.id === moduleId);

  const { completedLessons, completeLesson, completeModule, saveQuizScore, quizScores } = useCourseProgress();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const quizCompleted = moduleId ? quizScores.has(moduleId) : false;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentLessonIndex, showQuiz]);

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Module not found</h1>
          <Link href="/course">
            <Button>Return to Course</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentLesson = module.lessons[currentLessonIndex];
  const progress = (completedLessons.size / module.lessons.length) * 100;

  const handleLessonComplete = () => {
    completeLesson(currentLesson.id);
    if (currentLessonIndex < module.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleQuizComplete = (score: number) => {
    if (moduleId) {
      saveQuizScore(moduleId, score);
      if (score >= 70) {
        completeModule(moduleId);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link href="/course">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Course
              </Button>
            </Link>
            <Link href="/podcast">
              <Button variant="outline" className="gap-2">
                <PlayCircle className="w-4 h-4" />
                Podcast
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Module Header */}
        <div className="mb-8">
          <Badge className="mb-2">Module {module.id}</Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{module.title}</h1>
          <p className="text-lg text-gray-600 mb-6">{module.description}</p>
          
          {/* Progress Bar */}
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Module Progress</span>
                  <span>{completedLessons.size} / {module.lessons.length} lessons completed</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Lesson Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Lessons</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {module.lessons.map((lesson, index) => {
                  const isCompleted = completedLessons.has(lesson.id);
                  const isCurrent = index === currentLessonIndex && !showQuiz;
                  
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        setCurrentLessonIndex(index);
                        setShowQuiz(false);
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        isCurrent 
                          ? 'bg-blue-100 border-2 border-blue-500' 
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <BookOpen className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            isCurrent ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-500">{lesson.duration}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
                
                {/* Quiz Button */}
                <button
                  onClick={() => setShowQuiz(true)}
                  disabled={completedLessons.size < module.lessons.length}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    showQuiz
                      ? 'bg-purple-100 border-2 border-purple-500'
                      : completedLessons.size < module.lessons.length
                      ? 'bg-gray-50 opacity-50 cursor-not-allowed'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {quizCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${
                        showQuiz ? 'text-purple-900' : 'text-gray-900'
                      }`}>
                        Module Quiz
                      </p>
                      <p className="text-xs text-gray-500">
                        {completedLessons.size < module.lessons.length
                          ? 'Complete all lessons first'
                          : 'Test your knowledge'}
                      </p>
                    </div>
                  </div>
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {showQuiz ? (
              <Quiz 
                quiz={module.quiz} 
                onComplete={handleQuizComplete}
                moduleTitle={module.title}
              />
            ) : (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge variant="outline" className="mb-2">
                        Lesson {currentLessonIndex + 1} of {module.lessons.length}
                      </Badge>
                      <CardTitle className="text-2xl">{currentLesson.title}</CardTitle>
                    </div>
                    {completedLessons.has(currentLesson.id) && (
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-lg max-w-none mb-8">
                    <Streamdown>{currentLesson.content}</Streamdown>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between items-center pt-6 border-t">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentLessonIndex(Math.max(0, currentLessonIndex - 1))}
                      disabled={currentLessonIndex === 0}
                    >
                      Previous Lesson
                    </Button>
                    
                    {currentLessonIndex < module.lessons.length - 1 ? (
                      <Button onClick={handleLessonComplete}>
                        {completedLessons.has(currentLesson.id) ? 'Next Lesson' : 'Complete & Continue'}
                      </Button>
                    ) : (
                      <Button 
                        onClick={handleLessonComplete}
                        disabled={completedLessons.size < module.lessons.length - 1}
                      >
                        Complete Lesson & Take Quiz
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
