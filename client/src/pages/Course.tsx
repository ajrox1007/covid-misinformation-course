import { useCourseProgress } from "@/contexts/CourseProgressContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { courseModules } from "@/data/courseData";
import { Link } from "wouter";
import type { Module, Lesson } from "@/data/courseData";

export default function Course() {
  const { completedModules, completedLessons } = useCourseProgress();

  const totalModules = courseModules.length;
  const completedCount = completedModules.size;
  const progressPercentage = (completedCount / totalModules) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors">
                Digital Exclusion & COVID-19 Misinformation
              </h1>
            </Link>
            <Link href="/podcast">
              <Button variant="outline" className="gap-2">
                <PlayCircle className="w-4 h-4" />
                Listen to Podcast
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container py-12">
        {/* Progress Overview */}
        <Card className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Your Learning Progress</CardTitle>
            <CardDescription className="text-blue-100">
              Complete all modules to master the course material
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Modules Completed</span>
                <span className="font-semibold">{completedCount} / {totalModules}</span>
              </div>
              <Progress value={progressPercentage} className="h-3 bg-blue-300" />
            </div>
          </CardContent>
        </Card>

        {/* Course Modules */}
        <div className="space-y-6">
          {courseModules.map((module: Module, index: number) => {
            const isCompleted = completedModules.has(module.id);
            const isLocked = index > 0 && !completedModules.has(courseModules[index - 1].id);
            const moduleProgress = module.lessons.filter((lesson: Lesson) => 
              completedLessons.has(lesson.id)
            ).length;
            const moduleProgressPercent = (moduleProgress / module.lessons.length) * 100;

            return (
              <Card 
                key={module.id} 
                className={`overflow-hidden transition-all hover:shadow-lg ${
                  isLocked ? 'opacity-60' : ''
                }`}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Module Image */}
                  <div className="md:w-1/3 relative">
                    <img 
                      src={module.image} 
                      alt={module.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                    {isLocked && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Lock className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Module Content */}
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant={isCompleted ? "default" : "secondary"}>
                            Module {index + 1}
                          </Badge>
                          {isCompleted && (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                          {module.title}
                        </h2>
                        <p className="text-gray-600 mb-4">{module.description}</p>
                      </div>
                    </div>

                    {/* Module Progress */}
                    {!isLocked && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Progress</span>
                          <span>{moduleProgress} / {module.lessons.length} lessons</span>
                        </div>
                        <Progress value={moduleProgressPercent} className="h-2" />
                      </div>
                    )}

                    {/* Lessons List */}
                    <div className="space-y-2 mb-4">
                      {module.lessons.map((lesson: Lesson) => {
                        const lessonCompleted = completedLessons.has(lesson.id);
                        return (
                          <div 
                            key={lesson.id}
                            className="flex items-center gap-2 text-sm"
                          >
                            {lessonCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                            ) : (
                              <BookOpen className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            )}
                            <span className={lessonCompleted ? "text-gray-900" : "text-gray-600"}>
                              {lesson.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action Button */}
                    <Link href={`/module/${module.id}`}>
                      <Button 
                        disabled={isLocked}
                        className="w-full md:w-auto"
                      >
                        {isLocked ? (
                          <>
                            <Lock className="w-4 h-4 mr-2" />
                            Complete Previous Module
                          </>
                        ) : isCompleted ? (
                          <>Review Module</>
                        ) : moduleProgress > 0 ? (
                          <>Continue Learning</>
                        ) : (
                          <>Start Module</>
                        )}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
