interface BottomNavBarProps {
  currentTab: string;
  onTabChange: (tab: 'dashboard' | 'schedule' | 'insights' | 'focus') => void;
}

export default function BottomNavBar({ currentTab, onTabChange }: BottomNavBarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'schedule', label: 'Schedule', icon: 'calendar_today' },
    { id: 'insights', label: 'Insights', icon: 'analytics' },
    { id: 'focus', label: 'Focus', icon: 'hourglass_empty' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur-[20px] border-t border-white/10 shadow-[0_-5px_25px_rgba(0,0,0,0.6)] flex justify-around items-center h-20 px-2 pb-safe">
      {navItems.map((item) => {
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 active-scale py-1 flex-1 text-center rounded-lg cursor-pointer relative ${
              isActive
                ? "text-[#bef264] bg-white/5 font-semibold"
                : "text-white/40 hover:text-white"
            }`}
          >
            <span
              className={`material-symbols-outlined text-[20px] transition-transform duration-300 ${
                isActive ? "material-symbols-filled scale-105 text-[#bef264]" : "scale-100"
              }`}
            >
              {item.icon}
            </span>
            <span className="font-mono text-[9px] mt-1 uppercase tracking-widest font-bold">
              {item.label}
            </span>
            {isActive && (
              <span className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-10 h-[2px] bg-[#bef264]" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
