import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ScaleSelector } from "@/components/ScaleSelector";
import { ProgressBar } from "@/components/ProgressBar";
import { ReflectionResult } from "@/components/ReflectionResult";
import { 
  questions, 
  analyzeReflection, 
  ReflectionAnswers, 
  AnalysisResult 
} from "@/lib/reflectionAnalysis";

type AppState = 'home' | 'questions' | 'result';

const Index = () => {
  const [appState, setAppState] = useState<AppState>('home');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<ReflectionAnswers>>({});
  const [currentAnswer, setCurrentAnswer] = useState<number | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleStart = useCallback(() => {
    setAppState('questions');
    setCurrentQuestion(0);
    setAnswers({});
    setCurrentAnswer(null);
  }, []);

  const handleAnswer = useCallback((value: number) => {
    setCurrentAnswer(value);
  }, []);

  const handleNext = useCallback(() => {
    if (currentAnswer === null) return;

    const question = questions[currentQuestion];
    const newAnswers = { ...answers, [question.key]: currentAnswer };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setCurrentAnswer(null);
    } else {
      // All questions answered, calculate result
      const analysisResult = analyzeReflection(newAnswers as ReflectionAnswers);
      setResult(analysisResult);
      setAppState('result');
    }
  }, [currentAnswer, currentQuestion, answers]);

  const handleRestart = useCallback(() => {
    setAppState('home');
    setCurrentQuestion(0);
    setAnswers({});
    setCurrentAnswer(null);
    setResult(null);
  }, []);

  // Home Page
  if (appState === 'home') {
    return (
      <div className="reflection-container">
        <div className="reflection-card text-center">
          <div className="fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground lowercase-text mb-6 leading-tight">
              things i learned the hard way
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground lowercase-text max-w-lg mx-auto mb-4 leading-relaxed">
              sebuah ruang kecil untuk memahami rasa kecewa tanpa menghakimi diri sendiri.
            </p>
            
            <p className="text-sm text-reflection-text-soft lowercase-text mb-12">
              tidak ada jawaban benar atau salah di sini.
            </p>
            
            <Button 
              onClick={handleStart}
              size="lg"
              className="lowercase-text px-8 py-6 text-base"
            >
              mulai refleksi
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Questions Page
  if (appState === 'questions') {
    const question = questions[currentQuestion];
    
    return (
      <div className="reflection-container">
        <div className="reflection-card">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-sm sm:text-base text-muted-foreground lowercase-text mb-6">
              things i learned the hard way
            </h1>
            <ProgressBar current={currentQuestion + 1} total={questions.length} />
          </div>

          {/* Question */}
          <div 
            key={question.id} 
            className="text-center py-12 slide-up"
          >
            <p className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground lowercase-text leading-relaxed max-w-xl mx-auto mb-12">
              {question.text}
            </p>

            <ScaleSelector 
              value={currentAnswer} 
              onChange={handleAnswer} 
            />
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-8">
            <Button
              onClick={handleNext}
              disabled={currentAnswer === null}
              className="lowercase-text px-8"
            >
              {currentQuestion < questions.length - 1 ? 'lanjut' : 'lihat hasil'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Result Page
  if (appState === 'result' && result) {
    return <ReflectionResult result={result} onRestart={handleRestart} />;
  }

  return null;
};

export default Index;
