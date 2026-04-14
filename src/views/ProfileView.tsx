import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { User as UserIcon, Flame, Trophy, Edit2, Settings, Star, Camera } from 'lucide-react';
import { User, Lesson } from '../types';
import { api } from '../services/api';
import { cn } from '../lib/utils';

interface ProfileViewProps {
  user: User;
  updateUser: (updates: Partial<User>) => void;
}

export default function ProfileView({ user, updateUser }: ProfileViewProps) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const totalProgress = lessons.length > 0 ? Math.round((user.completedLessons.length / lessons.length) * 100) : 0;
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    api.getLessons()
      .then(setLessons)
      .catch(console.error);
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUser({ avatarUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-serif font-bold text-ink text-center mb-8">Tu Perfil</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md text-center">
            <div className="relative inline-block mb-6 group cursor-pointer" onClick={handleImageClick}>
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-32 h-32 rounded-full border-4 border-gold p-1 mx-auto transition-all group-hover:brightness-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="text-white w-8 h-8" />
              </div>
              <div className="absolute bottom-0 right-0 bg-gold rounded-full p-2 border-4 border-paper shadow-lg">
                <Star className="w-5 h-5 text-white fill-current" />
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange}
              />
            </div>
            <h2 className="text-2xl font-serif font-bold text-ink mb-1">{user.name}</h2>
            <p className="text-ink/40 text-sm font-bold uppercase tracking-widest mb-6">{user.email}</p>
            
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border-natural">
              <div>
                <p className="text-2xl font-bold text-clay">{user.level}</p>
                <p className="text-[10px] text-ink/40 font-bold uppercase tracking-widest">Nivel</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-moss">{user.xp}</p>
                <p className="text-[10px] text-ink/40 font-bold uppercase tracking-widest">Total XP</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-paper rounded-3xl p-8 border border-border-natural shadow-md">
            <h3 className="text-xl font-serif font-bold text-ink mb-6">Progreso General</h3>
            <div className="flex items-center gap-8 mb-8">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-sepia"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 40}
                    initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - totalProgress / 100) }}
                    className="text-moss"
                  />
                </svg>
                <span className="absolute text-2xl font-bold text-ink">{totalProgress}%</span>
              </div>
              <div className="flex-1">
                <p className="text-ink/60 text-sm mb-4 font-medium leading-relaxed">
                  Has completado casi la mitad de tu viaje por la historia de Lima. ¡Sigue así para desbloquear nuevas insignias!
                </p>
                <div className="flex gap-4">
                  <div className="bg-sepia/50 px-4 py-2 rounded-xl border border-border-natural">
                    <span className="text-[10px] text-ink/40 font-bold uppercase block">Racha</span>
                    <span className="font-bold text-clay">{user.streak} días</span>
                  </div>
                  <div className="bg-sepia/50 px-4 py-2 rounded-xl border border-border-natural">
                    <span className="text-[10px] text-ink/40 font-bold uppercase block">Retos</span>
                    <span className="font-bold text-moss">{user.completedChallenges.length}</span>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="font-bold text-ink mb-4 text-sm uppercase tracking-widest">Detalle por Lección</h4>
            <div className="space-y-4">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-clay">{lesson.title}</span>
                    <span className="text-ink/40">{lesson.progress || 0}%</span>
                  </div>
                  <div className="w-full bg-sepia h-2 rounded-full overflow-hidden border border-border-natural">
                    <div 
                      className="bg-moss h-full transition-all duration-500" 
                      style={{ width: `${lesson.progress || 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
