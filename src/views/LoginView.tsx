import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Mail, Lock } from 'lucide-react';

interface LoginViewProps {
  onLogin: (email: string) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sepia p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-clay rounded-2xl mb-4 shadow-lg">
            <BookOpen className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-serif font-bold text-ink mb-2">Historia Lima</h1>
          <p className="text-ink/60">Tu aventura por la historia del Perú comienza aquí.</p>
        </div>

        <div className="bg-paper rounded-3xl shadow-xl overflow-hidden border border-border-natural">
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-ink/80 ml-1">Correo electrónico</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30 w-5 h-5" />
                <input 
                  type="email" 
                  placeholder="tu.correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-sepia/30 border border-border-natural rounded-2xl py-4 pl-12 pr-4 text-ink focus:ring-2 focus:ring-clay transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-ink/80 ml-1">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30 w-5 h-5" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-sepia/30 border border-border-natural rounded-2xl py-4 pl-12 pr-4 text-ink focus:ring-2 focus:ring-clay transition-all outline-none"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-clay hover:bg-clay/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-clay/10 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Iniciar Sesión
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
