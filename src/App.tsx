import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Award, 
  BookOpen, 
  User as UserIcon, 
  LogOut,
  ChevronRight,
  Trophy,
  Flame,
  Star
} from 'lucide-react';
import { cn } from './lib/utils';
import { User, Lesson, Challenge } from './types';
import { api } from './services/api';

// Views
import LoginView from './views/LoginView';
import DashboardView from './views/DashboardView';
import AchievementsView from './views/AchievementsView';
import ChallengesView from './views/ChallengesView';
import ChallengePlayer from './views/ChallengePlayer';
import ProfileView from './views/ProfileView';

const Sidebar = ({ activeTab }: { activeTab: string }) => {
  const navigate = useNavigate();
  
  const menuItems = [
    { id: 'inicio', label: 'Inicio', icon: Home, path: '/' },
    { id: 'logros', label: 'Logros', icon: Award, path: '/logros' },
    { id: 'retos', label: 'Retos', icon: BookOpen, path: '/retos' },
    { id: 'perfil', label: 'Perfil', icon: UserIcon, path: '/perfil' },
  ];

  return (
    <div className="w-64 bg-paper h-screen flex flex-col border-r border-border-natural fixed left-0 top-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-8 h-8 bg-clay rounded-lg flex items-center justify-center">
            <BookOpen className="text-white w-5 h-5" />
          </div>
          <span className="text-clay font-serif font-bold italic text-xl">Historia Lima</span>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                activeTab === item.id 
                  ? "bg-clay text-white" 
                  : "text-ink/60 hover:bg-sepia hover:text-ink"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                activeTab === item.id ? "text-white" : "text-ink/40 group-hover:text-ink"
              )} />
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-6 text-center text-xs text-ink/40 font-medium">
        © 2024 Aula Virtual de Historia
      </div>
    </div>
  );
};

const Header = ({ user, onLogout }: { user: User; onLogout: () => void }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-ink">¡Hola, {user.name}!</h1>
        <p className="text-ink/60">¡Sigue con tu aventura!</p>
      </div>
      <button 
        onClick={onLogout}
        className="bg-paper text-clay border border-clay px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-sepia transition-colors font-semibold"
      >
        <LogOut className="w-4 h-4" />
        <span>Salir</span>
      </button>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('historia_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const handleLogin = async (email: string) => {
    try {
      const user = await api.login(email);
      // Map DB fields to frontend User type if necessary
      // (Assuming DB fields match or are handled in the API response)
      const frontendUser: User = {
        ...user,
        completedLessons: user.completedLessons || [],
        completedChallenges: user.completedChallenges || []
      };
      setUser(frontendUser);
      localStorage.setItem('historia_user', JSON.stringify(frontendUser));
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'Error al iniciar sesión');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('historia_user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    
    // Calculate level based on XP (200 XP per level)
    if (updates.xp !== undefined) {
      updatedUser.level = Math.floor(updatedUser.xp / 200) + 1;
    }

    setUser(updatedUser);
    localStorage.setItem('historia_user', JSON.stringify(updatedUser));
  };

  if (isLoading) return <div className="bg-sepia h-screen flex items-center justify-center text-ink">Cargando...</div>;

  return (
    <Router>
      <div className="bg-sepia min-h-screen text-ink font-sans">
        {!user ? (
          <Routes>
            <Route path="/login" element={<LoginView onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        ) : (
          <div className="flex">
            <AppContent user={user} onLogout={handleLogout} updateUser={updateUser} />
          </div>
        )}
      </div>
    </Router>
  );
}

function AppContent({ user, onLogout, updateUser }: { user: User; onLogout: () => void; updateUser: (u: Partial<User>) => void }) {
  const location = useLocation();
  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/') return 'inicio';
    if (path.startsWith('/logros')) return 'logros';
    if (path.startsWith('/retos')) return 'retos';
    if (path.startsWith('/perfil')) return 'perfil';
    return 'inicio';
  };

  const activeTab = getActiveTab();
  const isChallengePlayer = location.pathname.startsWith('/retos/play');

  return (
    <>
      {!isChallengePlayer && <Sidebar activeTab={activeTab} />}
      <main className={cn(
        "flex-1 transition-all duration-300",
        !isChallengePlayer ? "ml-64 p-8" : "w-full"
      )}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <Header user={user} onLogout={onLogout} />
                <DashboardView user={user} />
              </motion.div>
            } />
            <Route path="/logros" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <AchievementsView user={user} />
              </motion.div>
            } />
            <Route path="/retos" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <ChallengesView user={user} />
              </motion.div>
            } />
            <Route path="/retos/play/:id" element={<ChallengePlayer user={user} updateUser={updateUser} />} />
            <Route path="/perfil" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <ProfileView user={user} updateUser={updateUser} />
              </motion.div>
            } />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
}
