import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface QuizProps {
  quiz: QuizQuestion[];
  onComplete: (score: number) => void;
  moduleTitle: string;
}

export default function Quiz({ quiz, onComplete, moduleTitle }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: number; correct: boolean }[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentQuestion = quiz[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

  const handleAnswerSelect = (optionIndex: number) => {
    if (!showExplanation) {
      setSelectedAnswer(optionIndex);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correct;
    setAnswers([...answers, { questionId: currentQuestion.id, correct: isCorrect }]);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const score = (answers.filter(a => a.correct).length / quiz.length) * 100;
      setQuizComplete(true);
      onComplete(score);
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnswers([]);
    setQuizComplete(false);
  };

  if (quizComplete) {
    const correctCount = answers.filter(a => a.correct).length;
    const score = (correctCount / quiz.length) * 100;
    const passed = score >= 70;

    return (
      <Card>
        <CardHeader>
          <div className="text-center">
            <Trophy className={`w-16 h-16 mx-auto mb-4 ${
              passed ? 'text-yellow-500' : 'text-gray-400'
            }`} />
            <CardTitle className="text-3xl mb-2">
              {passed ? 'Congratulations!' : 'Keep Learning!'}
            </CardTitle>
            <p className="text-gray-600">
              {passed 
                ? 'You have successfully completed this module quiz.'
                : 'You can retake the quiz to improve your score.'}
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Score Display */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">Your Score</p>
              <p className="text-5xl font-bold text-gray-900 mb-2">
                {Math.round(score)}%
              </p>
              <p className="text-sm text-gray-600">
                {correctCount} out of {quiz.length} questions correct
              </p>
            </div>

            {/* Results Breakdown */}
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">Question Results</h3>
              {quiz.map((question, index) => {
                const answer = answers[index];
                return (
                  <div 
                    key={question.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    {answer.correct ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-700">
                      Question {index + 1}: {question.question}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={handleRetakeQuiz}
                className="flex-1 gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </Button>
              <Button 
                onClick={() => window.location.href = '/course'}
                className="flex-1"
              >
                Return to Course
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="space-y-4">
          <div>
            <Badge className="mb-2">Module Quiz</Badge>
            <CardTitle className="text-2xl">{moduleTitle}</CardTitle>
          </div>
          
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Question {currentQuestionIndex + 1} of {quiz.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Question */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              {currentQuestion.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option: string, index: number) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correct;
                const showCorrect = showExplanation && isCorrect;
                const showIncorrect = showExplanation && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showExplanation}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      showCorrect
                        ? 'border-green-500 bg-green-50'
                        : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
                    } ${showExplanation ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900">{option}</span>
                      {showCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      )}
                      {showIncorrect && (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className={`p-4 rounded-lg ${
              selectedAnswer === currentQuestion.correct
                ? 'bg-green-50 border-2 border-green-200'
                : 'bg-blue-50 border-2 border-blue-200'
            }`}>
              <h4 className="font-semibold text-gray-900 mb-2">
                {selectedAnswer === currentQuestion.correct ? 'Correct!' : 'Explanation'}
              </h4>
              <p className="text-gray-700">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Action Button */}
          <div className="flex justify-end">
            {showExplanation ? (
              <Button onClick={handleNextQuestion}>
                {currentQuestionIndex < quiz.length - 1 ? 'Next Question' : 'Complete Quiz'}
              </Button>
            ) : (
              <Button 
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
