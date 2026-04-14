import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Star, CheckCircle, Target, Trophy } from 'lucide-react';
import { User, Lesson } from '../types';
import { api } from '../services/api';
import { MOCK_BADGES } from '../constants';
import { cn } from '../lib/utils';

interface AchievementsViewProps {
  user: User;
}

export default function AchievementsView({ user }: AchievementsViewProps) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const nextLevelXp = 200;
  const progressToNext = (user.xp % nextLevelXp / nextLevelXp) * 100;

  useEffect(() => {
    api.getLessons()
      .then(setLessons)
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-serif font-bold text-ink text-center mb-8">Tus Logros</h1>

      {/* Level Card */}
      <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-serif font-bold text-clay mb-1">{user.name}</h2>
          <p className="text-ink/60 font-medium">{user.xp} XP • Nivel {user.level}</p>
        </div>
        <div className="relative h-4 bg-sepia rounded-full overflow-hidden mb-3 border border-border-natural">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressToNext}%` }}
            className="absolute inset-0 bg-moss"
          />
        </div>
        <p className="text-center text-ink/40 text-sm font-bold uppercase tracking-wider">Siguiente nivel: {nextLevelXp - (user.xp % nextLevelXp)} XP</p>
      </div>

      {/* Badges Grid */}
      <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md">
        <h3 className="text-xl font-serif font-bold text-ink mb-8">Insignias</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {MOCK_BADGES.map((badge) => {
            const isUnlocked = user.level >= badge.levelRequired;
            return (
              <div key={badge.id} className="flex flex-col items-center text-center group">
                <div className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 transition-all duration-300 border-2",
                  isUnlocked 
                    ? "bg-sepia border-gold shadow-lg shadow-gold/10 scale-110" 
                    : "bg-sepia/30 border-border-natural opacity-40 grayscale"
                )}>
                  {badge.icon}
                </div>
                <h4 className={cn(
                  "font-bold mb-1",
                  isUnlocked ? "text-clay" : "text-ink/40"
                )}>{badge.name}</h4>
                <p className="text-[10px] text-ink/40 font-bold uppercase tracking-widest">{badge.description}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center pt-8 border-t border-border-natural">
          <p className="text-ink/60 text-sm mb-1 font-medium">Insignias desbloqueadas: {MOCK_BADGES.filter(b => user.level >= b.levelRequired).length} de {MOCK_BADGES.length}</p>
          <p className="text-moss text-sm font-bold uppercase tracking-wider">Siguiente insignia: Nivel {MOCK_BADGES.find(b => user.level < b.levelRequired)?.levelRequired || 'Max'}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-moss/10 rounded-xl flex items-center justify-center mb-4">
              <CheckCircle className="text-moss w-6 h-6" />
            </div>
            <h4 className="text-ink font-bold mb-1">Lecciones completadas</h4>
            <p className="text-moss text-2xl font-bold">{user.completedLessons.length}/{lessons.length}</p>
          </div>
        <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
            <Target className="text-gold w-6 h-6" />
          </div>
          <h4 className="text-ink font-bold mb-1">Retos con ≥ 75% aciertos</h4>
          <p className="text-gold text-2xl font-bold">{user.completedChallenges.filter(c => c.accuracy >= 75).length}</p>
        </div>
      </div>

      {/* Ranking Widget */}
      <div className="bg-paper rounded-3xl p-6 border border-border-natural shadow-md">
        <h3 className="text-lg font-serif font-bold text-ink mb-4">Ranking de Clase</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-moss/5 rounded-2xl border border-moss/10">
            <div className="flex items-center gap-3">
              <span className="font-bold text-moss">1.</span>
              <span className="font-bold text-ink">{user.name}</span>
            </div>
            <span className="font-bold text-moss">{user.xp} XP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
