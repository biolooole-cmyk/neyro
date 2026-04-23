import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  Zap, 
  Activity, 
  FlaskConical, 
  Target, 
  ClipboardList, 
  TrendingUp, 
  Home, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2,
  Trophy,
  Star,
  Play
} from 'lucide-react';
import { 
  LESSONS, 
  TEMPERAMENT_QUESTIONS, 
  KNOWLEDGE_QUIZ, 
  TEMPERAMENT_DESCRIPTIONS 
} from './constants';
import { icons } from './icons';

type Screen = 'Home' | 'Learn' | 'Games' | 'Quiz' | 'Test' | 'Results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Home');
  const [xp, setXp] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);
  
  // App State for Knowledge Quiz
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  
  // App State for Temperament Test
  const [testResults, setTestResults] = useState<Record<string, number>>({
    sanguine: 0,
    choleric: 0,
    phlegmatic: 0,
    melancholic: 0
  });
  const [testFinished, setTestFinished] = useState(false);

  const addXp = (amount: number) => {
    setXp(prev => prev + amount);
  };

  const addAchievement = (id: string) => {
    if (!achievements.includes(id)) {
      setAchievements(prev => [...prev, id]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none">
      {/* Header */}
      <header className="header-minimal">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentScreen('Home')}>
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <Brain size={24} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase italic">НейроКвест</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Progress: {xp} XP</span>
              <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full transition-all" style={{ width: `${Math.min(100, (xp/1000)*100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24">
        <AnimatePresence mode="wait">
          {currentScreen === 'Home' && <HomeScreen onNavigate={setCurrentScreen} xp={xp} achievements={achievements} />}
          {currentScreen === 'Learn' && <LearnScreen onAddXp={addXp} onBack={() => setCurrentScreen('Home')} />}
          {currentScreen === 'Games' && <GamesScreen onAddXp={addXp} onBack={() => setCurrentScreen('Home')} />}
          {currentScreen === 'Quiz' && (
            <QuizScreen 
              score={quizScore} 
              setScore={setQuizScore} 
              finished={quizFinished} 
              setFinished={setQuizFinished} 
              onAddXp={addXp} 
              onBack={() => setCurrentScreen('Home')} 
            />
          )}
          {currentScreen === 'Test' && (
            <TestScreen 
              results={testResults} 
              setResults={setTestResults} 
              finished={testFinished} 
              setFinished={setTestFinished} 
              onAddXp={addXp} 
              onBack={() => setCurrentScreen('Home')} 
            />
          )}
          {currentScreen === 'Results' && (
            <ResultsDashboard 
              xp={xp} 
              achievements={achievements} 
              testResults={testResults} 
              testFinished={testFinished}
              onBack={() => setCurrentScreen('Home')} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-2 flex justify-around items-center z-50">
        <NavButton active={currentScreen === 'Home'} icon={<Home size={22} />} label="Головна" onClick={() => setCurrentScreen('Home')} />
        <NavButton active={currentScreen === 'Learn'} icon={<Brain size={22} />} label="Навчання" onClick={() => setCurrentScreen('Learn')} />
        <NavButton active={currentScreen === 'Games'} icon={<Target size={22} />} label="Ігри" onClick={() => setCurrentScreen('Games')} />
        <NavButton active={currentScreen === 'Results'} icon={<TrendingUp size={22} />} label="Прогрес" onClick={() => setCurrentScreen('Results')} />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${active ? 'text-blue-600 bg-blue-50' : 'text-slate-400 opacity-70'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}

// --- SCREEN COMPONENTS ---

function HomeScreen({ onNavigate, xp, achievements }: { onNavigate: (s: Screen) => void, xp: number, achievements: string[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 space-y-8"
    >
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-slate-900 leading-tight">Привіт, досліднику! 👋</h1>
        <p className="text-lg text-slate-500 font-medium tracking-tight">Дізнайся таємниці свого мозку та відкрий силу свого темпераменту.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <HomeCard 
          icon={<Brain size={28} className="text-indigo-600" />} 
          title="Енциклопедія ВНД" 
          desc="Рефлекси, нейрони та як працює твоя свідомість."
          color="card-minimal-indigo"
          tag="Навчання"
          onClick={() => onNavigate('Learn')}
        />
        <HomeCard 
          icon={<Zap size={28} className="text-orange-500" />} 
          title="Ігротека" 
          desc="Вгадай реакцію та перевір свою швидкість!"
          color="card-minimal-orange"
          tag="Грай та вчись"
          onClick={() => onNavigate('Games')}
        />
        <HomeCard 
          icon={<ClipboardList size={28} className="text-rose-500" />} 
          title="Мій Темперамент" 
          desc="Хто ти: Холерик, Сангвінік чи Флегматик?"
          color="card-minimal-rose"
          tag="Твій профіль"
          onClick={() => onNavigate('Test')}
        />
        <HomeCard 
          icon={<CheckCircle2 size={28} className="text-emerald-500" />} 
          title="Контрольна Битва" 
          desc="Доведи свою майстерність у вікторині."
          color="card-minimal-emerald"
          tag="Перевірка"
          onClick={() => onNavigate('Quiz')}
        />
      </div>
    </motion.div>
  );
}

function HomeCard({ icon, title, desc, color, tag, onClick }: any) {
  return (
    <motion.button 
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`${color} p-6 text-left space-y-4`}
    >
      <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-black text-slate-900 mb-1 uppercase tracking-tight italic">{title}</h3>
        <p className="text-sm text-slate-500 font-medium leading-relaxed">{desc}</p>
      </div>
      <div className="pt-2">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{tag} →</span>
      </div>
    </motion.button>
  );
}

function LearnScreen({ onAddXp, onBack }: { onAddXp: (n: number) => void, onBack: () => void }) {
  const [currentPage, setCurrentPage] = useState(0);

  const lesson = LESSONS[currentPage];
  const Icon = (icons as any)[lesson.icon] || Brain;

  const next = () => {
    if (currentPage < LESSONS.length - 1) {
      setCurrentPage(prev => prev + 1);
      onAddXp(10);
    } else {
      onBack();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="p-8 flex flex-col gap-8 max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white border-2 border-slate-100 rounded-xl hover:border-slate-300 transition-colors"><ChevronLeft /></button>
        <h2 className="text-2xl font-black text-slate-900 uppercase italic">Навчання</h2>
      </div>

      <div className="bg-white border-b-8 border-r-8 border-indigo-100 rounded-[40px] p-10 flex flex-col items-center text-center space-y-8 min-h-[450px] justify-center shadow-sm">
        <div className="bg-indigo-50 p-8 rounded-3xl text-indigo-600">
          <Icon size={72} strokeWidth={2.5} />
        </div>
        <div className="space-y-4">
          <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight italic">{lesson.title}</h3>
          <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-sm mx-auto">{lesson.content}</p>
        </div>
        
        <div className="flex gap-3">
          {LESSONS.map((_, i) => (
            <div key={i} className={`h-2.5 rounded-full transition-all duration-300 ${i === currentPage ? 'w-10 bg-indigo-600' : 'w-2.5 bg-slate-100'}`} />
          ))}
        </div>
      </div>

      <button 
        onClick={next}
        className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-xl uppercase italic tracking-wider flex items-center justify-center gap-3 shadow-xl shadow-indigo-100 active:scale-[0.98] transition-transform"
      >
        {currentPage === LESSONS.length - 1 ? 'Завершити' : 'Наступний крок'}
        <ChevronRight size={24} />
      </button>
    </motion.div>
  );
}

function GamesScreen({ onAddXp, onBack }: any) {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  if (activeGame === 'Reaction') return <ReactionGame onBack={() => setActiveGame(null)} onAddXp={onAddXp} />;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 space-y-6"
    >
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-slate-100 rounded-xl"><ChevronLeft /></button>
        <h2 className="comfortaa font-bold text-xl">Міні-ігри</h2>
      </div>

      <div className="grid gap-4">
        <GameCard 
          title="Швидкість реакції" 
          desc="Натисни кнопку, коли вона змінить колір!" 
          icon="⚡" 
          color="bg-amber-100 text-amber-700" 
          onClick={() => setActiveGame('Reaction')}
        />
        <GameCard 
          title="Знайди темперамент" 
          desc="Хто є хто? Визнач тип за поведінкою." 
          icon="🧩" 
          color="bg-indigo-100 text-indigo-700" 
          onClick={() => {}}
        />
        <GameCard 
          title="Вгадай реакцію" 
          desc="Як люди реагують у різних ситуаціях?" 
          icon="🎭" 
          color="bg-rose-100 text-rose-700" 
          onClick={() => {}}
        />
      </div>
    </motion.div>
  );
}

function GameCard({ title, desc, icon, color, onClick }: any) {
  let borderClass = "border-amber-100 hover:border-amber-200";
  if (color.includes('indigo')) borderClass = "border-indigo-100 hover:border-indigo-200";
  if (color.includes('rose')) borderClass = "border-rose-100 hover:border-rose-200";

  return (
    <button onClick={onClick} className={`bg-white p-8 border-b-8 border-r-8 ${borderClass} rounded-3xl text-left flex gap-6 items-center shadow-sm group transition-all active:scale-[0.99]`}>
      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl bg-slate-50`}>
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tight">{title}</h3>
        <p className="text-sm text-slate-500 font-medium leading-relaxed">{desc}</p>
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
        <Play size={32} className="text-indigo-600 fill-indigo-600" />
      </div>
    </button>
  );
}

function ReactionGame({ onBack, onAddXp }: any) {
  const [state, setState] = useState<'waiting' | 'ready' | 'clicked' | 'too-soon'>('waiting');
  const [startTime, setStartTime] = useState(0);
  const [results, setResults] = useState<number[]>([]);
  const timerRef = React.useRef<any>(null);

  const startTest = () => {
    setState('waiting');
    const delay = Math.random() * 3000 + 2000;
    timerRef.current = setTimeout(() => {
      setState('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (state === 'waiting') {
      clearTimeout(timerRef.current);
      setState('too-soon');
    } else if (state === 'ready') {
      const diff = Date.now() - startTime;
      setResults(prev => [...prev, diff]);
      setState('clicked');
      if (diff < 400) onAddXp(20);
    }
  };

  useEffect(() => {
    startTest();
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="p-8 h-full flex flex-col gap-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="p-2 bg-white border-2 border-slate-100 rounded-xl hover:border-slate-300 transition-colors"><ChevronLeft /></button>
        <span className="font-black text-slate-400 uppercase italic tracking-tighter">Швидкість: {results.length > 0 ? results[results.length-1] : 0}ms</span>
      </div>

      <div 
        onClick={handleClick}
        className={`flex-1 rounded-[48px] flex flex-col items-center justify-center text-center p-12 transition-all cursor-pointer border-b-[12px] border-r-[12px] ${
          state === 'waiting' ? 'bg-slate-100 border-slate-200' : 
          state === 'ready' ? 'bg-emerald-500 border-emerald-700' : 
          state === 'clicked' ? 'bg-indigo-600 border-indigo-800' : 'bg-rose-500 border-rose-700 shadow-inner'
        }`}
      >
        <div className="bg-white/10 p-10 rounded-full mb-8 backdrop-blur-sm">
          <Zap size={80} className="text-white fill-white" />
        </div>
        <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter mb-4 text-shadow-sm">
          {state === 'waiting' ? 'Чекай...' : 
           state === 'ready' ? 'ЖМИ!' : 
           state === 'clicked' ? 'СУПЕР!' : 'ЗАРАНО!'}
        </h2>
        <p className="text-white/80 font-bold text-lg max-w-xs uppercase tracking-tight">
          {state === 'waiting' ? 'Коли стане зеленим — ТИСНИ!' : 
           state === 'clicked' ? 'Чудовий результат!' : 
           state === 'too-soon' ? 'Не поспішай!' : ''}
        </p>

        {(state === 'clicked' || state === 'too-soon') && (
          <button 
            onClick={(e) => { e.stopPropagation(); startTest(); }}
            className="mt-12 bg-white text-slate-900 px-10 py-4 rounded-2xl font-black uppercase italic tracking-wider shadow-2xl active:scale-95 transition-transform"
          >
            Спробувати ще
          </button>
        )}
      </div>
    </div>
  );
}

function ChoiceButton({ selected, text, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full p-5 rounded-2xl text-left border-b-4 border-r-4 transition-all font-bold text-lg italic ${
        selected ? 'border-indigo-600 bg-indigo-50 text-indigo-900 translate-x-[2px] translate-y-[2px] border-b-2 border-r-2 mb-0.5 mr-0.5' : 'border-slate-100 bg-white text-slate-600 hover:border-slate-300'
      }`}
    >
      {text}
    </button>
  );
}

function QuizScreen({ score, setScore, finished, setFinished, onAddXp, onBack }: any) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const question = KNOWLEDGE_QUIZ[currentQ];

  const handleNext = () => {
    if (selected === null) return;
    
    const option = question.options[selected];
    if (option.isCorrect) setScore((s: number) => s + 1);
    
    if (currentQ < KNOWLEDGE_QUIZ.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelected(null);
      onAddXp(20);
    } else {
      setFinished(true);
      onAddXp(50);
    }
  };

  if (finished) return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-12 text-center space-y-8 max-w-lg mx-auto">
      <div className="bg-emerald-100 w-32 h-32 rounded-[40px] flex items-center justify-center mx-auto text-emerald-600 mb-8 border-b-8 border-r-8 border-emerald-200">
        <Trophy size={64} strokeWidth={2.5} />
      </div>
      <div className="space-y-2">
        <h2 className="text-4xl font-black text-slate-900 uppercase italic">Битва звершена!</h2>
        <p className="text-slate-500 font-bold text-xl">Твій результат: <span className="text-emerald-500">{score} / {KNOWLEDGE_QUIZ.length}</span></p>
      </div>
      <button onClick={onBack} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase italic tracking-wider shadow-lg">Повернутись</button>
    </motion.div>
  );

  return (
    <div className="p-8 space-y-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="p-2 bg-white border-2 border-slate-100 rounded-xl hover:border-slate-300 transition-colors"><ChevronLeft /></button>
        <span className="font-black text-slate-400 uppercase italic tracking-tighter">Питання {currentQ + 1}/{KNOWLEDGE_QUIZ.length}</span>
      </div>

      <div className="space-y-6">
        <h3 className="text-3xl font-black text-slate-900 leading-tight italic uppercase tracking-tighter">{question.text}</h3>
        <div className="space-y-4">
          {question.options.map((opt: any, i: number) => (
            <ChoiceButton key={i} text={opt.text} selected={selected === i} onClick={() => setSelected(i)} />
          ))}
        </div>
      </div>

      <button 
        disabled={selected === null}
        onClick={handleNext}
        className="w-full bg-indigo-600 disabled:opacity-30 text-white py-5 rounded-2xl font-black text-xl uppercase italic tracking-wider shadow-xl shadow-indigo-100 transition-all"
      >
        {currentQ === KNOWLEDGE_QUIZ.length - 1 ? 'Завершити битву' : 'Далі'}
      </button>
    </div>
  );
}

function TestScreen({ results, setResults, finished, setFinished, onAddXp, onBack }: any) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const question = TEMPERAMENT_QUESTIONS[currentQ];

  const handleNext = () => {
    if (selected === null) return;
    
    const type = question.options[selected].type;
    if (type) {
      setResults((prev: any) => ({ ...prev, [type]: prev[type] + 1 }));
    }
    
    if (currentQ < TEMPERAMENT_QUESTIONS.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onAddXp(100);
    }
  };

  if (finished) {
    const winner = Object.entries(results as Record<string, number>).sort((a, b) => b[1] - a[1])[0][0];
    const info = (TEMPERAMENT_DESCRIPTIONS as any)[winner];

    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 space-y-8 max-w-2xl mx-auto">
        <div className="bg-white border-b-8 border-r-8 border-indigo-100 rounded-[40px] p-10 text-center space-y-6 shadow-sm">
          <div className="text-7xl mb-4 transform hover:scale-110 transition-transform cursor-pointer">✨</div>
          <h2 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter">Ти — {info.title}!</h2>
          <p className="text-slate-500 font-bold italic text-lg leading-relaxed">"{info.description}"</p>
          
          <div className="bg-slate-50 p-6 rounded-3xl text-left border-b-4 border-r-4 border-slate-100">
            <h4 className="font-black text-xs uppercase text-slate-400 mb-2 tracking-[0.2em] italic">Твої суперсили:</h4>
            <p className="text-slate-700 font-medium leading-relaxed">{info.strengths}</p>
          </div>
          
          <div className="bg-indigo-50 p-6 rounded-3xl text-left border-b-4 border-r-4 border-indigo-100">
            <h4 className="font-black text-xs uppercase text-indigo-400 mb-2 tracking-[0.2em] italic">Порада для тебе:</h4>
            <p className="text-indigo-800 font-medium leading-relaxed">{info.recommendations}</p>
          </div>
        </div>
        <button onClick={onBack} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase italic tracking-wider shadow-lg active:scale-95 transition-transform">Перейти до результатів</button>
      </motion.div>
    );
  }

  return (
    <div className="p-8 space-y-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="p-2 bg-white border-2 border-slate-100 rounded-xl hover:border-slate-300 transition-colors"><ChevronLeft /></button>
        <div className="h-2.5 flex-1 mx-8 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-400 transition-all duration-700 ease-out rounded-full" 
            style={{ width: `${((currentQ + 1) / TEMPERAMENT_QUESTIONS.length) * 100}%` }} 
          />
        </div>
        <span className="font-black text-slate-400 uppercase italic tracking-tighter">{currentQ + 1}/{TEMPERAMENT_QUESTIONS.length}</span>
      </div>

      <div className="space-y-6">
        <h3 className="text-3xl font-black text-slate-900 leading-tight italic uppercase tracking-tighter">{question.text}</h3>
        <div className="space-y-4">
          {question.options.map((opt: any, i: number) => (
            <ChoiceButton key={i} text={opt.text} selected={selected === i} onClick={() => setSelected(i)} />
          ))}
        </div>
      </div>

      <button 
        disabled={selected === null}
        onClick={handleNext}
        className="w-full bg-indigo-600 disabled:opacity-30 text-white py-5 rounded-2xl font-black text-xl uppercase italic tracking-wider shadow-xl shadow-indigo-100 transition-all"
      >
        Наступне питання
      </button>
    </div>
  );
}

function ResultsDashboard({ xp, achievements, testResults, testFinished, onBack }: any) {
  const winner = testFinished 
    ? Object.entries(testResults as Record<string, number>).sort((a, b) => b[1] - a[1])[0][0]
    : null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 space-y-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Твій Прогрес</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border-b-8 border-r-8 border-slate-100 rounded-[32px] p-8 text-center space-y-4 shadow-sm">
          <div className="inline-flex bg-slate-50 p-6 rounded-3xl text-indigo-600 mb-2">
            <Trophy size={48} strokeWidth={2.5} />
          </div>
          <div className="space-y-1">
            <h3 className="text-5xl font-black text-slate-900 tracking-tighter italic">{xp} XP</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Досвід дослідника</p>
          </div>
          
          <div className="pt-4 space-y-2">
            <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <span>Рівень {Math.floor(xp/500) + 1}</span>
              <span>{500 - (xp % 500)} XP до апу</span>
            </div>
            <div className="h-2.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(xp % 500) / 5}%` }} />
            </div>
          </div>
        </div>

        {testFinished ? (
          <div className="bg-indigo-900 rounded-[32px] p-8 text-white flex flex-col items-center text-center shadow-2xl relative overflow-hidden group">
            <div className="w-24 h-24 bg-white/10 rounded-full mb-6 border-4 border-white/20 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110">
              <div className="text-5xl">🦁</div>
            </div>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">{(TEMPERAMENT_DESCRIPTIONS as any)[winner!].title}</h3>
            <p className="text-indigo-200 text-sm font-medium leading-tight mb-6">Ти маєте унікальний набір якостей!</p>
            <button onClick={onBack} className="w-full bg-white text-indigo-900 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all hover:bg-indigo-50 active:scale-95">Детальніше</button>
          </div>
        ) : (
          <div className="bg-slate-100 rounded-[32px] p-8 flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200">
            <ClipboardList size={48} className="text-slate-300 mb-4" />
            <h3 className="text-lg font-black text-slate-400 uppercase italic mb-4 leading-tight">Пройди тест на темперамент</h3>
            <button onClick={onBack} className="bg-white border-2 border-slate-200 text-slate-500 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-slate-400 transition-colors">Почати</button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Твої Досягнення</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {['🧠 Вчений', '⚡ Швидкий', '🎯 Точний', '🌟 Зірка', '🔥 Активний', '💎 Майстер'].map((b, i) => (
            <div key={i} className="bg-white border-b-4 border-r-4 border-slate-100 p-5 rounded-2xl flex flex-col items-center gap-3 transition-all hover:border-slate-200">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${i < achievements.length + 1 ? 'bg-indigo-50 grayscale-0 ring-4 ring-indigo-50 border-2 border-indigo-100 shadow-sm' : 'bg-slate-50 grayscale opacity-20'}`}>
                🏆
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest text-center italic ${i < achievements.length + 1 ? 'text-slate-800' : 'text-slate-300'}`}>
                {b.split(' ')[1]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

