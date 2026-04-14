import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, Flame, ChevronRight } from 'lucide-react';
import { User, Lesson } from '../types';
import { api } from '../services/api';
import { cn } from '../lib/utils';

interface DashboardViewProps {
  user: User;
}

export default function DashboardView({ user }: DashboardViewProps) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLessons()
      .then(setLessons)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-ink/60 font-serif italic text-center py-12">Cargando lecciones...</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content: Conocimiento */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl font-serif font-bold text-ink mb-4">Conocimiento</h2>
        <div className="space-y-4">
          {lessons.map((lesson, index) => (
            <motion.div 
              key={lesson.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-paper rounded-2xl p-6 flex items-center gap-6 group cursor-pointer hover:bg-sepia transition-all border border-border-natural shadow-sm"
            >
              <div className="w-16 h-16 bg-sepia rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                {lesson.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-serif font-bold text-clay mb-1">{lesson.title}</h3>
                <p className="text-ink/70 text-sm line-clamp-2 mb-3">{lesson.description}</p>
                <div className="w-full bg-sepia h-2.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${lesson.progress}%` }}
                    className="bg-moss h-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sidebar Widgets */}
      <div className="space-y-8">
        {/* User Stats Card */}
        <div className="bg-paper rounded-3xl p-6 border border-border-natural shadow-sm">
          <div className="flex items-center gap-2 text-moss mb-4 font-bold text-xs uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            <span>Tu Avatar</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-16 h-16 rounded-full border-2 border-gold p-1"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-1 -right-1 bg-gold rounded-full p-1 border-2 border-paper">
                <Star className="w-3 h-3 text-white fill-current" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-ink">{user.name}</h3>
              <p className="text-ink/60 text-sm font-medium">Nivel {user.level} • {user.xp} XP</p>
              <p className="text-moss text-xs font-bold uppercase tracking-tight">Posición: {user.position}º</p>
            </div>
          </div>
        </div>

        {/* Timeline Progress */}
        <div className="bg-paper rounded-3xl p-6 border border-border-natural shadow-sm">
          <h3 className="text-lg font-serif font-bold text-ink mb-6">Línea de Tiempo de Progreso</h3>
          <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-clay/20">
            {lessons.slice(0, 3).map((lesson, index) => (
              <div key={lesson.id} className="relative flex gap-6 pl-10">
                <div className="absolute left-0 top-0 w-10 h-10 bg-paper rounded-full border-2 border-clay flex items-center justify-center z-10 text-lg shadow-sm">
                  {lesson.icon}
                </div>
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-clay text-sm leading-tight max-w-[120px]">{lesson.title}</h4>
                    <span className="text-[10px] text-ink/40 text-right font-medium">{lesson.period}</span>
                  </div>
                  <p className="text-ink/60 text-[11px] line-clamp-3 mb-2 leading-relaxed">{lesson.description}</p>
                  <span className="text-[10px] font-bold text-moss uppercase tracking-wider">{lesson.progress}% completado</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Class Ranking */}
        <div className="bg-paper rounded-3xl p-6 border border-border-natural shadow-sm">
          <div className="flex items-center gap-2 text-moss mb-4 font-bold text-xs uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            <span>Ranking de Clase</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-moss/5 rounded-xl border border-moss/10">
              <div className="flex items-center gap-3">
                <span className="font-bold text-moss">1.</span>
                <span className="font-bold text-ink">{user.name}</span>
              </div>
              <span className="font-bold text-moss">{user.xp} XP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
