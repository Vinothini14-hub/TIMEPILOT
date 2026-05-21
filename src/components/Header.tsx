import { Bell } from "lucide-react";
import { PilotProfile } from "../types";

interface HeaderProps {
  profile: PilotProfile;
  notifications: string[];
  onClearNotifications: () => void;
  onOpenNotifications: () => void;
  showNotificationsMenu: boolean;
}

export default function Header({
  profile,
  notifications,
  onClearNotifications,
  onOpenNotifications,
  showNotificationsMenu,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-[20px] border-b border-white/10 flex items-center justify-between px-4 sm:px-8 h-16">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#bef264]/30 flex items-center justify-center bg-[#1a1a1a]">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="text-[#bef264] font-mono text-xs font-bold uppercase">
              {profile.name.slice(0, 2)}
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#bef264] text-xl font-bold">
              explore
            </span>
            <span className="text-lg font-bold tracking-tighter uppercase text-white">
              TimePilot
            </span>
          </div>
        </div>
      </div>

      <div className="relative">
        <button
          onClick={onOpenNotifications}
          className="active-scale hover:bg-white/10 transition-all p-2 w-10 h-10 border border-white/15 bg-white/[0.02] flex items-center justify-center relative cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4 text-[#bef264]" />
          {notifications.length > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#bef264] animate-ping" />
          )}
          {notifications.length > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#bef264]" />
          )}
        </button>

        {showNotificationsMenu && (
          <div className="absolute right-0 mt-3 w-80 glass-card p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-white/15 mb-2">
              <span className="text-xs font-mono tracking-[0.3em] text-[#bef264] uppercase font-bold">
                ALERTS
              </span>
              {notifications.length > 0 && (
                <button
                   onClick={onClearNotifications}
                   className="text-[10px] text-white/50 hover:text-[#bef264] underline font-mono cursor-pointer"
                >
                  DISMISS ALL
                </button>
              )}
            </div>
            {notifications.length === 0 ? (
              <p className="text-xs text-white/40 py-4 text-center font-mono">
                No new alerts.
              </p>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {notifications.map((msg, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-white/[0.01] border border-white/10 text-xs text-white/80 flex items-start gap-2"
                  >
                    <span className="material-symbols-outlined text-[14px] text-[#bef264] mt-0.5">
                      electric_bolt
                    </span>
                    <span>{msg}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
