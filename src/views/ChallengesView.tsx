import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Star, Clock, ChevronRight } from 'lucide-react';
import { User, Challenge } from '../types';
import { api } from '../services/api';
import { cn } from '../lib/utils';

interface ChallengesViewProps {
  user: User;
}

export default function ChallengesView({ user }: ChallengesViewProps) {
  const navigate = useNavigate();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getChallenges()
      .then(setChallenges)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-ink/60 font-serif italic text-center py-12">Cargando retos...</div>;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-serif font-bold text-ink">Retos de Aprendizaje</h1>
      </div>

      {/* Active Challenges */}
      <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-serif font-bold text-clay">Retos Activos</h3>
            <p className="text-ink/50 text-sm font-medium">Completa misiones y gana XP extra</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((challenge, index) => {
            const isCompleted = user.completedChallenges.some(c => c.challengeId === challenge.id);
            if (isCompleted) return null;

            return (
              <motion.div 
                key={challenge.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-sepia/30 rounded-2xl p-6 border border-border-natural group hover:border-clay/50 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-start">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                      challenge.difficulty === 'Fácil' ? "bg-moss/10 text-moss border-moss/20" :
                      challenge.difficulty === 'Intermedio' ? "bg-clay/10 text-clay border-clay/20" :
                      "bg-error/10 text-error border-error/20"
                    )}>
                      {challenge.difficulty}
                    </span>
                    <span className="bg-gold text-white px-3 py-1 rounded-full text-[10px] font-bold">+{challenge.xpReward} XP</span>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-ink">{challenge.title}</h4>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-bold text-ink/40 uppercase tracking-wider">
                    <span>Progreso</span>
                    <span>{challenge.progress}%</span>
                  </div>
                  <div className="w-full bg-sepia h-2.5 rounded-full overflow-hidden border border-border-natural">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${challenge.progress}%` }}
                      className="bg-moss h-full"
                    />
                  </div>
                  <button 
                    onClick={() => navigate(`/retos/play/${challenge.id}`)}
                    className="w-full bg-clay hover:bg-clay/90 text-white py-3 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-clay/10"
                  >
                    Empezar
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Completed Challenges */}
      <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md text-center">
        <h3 className="text-xl font-serif font-bold text-ink mb-6">Retos Completados</h3>
        {user.completedChallenges.length === 0 ? (
          <p className="text-ink/40 italic font-medium">Aún no hay retos completados</p>
        ) : (
          <div className="space-y-4">
            {user.completedChallenges.map((c) => {
              const challenge = challenges.find(mc => mc.id === c.challengeId);
              return (
                <div key={c.challengeId} className="flex items-center justify-between p-4 bg-sepia/20 rounded-xl border border-border-natural">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-moss/10 rounded-full flex items-center justify-center">
                      <Star className="text-moss w-5 h-5 fill-current" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-ink font-bold">{challenge?.title}</h4>
                      <p className="text-ink/40 text-xs font-medium">{new Date(c.completedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-moss font-bold">{c.accuracy}% Precisión</span>
                    <p className="text-ink/40 text-xs font-bold">+{c.score} XP</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
