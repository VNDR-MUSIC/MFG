
'use client';

import { useState } from 'react';
import { useParams, notFound, useRouter } from 'next/navigation';
import { courses } from '@/lib/courses';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Award } from 'lucide-react';
import Link from 'next/link';
import Confetti from '@/components/ui/confetti';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { courseId, quizId } = params;

  const course = courses.find(c => c.id === courseId);
  const quiz = course?.modules
    ?.flatMap(m => m.lessons)
    .find(l => l.quiz?.id === quizId)?.quiz;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!course || !quiz) {
    notFound();
  }

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const score = quiz.questions.reduce((acc, question) => {
    return selectedAnswers[question.id] === question.correctAnswer ? acc + 1 : acc;
  }, 0);

  const percentage = (score / quiz.questions.length) * 100;
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Confetti run={isSubmitted && percentage >= 80} numberOfPieces={percentage >= 100 ? 1000 : 500} />
        <Card className="max-w-2xl mx-auto animated-gradient-border">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg">
                <CardHeader className="text-center">
                    <Award className="mx-auto w-16 h-16 text-accent mb-4" />
                    <CardTitle className="text-3xl font-headline">Quiz Completed!</CardTitle>
                    <CardDescription>You scored</CardDescription>
                    <p className="text-5xl font-bold text-primary">{percentage.toFixed(0)}%</p>
                    <p className="text-muted-foreground">{score} out of {quiz.questions.length} correct</p>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                    {quiz.questions.map(q => (
                        <div key={q.id} className="p-4 border rounded-md bg-background/50">
                        <p className="font-semibold">{q.questionText}</p>
                        <div className="mt-2 text-sm">
                            {q.options.map(option => {
                            const isSelected = selectedAnswers[q.id] === option;
                            const isCorrect = q.correctAnswer === option;
                            const isIncorrectSelection = isSelected && !isCorrect;

                            return (
                                <div key={option} className={`flex items-center gap-2 p-2 rounded ${isCorrect ? 'bg-green-500/20' : ''} ${isIncorrectSelection ? 'bg-destructive/20' : ''}`}>
                                {isCorrect ? <CheckCircle className="w-4 h-4 text-green-500"/> : (isSelected ? <XCircle className="w-4 h-4 text-destructive"/> : <div className="w-4 h-4" />)}
                                <span className={`${isCorrect ? 'font-bold' : ''}`}>{option}</span>
                                </div>
                            )
                            })}
                        </div>
                        </div>
                    ))}
                    </div>
                    <div className="flex justify-between mt-8">
                        <Button variant="outline" onClick={() => router.back()}>Back to Course</Button>
                        <Button onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
                    </div>
                </CardContent>
            </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm border-border/60">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{quiz.title}</CardTitle>
          <CardDescription>Course: {course.title}</CardDescription>
          <div className="pt-4">
            <Progress value={progress} />
            <p className="text-sm text-muted-foreground mt-2 text-center">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
          </div>
        </CardHeader>
        <CardContent>
          <div>
            <p className="text-lg font-semibold mb-6">{currentQuestion.questionText}</p>
            <RadioGroup
              value={selectedAnswers[currentQuestion.id]}
              onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
              className="space-y-4"
            >
              {currentQuestion.options.map((option) => (
                <div key={option} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="text-base flex-1 cursor-pointer">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div className="flex justify-end mt-8">
            {currentQuestionIndex < quiz.questions.length - 1 ? (
              <Button onClick={handleNextQuestion} disabled={!selectedAnswers[currentQuestion.id]}>
                Next Question
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={Object.keys(selectedAnswers).length !== quiz.questions.length}>
                Submit Quiz
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
