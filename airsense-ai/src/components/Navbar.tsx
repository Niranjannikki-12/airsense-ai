import { Wind, Moon, Sun, LayoutDashboard, Map, TrendingUp, Heart, Bot, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ activeTab, setActiveTab, darkMode, toggleDarkMode }: NavbarProps) {
  const navItems = [
    { id: 'landing', label: 'Home', icon: HelpCircle },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Pollution Map', icon: Map },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'health', label: 'Health Recs', icon: Heart },
    { id: 'ai-assistant', label: 'AirSense AI', icon: Bot },
  ];

  return (
    <nav className="sticky top-4 z-50 mx-auto w-full max-w-7xl px-4">
      <div className="backdrop-blur-md bg-white/70 dark:bg-slate-900/75 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Badge */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => setActiveTab('landing')}
              id="nav-logo"
            >
              <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-all duration-300">
                <Wind className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <span className="font-sans font-bold text-lg tracking-tight text-slate-900 dark:text-white bg-clip-text">
                  AirSense <span className="text-cyan-500 dark:text-cyan-400">AI</span>
                </span>
                <p className="font-mono text-[9px] text-slate-400 leading-none">V2.5.0 ENGINE</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2" id="nav-tabs-container">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`tab-btn-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 transform ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/15 to-blue-500/15 dark:from-cyan-500/20 dark:to-blue-500/20 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <IconComponent className={`h-4 w-4 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle Button */}
              <button
                id="theme-toggler"
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all duration-300 shadow-inner"
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden border-t border-slate-200/30 dark:border-slate-800/30 px-2 py-1.5 flex justify-around items-center" id="mobile-tabs-container">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-tab-btn-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'text-cyan-600 dark:text-cyan-400 scale-105'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span className="text-[9px] font-medium tracking-tight">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

      </div>
    </nav>
  );
}
