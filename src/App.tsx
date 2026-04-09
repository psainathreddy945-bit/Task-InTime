import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  ArrowUpDown, 
  Edit3, 
  X, 
  Check,
  LayoutList,
  CheckCircle,
  Search,
  Calendar,
  Tag,
  Moon,
  Sun,
  LogOut,
  Download,
  Upload,
  User,
  Lock,
  ChevronRight,
  Clock,
  ChevronDown,
  Timer,
  Trophy,
  PartyPopper
} from 'lucide-react';
import { Task, Priority, FilterType, Category } from './types';
import { PRIORITY_ORDER, PRIORITY_COLORS, PRIORITY_DOTS, CATEGORY_COLORS, CATEGORIES } from './constants';
import confetti from 'canvas-confetti';

// --- Components ---

function StatCard({ label, value, color, icon: Icon }: { label: string, value: number, color: string, icon: any }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-sm">
      <div className={`p-2 rounded-xl ${color.replace('text-', 'bg-').replace('600', '100')} ${color} dark:bg-opacity-10`}>
        <Icon size={20} />
      </div>
      <div className="flex flex-col">
        <span className={`text-xl font-bold dark:text-white`}>{value}</span>
        <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400">{label}</span>
      </div>
    </div>
  );
}

interface CustomSelectProps<T> {
  value: T;
  onChange: (value: T) => void;
  options: T[];
  icon: any;
  label: string;
}

function CustomSelect<T extends string>({ value, onChange, options, icon: Icon, label }: CustomSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all min-w-[140px] justify-between"
      >
        <div className="flex items-center gap-2">
          <Icon size={16} className="text-slate-400" />
          <span className="text-sm font-semibold dark:text-white">{value}</span>
        </div>
        <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 5, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute z-20 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-950/30 ${
                  value === option ? 'text-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LoginPage({ onLogin }: { onLogin: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800"
      >
        <div className="text-center mb-8">
          <div className="bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200 dark:shadow-none">
            <LayoutList size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome Back</h1>
          <p className="text-slate-500 dark:text-slate-400">Sign in to manage your smart tasks</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-200 dark:shadow-none active:scale-[0.98] mt-2"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Don't have an account? <button className="text-indigo-600 font-semibold hover:underline">Create one</button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<string | null>(() => localStorage.getItem('smart-tasks-user'));
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('smart-tasks-theme') === 'dark');
  
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('smart-tasks-data');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [taskInput, setTaskInput] = useState('');
  const [priorityInput, setPriorityInput] = useState<Priority>('Medium');
  const [categoryInput, setCategoryInput] = useState<Category>('Work');
  const [dueDateInput, setDueDateInput] = useState('');
  const [dueTimeInput, setDueTimeInput] = useState('');
  const [notesInput, setNotesInput] = useState('');
  const [estimatedMinutesInput, setEstimatedMinutesInput] = useState<number | ''>('');
  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem('smart-tasks-points');
    return saved ? parseInt(saved) : 0;
  });
  const [showSurprise, setShowSurprise] = useState(false);
  const [activeAlarms, setActiveAlarms] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const alarmAudioRef = React.useRef<HTMLAudioElement | null>(null);

  // Initialize audio on mount
  useEffect(() => {
    alarmAudioRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
    alarmAudioRef.current.loop = true;
    
    return () => {
      if (alarmAudioRef.current) {
        alarmAudioRef.current.pause();
        alarmAudioRef.current = null;
      }
    };
  }, []);

  // Control audio playback based on active alarms
  useEffect(() => {
    if (activeAlarms.length > 0) {
      alarmAudioRef.current?.play().catch(e => {
        console.log('Audio play blocked by browser. User interaction required.', e);
      });
    } else {
      alarmAudioRef.current?.pause();
      if (alarmAudioRef.current) alarmAudioRef.current.currentTime = 0;
    }
  }, [activeAlarms]);
  const [filter, setFilter] = useState<FilterType>('All');
  const [sortByPriority, setSortByPriority] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  // Persist user & theme
  useEffect(() => {
    if (user) localStorage.setItem('smart-tasks-user', user);
    else localStorage.removeItem('smart-tasks-user');
  }, [user]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('smart-tasks-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('smart-tasks-theme', 'light');
    }
  }, [isDarkMode]);

  // Persist tasks
  useEffect(() => {
    localStorage.setItem('smart-tasks-data', JSON.stringify(tasks));
  }, [tasks]);

  // Persist points
  useEffect(() => {
    localStorage.setItem('smart-tasks-points', points.toString());
  }, [points]);

  // Alarm Logic
  useEffect(() => {
    const alarmInterval = setInterval(() => {
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
      const currentDate = String(now.getDate()).padStart(2, '0');
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      
      const todayStr = `${currentYear}-${currentMonth}-${currentDate}`;
      const timeStr = `${currentHours}:${currentMinutes}`;

      const dueTasks = tasks.filter(task => 
        !task.completed && 
        !task.alarmDismissed &&
        task.dueDate === todayStr && 
        task.dueTime === timeStr
      );

      if (dueTasks.length > 0) {
        setActiveAlarms(prev => {
          const newAlarms = dueTasks.filter(dt => !prev.some(pa => pa.id === dt.id));
          return [...prev, ...newAlarms];
        });
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(alarmInterval);
  }, [tasks]);

  const dismissAlarm = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, alarmDismissed: true } : t));
    setActiveAlarms(prev => prev.filter(a => a.id !== id));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      name: taskInput.trim(),
      priority: priorityInput,
      category: categoryInput,
      completed: false,
      createdAt: Date.now(),
      dueDate: dueDateInput || undefined,
      dueTime: dueTimeInput || undefined,
      alarmDismissed: false,
      notes: notesInput.trim() || undefined,
      estimatedMinutes: estimatedMinutesInput || undefined,
      subtasks: [],
    };

    setTasks([newTask, ...tasks]);
    setTaskInput('');
    setDueDateInput('');
    setDueTimeInput('');
    setNotesInput('');
    setEstimatedMinutesInput('');
  };

  const addSubtask = (taskId: string, name: string) => {
    if (!name.trim()) return;
    setTasks(prev => prev.map(t => t.id === taskId ? {
      ...t,
      subtasks: [...(t.subtasks || []), { id: crypto.randomUUID(), name: name.trim(), completed: false }]
    } : t));
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? {
      ...t,
      subtasks: t.subtasks?.map(st => st.id === subtaskId ? { ...st, completed: !st.completed } : st)
    } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newCompleted = !t.completed;
        if (newCompleted) {
          // Award points: High=15, Medium=10, Low=5
          const award = t.priority === 'High' ? 15 : t.priority === 'Medium' ? 10 : 5;
          setPoints(prevPoints => {
            const newPoints = prevPoints + award;
            if (newPoints >= 50 && prevPoints < 50) {
              setShowSurprise(true);
              confetti({
                particleCount: 200,
                spread: 100,
                origin: { y: 0.5 },
                colors: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6']
              });
            }
            return newPoints;
          });

          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#4f46e5', '#10b981', '#f59e0b']
          });
        } else {
          // Deduct points if uncompleting
          const deduct = t.priority === 'High' ? 15 : t.priority === 'Medium' ? 10 : 5;
          setPoints(prevPoints => Math.max(0, prevPoints - deduct));
        }
        return { ...t, completed: newCompleted };
      }
      return t;
    }));
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditValue(task.name);
  };

  const saveEdit = (id: string) => {
    if (!editValue.trim()) return;
    setTasks(tasks.map(t => t.id === id ? { ...t, name: editValue.trim() } : t));
    setEditingId(null);
  };

  const exportTasks = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasks));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "smart_tasks_export.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const importTasks = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          setTasks(imported);
        }
      } catch (err) {
        console.error("Failed to import tasks", err);
      }
    };
    reader.readAsText(file);
  };

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Search
    if (searchQuery) {
      result = result.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    // Filter
    if (filter === 'Completed') {
      result = result.filter(t => t.completed);
    } else if (filter === 'High' || filter === 'Medium' || filter === 'Low') {
      result = result.filter(t => t.priority === filter);
    } else if (filter !== 'All') {
      result = result.filter(t => t.category === filter);
    }

    // Sort
    if (sortByPriority) {
      result.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      });
    } else {
      result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [tasks, filter, sortByPriority, searchQuery]);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    progress: tasks.length > 0 ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0
  };

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-100 selection:text-indigo-700 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        
        {/* Top Navbar */}
        <nav className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200 dark:shadow-none">
              <LayoutList size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight hidden sm:block">Smart Task</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

            <div className="flex items-center gap-3 pl-2">
              <div className="hidden md:block text-right">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate max-w-[120px]">{user}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Free Plan</p>
              </div>
              <button 
                onClick={() => setUser(null)}
                className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-all"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Stats & Actions */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard label="Total" value={stats.total} color="text-indigo-600" icon={LayoutList} />
              <StatCard label="Pending" value={stats.pending} color="text-amber-600" icon={Clock} />
              <StatCard label="Done" value={stats.completed} color="text-emerald-600" icon={CheckCircle2} />
              <StatCard label="Points" value={points} color="text-amber-500" icon={Trophy} />
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xl font-bold dark:text-white">{stats.progress}%</span>
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400">Progress</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.progress}%` }}
                    className="bg-indigo-600 h-full rounded-full"
                  />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xl font-bold dark:text-white">{Math.min(100, Math.round((points / 50) * 100))}%</span>
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400">Target (50)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (points / 50) * 100)}%` }}
                    className="bg-amber-500 h-full rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={exportTasks}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Download size={18} className="text-indigo-600" />
                    <span className="text-sm font-medium">Export Data</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </button>
                <label className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Upload size={18} className="text-indigo-600" />
                    <span className="text-sm font-medium">Import Data</span>
                  </div>
                  <input type="file" accept=".json" onChange={importTasks} className="hidden" />
                  <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </label>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Filters</h3>
              <div className="flex flex-wrap gap-2">
                {(['All', 'High', 'Medium', 'Low', 'Completed', ...CATEGORIES] as FilterType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      filter === f 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100 dark:shadow-none' 
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Task Input & List */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Input Section */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800"
            >
              <form onSubmit={addTask} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="What's your next big goal?"
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    className="w-full pl-4 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all text-lg font-medium"
                  />
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                  <CustomSelect
                    value={priorityInput}
                    onChange={setPriorityInput}
                    options={['High', 'Medium', 'Low'] as Priority[]}
                    icon={ArrowUpDown}
                    label="Priority"
                  />

                  <CustomSelect
                    value={categoryInput}
                    onChange={setCategoryInput}
                    options={CATEGORIES}
                    icon={Tag}
                    label="Category"
                  />

                  <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                    <Calendar size={16} className="text-slate-400" />
                    <input
                      type="date"
                      value={dueDateInput}
                      onChange={(e) => setDueDateInput(e.target.value)}
                      className="bg-transparent text-sm font-semibold focus:outline-none cursor-pointer dark:text-white"
                    />
                  </div>

                  <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                    <Clock size={16} className="text-slate-400" />
                    <input
                      type="time"
                      value={dueTimeInput}
                      onChange={(e) => setDueTimeInput(e.target.value)}
                      className="bg-transparent text-sm font-semibold focus:outline-none cursor-pointer dark:text-white"
                    />
                  </div>

                  <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                    <Timer size={16} className="text-slate-400" />
                    <input
                      type="number"
                      placeholder="Mins"
                      value={estimatedMinutesInput}
                      onChange={(e) => setEstimatedMinutesInput(e.target.value ? parseInt(e.target.value) : '')}
                      className="bg-transparent text-sm font-semibold focus:outline-none w-16 dark:text-white"
                    />
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    placeholder="Add notes or details..."
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all text-sm resize-none"
                  />
                </div>

                <div className="flex items-center">
                  <button
                    type="submit"
                    disabled={!taskInput.trim()}
                    className="ml-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-indigo-200 dark:shadow-none active:scale-95"
                  >
                    <Plus size={20} />
                    <span>Create Task</span>
                  </button>
                </div>
              </form>
            </motion.section>

            {/* Search & Sort Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all shadow-sm"
                />
              </div>
              <button
                onClick={() => setSortByPriority(!sortByPriority)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all border shadow-sm w-full sm:w-auto justify-center ${
                  sortByPriority 
                    ? 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <ArrowUpDown size={16} />
                {sortByPriority ? 'Priority Sort' : 'Newest First'}
              </button>
            </div>

            {/* Task List */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`group bg-white dark:bg-slate-900 p-5 rounded-3xl border transition-all flex items-center gap-5 ${
                        task.completed 
                          ? 'border-slate-100 dark:border-slate-900 opacity-60' 
                          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900 hover:shadow-xl hover:shadow-indigo-500/5 dark:hover:shadow-none'
                      }`}
                    >
                      <button 
                        onClick={() => toggleComplete(task.id)}
                        className={`shrink-0 transition-all transform active:scale-90 ${
                          task.completed ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-700 hover:text-indigo-500'
                        }`}
                      >
                        {task.completed ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                      </button>

                      <div className="flex-1 min-w-0">
                        {editingId === task.id ? (
                          <div className="flex items-center gap-2">
                            <input
                              autoFocus
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && saveEdit(task.id)}
                              className="w-full bg-slate-50 dark:bg-slate-800 border border-indigo-200 dark:border-indigo-900 rounded-xl px-3 py-2 focus:outline-none dark:text-white"
                            />
                            <button onClick={() => saveEdit(task.id)} className="text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 p-2 rounded-xl">
                              <Check size={20} />
                            </button>
                            <button onClick={() => setEditingId(null)} className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 p-2 rounded-xl">
                              <X size={20} />
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`text-lg font-bold truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                                {task.name}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${PRIORITY_COLORS[task.priority]}`}>
                                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${PRIORITY_DOTS[task.priority]}`} />
                                {task.priority}
                              </span>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${CATEGORY_COLORS[task.category]}`}>
                                {task.category}
                              </span>
                              {task.dueDate && (
                                <span className="inline-flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  <Calendar size={12} className="mr-1" />
                                  {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                              )}
                              {task.dueTime && (
                                <span className="inline-flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  <Clock size={12} className="mr-1" />
                                  {task.dueTime}
                                </span>
                              )}
                              {task.estimatedMinutes && (
                                <span className="inline-flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  <Timer size={12} className="mr-1" />
                                  {task.estimatedMinutes}m
                                </span>
                              )}
                            </div>
                            
                            {task.notes && (
                              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 italic">
                                "{task.notes}"
                              </p>
                            )}

                            {/* Subtasks Section */}
                            <div className="mt-4 space-y-2">
                              {task.subtasks?.map(st => (
                                <div key={st.id} className="flex items-center gap-2 group/sub">
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); toggleSubtask(task.id, st.id); }}
                                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                      st.completed ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-300 dark:border-slate-600'
                                    }`}
                                  >
                                    {st.completed && <Check size={10} strokeWidth={4} />}
                                  </button>
                                  <span className={`text-xs ${st.completed ? 'text-slate-400 line-through' : 'text-slate-600 dark:text-slate-300'}`}>
                                    {st.name}
                                  </span>
                                </div>
                              ))}
                              
                              <div className="flex items-center gap-2 mt-2">
                                <input 
                                  type="text"
                                  placeholder="Add subtask..."
                                  className="bg-transparent text-xs border-b border-slate-200 dark:border-slate-700 focus:border-indigo-500 outline-none py-1 w-full dark:text-white"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      addSubtask(task.id, (e.target as HTMLInputElement).value);
                                      (e.target as HTMLInputElement).value = '';
                                    }
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {!task.completed && (
                          <button 
                            onClick={() => startEdit(task)}
                            className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-xl transition-all"
                            title="Edit task"
                          >
                            <Edit3 size={20} />
                          </button>
                        )}
                        <button 
                          onClick={() => deleteTask(task.id)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all"
                          title="Delete task"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-24 text-center"
                  >
                    <div className="bg-slate-100 dark:bg-slate-900 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300 dark:text-slate-700">
                      <CheckCircle size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">No tasks found</h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Try adjusting your filters or search query.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-slate-200 dark:border-slate-800 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-indigo-600/10 p-1.5 rounded-lg">
              <LayoutList size={16} className="text-indigo-600" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">Smart Task</span>
          </div>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">© 2026 Smart Task Prioritization App. All rights reserved.</p>
        </footer>
      </div>

      {/* Alarm Modal */}
      <AnimatePresence>
        {activeAlarms.length > 0 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 w-full max-w-sm p-8 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-center"
            >
              <div className="bg-rose-100 dark:bg-rose-950/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-600 animate-bounce">
                <Clock size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Task Reminder!</h2>
              <div className="space-y-4 mb-8">
                {activeAlarms.map(alarm => (
                  <div key={alarm.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{alarm.name}</p>
                    <p className="text-sm text-slate-500">{alarm.dueTime}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => activeAlarms.forEach(a => dismissAlarm(a.id))}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-none active:scale-95"
              >
                Dismiss Alarm
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Surprise Modal */}
      <AnimatePresence>
        {showSurprise && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-slate-900/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
              className="bg-white dark:bg-slate-900 w-full max-w-md p-10 rounded-[40px] shadow-2xl border-4 border-amber-400 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />
              
              <div className="bg-amber-100 dark:bg-amber-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-amber-500 shadow-inner">
                <Trophy size={56} />
              </div>
              
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
                GOAL REACHED! 🏆
              </h2>
              
              <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg leading-relaxed">
                Incredible work! You've reached <span className="font-bold text-amber-500">50 points</span>. 
                You are officially a <span className="font-bold text-indigo-600">Master of Productivity</span>!
              </p>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setShowSurprise(false)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-amber-200 dark:shadow-none active:scale-95 flex items-center justify-center gap-2"
                >
                  <PartyPopper size={24} />
                  KEEP GOING!
                </button>
                <button 
                  onClick={() => {
                    setPoints(0);
                    setShowSurprise(false);
                  }}
                  className="text-slate-400 text-xs font-bold hover:text-slate-600 transition-colors uppercase tracking-widest"
                >
                  Reset Points & Start Over
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
