import { useState, useEffect, useRef } from "react";
import { Play, Pause, Square, Trophy, Shield } from "lucide-react";

interface FocusModeProps {
  onAddFocusMinutes: (minutes: number) => void;
}

export default function FocusMode({ onAddFocusMinutes }: FocusModeProps) {
  // Preset options inside Minutes
  const TIMER_PRESETS = [1, 15, 25, 45, 60] as const;

  const [selectedDuration, setSelectedDuration] = useState<number>(25); // default 25 min
  const [timeLeft, setTimeLeft] = useState(25 * 60); // in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [streak, setStreak] = useState(3); // Mock starting streak of 3
  const [shieldCount, setShieldCount] = useState(12); // Blocked apps count

  // Audio configuration for focus triggers
  const audioContextRef = useRef<AudioContext | null>(null);

  // Interval reference
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Synchronize selected duration to timeLeft when NOT running
    if (!isRunning && !isPaused) {
      setTimeLeft(selectedDuration * 60);
    }
  }, [selectedDuration, isRunning, isPaused]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleCompleteFocus();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning]);

  // Play synthetic tone using Web Audio API
  const playBeepTone = (frequency = 440, duration = 0.15) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      osc.type = "sine";

      gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Synthesizer tone failed:", e);
    }
  };

  const handleStartTimer = () => {
    playBeepTone(523, 0.2); // C5 note
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePauseTimer = () => {
    playBeepTone(349, 0.25); // F4 note
    setIsRunning(false);
    setIsPaused(true);
  };

  const handleEndSession = () => {
    playBeepTone(261, 0.3); // C4 note
    const elapsedMinutes = Math.round((selectedDuration * 60 - timeLeft) / 60);
    if (elapsedMinutes > 0) {
      onAddFocusMinutes(elapsedMinutes);
    }
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(selectedDuration * 60);
  };

  const handleCompleteFocus = () => {
    playBeepTone(880, 0.4); // A5 triumph beep
    onAddFocusMinutes(selectedDuration);
    setStreak((prev) => prev + 1);
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(selectedDuration * 60);
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  // SVG Progress Arc Circle Circumference calculation: R = 150 (Radius). Circumference = 2 * PI * 150 = 942.4
  const totalDurationSeconds = selectedDuration * 60;
  const progressRatio = totalDurationSeconds > 0 ? timeLeft / totalDurationSeconds : 0;
  const pathCircumference = 942;
  const dashOffset = pathCircumference * (1 - progressRatio);

  return (
    <div className="w-full space-y-6 pt-4 pb-12 px-2 max-w-lg mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center animate-in fade-in duration-500">
      {/* Top status indicators */}
      <div className="flex flex-col items-center gap-4.5 mb-2 mt-2 w-full">
        {/* Streak active pill */}
        <div className="glass-card px-4 py-2 font-mono text-[10px] uppercase font-bold flex items-center gap-2 select-none border-[#bef264]/30">
          <Trophy className="w-3.5 h-3.5 text-[#bef264] animate-bounce" />
          <span className="text-white tracking-widest">{streak} DAY FOCUS STREAK 🔥</span>
        </div>

        {/* Shield Block alerts */}
        <div className="flex items-center gap-2 font-mono text-[9px] text-[#bef264]/60 uppercase tracking-[0.2em] font-bold">
          <Shield className="w-3.5 h-3.5 text-[#bef264]" />
          <span>Shield: {shieldCount} Distractions Blocked</span>
        </div>
      </div>

      {/* Primary Circular Countdown Ring Timer */}
      <div className="relative flex items-center justify-center my-6 group select-none">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center rounded-full timer-glow">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            {/* Inner background tracking circle */}
            <circle
              className="text-white/[0.03]"
              cx="50%"
              cy="50%"
              fill="transparent"
              r="46%"
              stroke="currentColor"
              strokeWidth="2"
            />
            {/* Dynamic visual indicator border ring */}
            <circle
              className="text-[#bef264] transition-all duration-1000 linear"
              cx="50%"
              cy="50%"
              fill="transparent"
              r="46%"
              stroke="currentColor"
              strokeDasharray={pathCircumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="square"
              strokeWidth="6"
              style={{
                filter: "drop-shadow(0 0 12px rgba(190, 242, 100, 0.4))",
                transition: isRunning ? "stroke-dashoffset 1s linear" : "stroke-dashoffset 0.3s ease",
              }}
            />
          </svg>

          {/* Clock timer reading texts */}
          <div className="flex flex-col items-center relative z-10">
            <span className="text-6xl sm:text-7xl font-sans text-white tracking-widest font-black leading-none uppercase">
              {formatTime(timeLeft)}
            </span>
            <span className="font-mono text-[8px] text-[#bef264] tracking-[0.3em] font-black uppercase mt-4 select-none">
              DEEP WORK FOCUS SESSION
            </span>
          </div>
        </div>
      </div>

      {/* Duration configuration buttons row when is NOT running */}
      {!isRunning && !isPaused && (
        <div className="space-y-3.5 w-full max-w-xs transition-opacity duration-300">
          <span className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">
            CHOOSE FOCUS SESSION DURATION (MINUTES)
          </span>
          <div className="flex justify-center gap-2">
            {TIMER_PRESETS.map((preset) => {
              const isSelected = selectedDuration === preset;
              return (
                <button
                  key={preset}
                  onClick={() => setSelectedDuration(preset)}
                  className={`px-3.5 py-2 border font-mono text-xs transition-all uppercase tracking-wider font-bold cursor-pointer rounded-lg ${
                    isSelected
                      ? "border-[#bef264] bg-[#bef264]/15 text-[#bef264]"
                      : "border-white/10 hover:border-white/20 text-white/45"
                  }`}
                >
                  {preset}m
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Control Actions Form */}
      <div className="flex gap-3 w-full max-w-xs pt-4">
        {isRunning ? (
          <button
            onClick={handlePauseTimer}
            className="glass-card flex-1 py-3.5 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white/12 transition-all cursor-pointer active-scale rounded-xl"
          >
            <Pause className="w-4 h-4 text-[#bef264]" />
            <span>Pause Timer</span>
          </button>
        ) : (
          <button
            onClick={handleStartTimer}
            className="bg-[#bef264] text-black hover:bg-[#bef264]/90 flex-1 py-3.5 font-mono text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer active-scale rounded-xl"
          >
            <Play className="w-4 h-4 fill-black text-black" />
            <span>Start focus</span>
          </button>
        )}

        {(isRunning || isPaused) && (
          <button
            onClick={handleEndSession}
            className="flex-grow bg-white/5 border border-white/10 hover:border-[#bef264]/20 hover:text-white text-white/50 py-3.5 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer active-scale rounded-xl"
          >
            <Square className="w-4 h-4" />
            <span>End session</span>
          </button>
        )}
      </div>

      {/* AI Copilot Advice Pill */}
      <div className="mt-8 transition-all duration-300">
        <div className="glass-card px-4 py-3 flex items-center gap-2.5 border-[#bef264]/20 bg-[#bef264]/5 rounded-xl">
          <div className="w-1.5 h-1.5 rounded-full bg-[#bef264] animate-pulse" />
          <span className="text-white/80 text-[11px] font-sans leading-none italic font-medium">
            Copilot suggests: Take a 5-minute break and stretch after completion.
          </span>
        </div>
      </div>
    </div>
  );
}
