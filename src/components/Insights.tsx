import { useState } from "react";
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb } from "lucide-react";
import { TimeSaver, Task } from "../types";

interface InsightsProps {
  tasks: Task[];
  onGenerateReport: () => Promise<{ report: string; deepWorkHours: string; flowStatePercent: string }>;
}

const DEFAULT_TIME_SAVERS: TimeSaver[] = [
  {
    id: "ts-1",
    title: "Batch Slack Notifications",
    suggested: "Suggested: 11:00 AM & 4:00 PM",
    savedText: "45m saved",
    savedPercent: 45,
    iconName: "notifications_paused",
  },
  {
    id: "ts-2",
    title: "Limit Social Browsing",
    suggested: "Suggested: 15-min cap on Chrome",
    savedText: "1.2h saved",
    savedPercent: 65,
    iconName: "timer",
  },
  {
    id: "ts-3",
    title: "Optimize Meeting Prep",
    suggested: "Suggested: Use AI summaries for Syncs",
    savedText: "30m saved",
    savedPercent: 30,
    iconName: "event_note",
  },
];

export default function Insights({ tasks, onGenerateReport }: InsightsProps) {
  // Report Statistics
  const [reportText, setReportText] = useState(
    "You've maintained a 70% efficiency rate this week, peaking on Tuesday during your deep work block. However, Slack usage increased by 12% in the afternoons. Scheduling focused intervals after lunch could recover 4.5 hours of weekly flow."
  );
  const [deepWorkHours, setDeepWorkHours] = useState("24.5h");
  const [flowStatePercent, setFlowStatePercent] = useState("82%");
  const [isGenerating, setIsGenerating] = useState(false);

  // Time Savers Stateful List
  const [timeSavers, setTimeSavers] = useState<TimeSaver[]>(DEFAULT_TIME_SAVERS);
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const triggerReportRegenerator = async () => {
    setIsGenerating(true);
    try {
      const response = await onGenerateReport();
      setReportText(response.report);
      setDeepWorkHours(response.deepWorkHours);
      setFlowStatePercent(response.flowStatePercent);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplySaver = (id: string) => {
    setTimeSavers((prev) => prev.filter((item) => item.id !== id));
  };

  // Weekly bar hours values
  const WEEKLY_HOURS = [
    { label: "M", hours: 4.8, active: false, percent: "60%" },
    { label: "T", hours: 7.2, active: false, percent: "90%" },
    { label: "W", hours: 6.0, active: false, percent: "75%" },
    { label: "T", hours: 8.0, active: true, percent: "100%" }, // Peak day
    { label: "F", hours: 6.4, active: false, percent: "80%" },
    { label: "S", hours: 2.1, active: false, percent: "30%" },
    { label: "S", hours: 1.5, active: false, percent: "20%" },
  ];

  return (
    <div className="w-full space-y-6 pt-4 pb-12 px-2 max-w-lg mx-auto animate-in fade-in duration-500">
      {/* Header section */}
      <section className="border-b border-white/10 pb-5">
        <p className="font-mono text-[9px] text-[#bef264] uppercase tracking-[0.3em] mb-1 font-bold">
          PERFORMANCE SUMMARY
        </p>
        <h1 className="text-3xl font-black font-sans uppercase tracking-tighter text-white">
          Productivity Insights
        </h1>
      </section>

      {/* AI Summary Insights Panel */}
      <div className="glass-card rounded-xl p-5 relative overflow-hidden border border-white/10 bg-[#111111]/85">
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#bef264]/10 border border-[#bef264]/30">
            <span className="material-symbols-outlined text-[12px] text-[#bef264] material-symbols-filled animate-pulse">
              bolt
            </span>
            <span className="font-mono text-[8px] text-[#bef264] font-bold uppercase tracking-widest">
              AI ASSISTANT
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2 max-w-[80%]">
            <h2 className="text-sm font-bold text-[#bef264] font-sans uppercase tracking-wider">Your Performance Report</h2>
            {isGenerating ? (
              <div className="py-2 flex items-center gap-2">
                <div className="w-3.5 h-3.5 border-2 border-[#bef264] border-t-transparent rounded-full animate-spin" />
                <span className="font-mono text-[10px] text-white/40">Evaluating your productivity data...</span>
              </div>
            ) : (
              <p className="text-xs text-white/80 leading-relaxed font-sans">{reportText}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-white/[0.02] border border-white/5 text-center rounded-lg">
              <div className="font-mono text-[9px] text-white/40 uppercase tracking-widest mb-0.5">
                DEEP WORK
              </div>
              <div className="text-base font-bold text-[#bef264] font-sans">{deepWorkHours}</div>
            </div>
            <div className="p-3 bg-white/[0.02] border border-white/5 text-center rounded-lg">
              <div className="font-mono text-[9px] text-white/40 uppercase tracking-widest mb-0.5">
                FLOW STATE
              </div>
              <div className="text-base font-bold text-white font-sans">{flowStatePercent}</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/5 pt-3">
            <span className="text-[9px] text-white/35 font-mono uppercase tracking-widest">AI ADVISORY SYSTEM</span>
            <button
              onClick={triggerReportRegenerator}
              disabled={isGenerating}
              className="text-[10px] font-mono font-bold text-white/50 hover:text-[#bef264] underline cursor-pointer"
            >
              [ RE-RUN WEEKLY ANALYSIS ]
            </button>
          </div>
        </div>
      </div>

      {/* Pie Chart: Productive vs Unproductive */}
      <div className="glass-card rounded-xl p-5 flex flex-col items-center justify-between min-h-[280px]">
        <div className="w-full flex justify-between items-center mb-4">
          <h3 className="font-mono text-[9px] text-white/40 font-bold uppercase tracking-widest">
            TIME DISTRIBUTION
          </h3>
          <span className="material-symbols-outlined text-white/45 text-base">pie_chart</span>
        </div>

        {/* Dynamic High Fidelity SVG Pie Ring */}
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            {/* Background Circle */}
            <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
            {/* Productive Arc (70%): Stroke-dasharray "70 30" */}
            <circle
              className="text-[#bef264] hover:opacity-90 transition-opacity"
              cx="18"
              cy="18"
              fill="transparent"
              r="15.9"
              stroke="currentColor"
              strokeDasharray="70 30"
              strokeDashoffset="0"
              strokeWidth="4.5"
              style={{ filter: "drop-shadow(0 0 4px rgba(190, 242, 100, 0.4))" }}
            />
            {/* Unproductive Arc (30%): starts offset of preceding */}
            <circle
              className="text-white/20"
              cx="18"
              cy="18"
              fill="transparent"
              r="15.9"
              stroke="currentColor"
              strokeDasharray="30 70"
              strokeDashoffset="-70"
              strokeWidth="3"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-black font-sans text-white">70%</span>
            <span className="font-mono text-[9px] text-[#bef264] uppercase tracking-widest font-black mt-1">
              Focus
            </span>
          </div>
        </div>

        <div className="w-full grid grid-cols-2 gap-3 mt-6">
          <div className="flex items-center gap-2 border border-white/5 p-3 rounded-lg bg-[#111111]/30">
            <span className="w-2 h-2 rounded-full bg-[#bef264]" />
            <div className="flex flex-col">
              <span className="font-mono text-[9px] text-white font-bold uppercase">PRODUCTIVE</span>
              <span className="text-[9px] text-white/40 font-mono">Focused work (70%)</span>
            </div>
          </div>
          <div className="flex items-center gap-2 border border-white/5 p-3 rounded-lg bg-[#111111]/30">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <div className="flex flex-col">
              <span className="font-mono text-[9px] text-white/60 font-bold uppercase">DISTRACTED</span>
              <span className="text-[9px] text-white/40 font-mono">Other tasks (30%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart: Weekly Productivity Trend */}
      <div className="glass-card rounded-xl p-5 flex flex-col justify-between min-h-[280px]">
        <div className="w-full flex justify-between items-center mb-6">
          <h3 className="font-mono text-[9px] text-white/40 font-bold uppercase tracking-widest">
            WEEKLY WORKLOAD HOURS
          </h3>
          <span className="material-symbols-outlined text-white/45 text-base">monitoring</span>
        </div>

        {/* Hover interaction value indicator */}
        {hoveredDay && (
          <div className="text-center font-mono text-[10px] text-[#bef264] border border-[#bef264]/20 bg-[#bef264]/5 rounded-lg py-1 mb-2 animate-in fade-in duration-200">
            {hoveredDay}
          </div>
        )}

        <div className="flex-1 flex items-end justify-between gap-2.5 px-1">
          {WEEKLY_HOURS.map((day, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center flex-1 group animate-in slide-in-from-bottom-2"
              onMouseEnter={() => setHoveredDay(`${day.label} - ${day.hours.toFixed(1)} Focus Hours`)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              {/* Column background */}
              <div className="w-full bg-white/[0.02] rounded-lg relative h-28 overflow-hidden transition-all duration-300 group-hover:bg-white/[0.06] cursor-pointer">
                <div
                  className={`absolute bottom-0 w-full rounded-t-sm transition-all duration-1000 ${
                    day.active
                      ? "bg-[#bef264] drop-shadow-[0_-2px_6px_rgba(190,242,100,0.5)]"
                      : "bg-[#bef264]/40 group-hover:bg-[#bef264]/60"
                  }`}
                  style={{ height: day.percent }}
                />
              </div>
              <span
                className={`mt-2 font-mono text-[10px] ${
                  day.active ? "text-[#bef264] font-bold" : "text-white/40"
                }`}
              >
                {day.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-sans font-bold text-white">+14%</span>
            <span className="font-sans text-white/40">vs last week</span>
          </div>
          <div className="flex items-center gap-1 bg-[#bef264]/10 text-[#bef264] border border-[#bef264]/20 rounded-full px-2.5 py-1">
            <TrendingUp className="w-3 h-3 text-[#bef264]" />
            <span className="font-mono text-[8px] font-bold uppercase tracking-wider">HIGH FOCUS</span>
          </div>
        </div>
      </div>

      {/* Stateful Distraction Analysis lists */}
      <section className="glass-card rounded-xl p-5 space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="font-mono text-[9px] text-white/40 font-bold uppercase tracking-widest">
            RECOMMENDED IMPROVEMENTS
          </h3>
          <div className="flex items-center gap-1 text-[#bef264]">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest">4.5 Hours Potentially Saved</span>
          </div>
        </div>

        <div className="space-y-4">
          {timeSavers.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-[#bef264]/25 text-center font-mono text-[10px] text-[#bef264]">
              Great job! All productivity recommendations implemented successfully.
            </div>
          ) : (
            timeSavers.map((saver) => (
              <div key={saver.id} className="flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-lg bg-[#bef264]/10 border border-[#bef264]/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#bef264] text-base font-bold">
                    {saver.iconName}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold font-sans text-white truncate uppercase tracking-wide">
                        {saver.title}
                      </h4>
                      <p className="text-[10px] text-white/40 font-mono mt-0.5">
                        {saver.suggested}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-mono text-[#bef264] font-bold">
                        {saver.savedText}
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-2.5 h-[3px] bg-white/[0.04] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#bef264] to-white rounded-full transition-all duration-1000"
                      style={{ width: `${saver.savedPercent}%` }}
                    />
                  </div>

                  <div className="mt-2.5 flex justify-end">
                    <button
                      onClick={() => handleApplySaver(saver.id)}
                      className="text-[9px] font-mono text-white/40 hover:text-[#bef264] border border-white/10 hover:border-white/30 rounded px-2.5 py-1 uppercase tracking-wider font-bold cursor-pointer"
                    >
                      [ ADOPT RECOMMENDATION ]
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
