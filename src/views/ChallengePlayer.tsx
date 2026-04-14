import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check, X, ArrowRight, Trophy, Star } from 'lucide-react';
import { User, Challenge, Question } from '../types';
import { api } from '../services/api';
import { cn } from '../lib/utils';

interface ChallengePlayerProps {
  user: User;
  updateUser: (updates: Partial<User>) => void;
}

export default function ChallengePlayer({ user, updateUser }: ChallengePlayerProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (id) {
      api.getChallengeById(id)
        .then(setChallenge)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div className="min-h-screen bg-sepia flex items-center justify-center text-ink/60 font-serif italic">Cargando reto...</div>;
  if (!challenge) return <div className="min-h-screen bg-sepia flex items-center justify-center text-ink/60 font-serif italic">Reto no encontrado</div>;

  const currentQuestion = challenge.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / challenge.questions.length) * 100;

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedOption || isAnswered) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 10);
      setCorrectAnswers(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < challenge.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      finishChallenge();
    }
  };

  const finishChallenge = () => {
    const accuracy = Math.round((correctAnswers / challenge.questions.length) * 100);
    const xpGained = Math.round((correctAnswers / challenge.questions.length) * challenge.xpReward);
    
    setScore(xpGained); // Update score state for the results screen
    
    const completedChallenge = {
      challengeId: challenge.id,
      score: xpGained,
      accuracy: accuracy,
      completedAt: new Date().toISOString()
    };

    updateUser({
      xp: user.xp + xpGained,
      completedChallenges: [...user.completedChallenges, completedChallenge]
    });

    // Save to backend
    api.saveProgress(user.id, { challengeId: challenge.id, xpGained, accuracy })
      .catch(console.error);
    
    setIsFinished(true);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-sepia flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-paper rounded-3xl shadow-2xl p-12 max-w-lg w-full text-center border border-border-natural"
        >
          <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <Trophy className="text-white w-12 h-12" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-ink mb-2">¡Reto Completado!</h2>
          <p className="text-ink/60 mb-8 font-medium">Has demostrado un gran conocimiento sobre nuestra historia.</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-sepia/30 p-4 rounded-2xl border border-border-natural">
              <span className="text-ink/40 text-[10px] font-bold uppercase tracking-widest">XP Ganado</span>
              <p className="text-2xl font-bold text-clay">+{score}</p>
            </div>
            <div className="bg-sepia/30 p-4 rounded-2xl border border-border-natural">
              <span className="text-ink/40 text-[10px] font-bold uppercase tracking-widest">Precisión</span>
              <p className="text-2xl font-bold text-moss">{Math.round((correctAnswers / challenge.questions.length) * 100)}%</p>
            </div>
          </div>

          <button 
            onClick={() => navigate('/retos')}
            className="w-full bg-clay hover:bg-clay/90 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-clay/10"
          >
            Volver a Retos
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sepia flex flex-col">
      {/* Header */}
      <div className="bg-paper p-4 flex items-center justify-between shadow-sm border-b border-border-natural">
        <button 
          onClick={() => navigate('/retos')}
          className="flex items-center gap-2 text-clay font-bold hover:text-clay/80 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Volver</span>
        </button>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-center gap-1 text-moss font-bold">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-xs uppercase tracking-wider">Nivel {user.level}</span>
            </div>
            <span className="text-ink/40 text-[10px] font-bold uppercase tracking-widest">{user.xp} XP</span>
          </div>
          <div className="w-10 h-10 bg-moss/10 rounded-lg flex items-center justify-center border border-moss/20">
            <Check className="text-moss w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-4xl mx-auto w-full p-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-ink/40 font-bold text-xs uppercase tracking-widest">Pregunta {currentQuestionIndex + 1} de {challenge.questions.length}</span>
            <span className="bg-gold text-white px-3 py-1 rounded-full text-[10px] font-bold">10 XP</span>
          </div>
          <div className="w-full bg-paper h-3 rounded-full overflow-hidden border border-border-natural">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="bg-moss h-full"
            />
          </div>
        </div>

        <motion.div 
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-paper rounded-3xl shadow-xl p-10 mb-8 border border-border-natural"
        >
          <h3 className="text-2xl font-serif font-bold text-ink mb-10 leading-relaxed">{currentQuestion.question}</h3>
          
          <div className="space-y-4">
            {currentQuestion.options.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedOption === option;
              const isCorrect = isAnswered && option === currentQuestion.correctAnswer;
              const isWrong = isAnswered && isSelected && option !== currentQuestion.correctAnswer;

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(option)}
                  disabled={isAnswered}
                  className={cn(
                    "w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left",
                    isSelected && !isAnswered ? "border-clay bg-sepia/30" : "border-border-natural hover:border-clay/30",
                    isCorrect ? "border-moss bg-moss/5" : "",
                    isWrong ? "border-error bg-error/5" : ""
                  )}
                >
                  <span className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center font-bold",
                    isSelected && !isAnswered ? "bg-clay text-white" : "bg-sepia text-ink/40",
                    isCorrect ? "bg-moss text-white" : "",
                    isWrong ? "bg-error text-white" : ""
                  )}>
                    {letter}
                  </span>
                  <span className={cn(
                    "font-semibold",
                    isSelected || isCorrect || isWrong ? "text-ink" : "text-ink/70"
                  )}>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className={cn(
                  "mt-8 p-6 rounded-2xl border-2",
                  selectedOption === currentQuestion.correctAnswer 
                    ? "bg-moss/5 border-moss/20" 
                    : "bg-error/5 border-error/20"
                )}
              >
                <div className="flex items-center gap-2 mb-3">
                  {selectedOption === currentQuestion.correctAnswer ? (
                    <>
                      <Check className="text-moss w-5 h-5" />
                      <span className="text-moss font-bold uppercase tracking-wider text-sm">¡CORRECTO!</span>
                    </>
                  ) : (
                    <>
                      <X className="text-error w-5 h-5" />
                      <span className="text-error font-bold uppercase tracking-wider text-sm">❌ INCORRECTO</span>
                    </>
                  )}
                </div>
                {selectedOption !== currentQuestion.correctAnswer && (
                  <p className="text-ink/60 text-sm mb-4 font-medium">La respuesta correcta es: <span className="text-ink font-bold">{currentQuestion.correctAnswer}</span></p>
                )}
                <div className="pl-4 border-l-4 border-clay/30">
                  <p className="text-ink/70 text-sm leading-relaxed">
                    <span className="text-clay font-bold uppercase tracking-widest text-[10px] block mb-1">Lección:</span> {currentQuestion.explanation}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-between items-center">
          <span className="text-ink/40 font-bold text-xs uppercase tracking-widest">Puntaje actual: <span className="text-clay">{score} XP</span></span>
          {!isAnswered ? (
            <button 
              onClick={handleCheckAnswer}
              disabled={!selectedOption}
              className={cn(
                "px-12 py-4 rounded-2xl font-bold transition-all shadow-lg",
                selectedOption ? "bg-clay text-white shadow-clay/10" : "bg-paper text-ink/20 cursor-not-allowed border border-border-natural"
              )}
            >
              Comprobar
            </button>
          ) : (
            <button 
              onClick={handleNext}
              className="bg-clay hover:bg-clay/90 text-white px-12 py-4 rounded-2xl font-bold shadow-lg shadow-clay/10 flex items-center gap-2 transition-all"
            >
              <span>{currentQuestionIndex < challenge.questions.length - 1 ? 'Siguiente' : 'Finalizar'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
