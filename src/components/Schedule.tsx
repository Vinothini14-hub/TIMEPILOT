import React, { useState } from "react";
import { Sparkles, Plus, Clock, Copy, Lock, Settings2, RotateCcw } from "lucide-react";
import { ScheduleItem, Task } from "../types";

interface ScheduleProps {
  scheduleItems: ScheduleItem[];
  tasks: Task[];
  onAddScheduleItem: (item: Omit<ScheduleItem, "id">) => void;
  onClearSchedule: () => void;
  onOptimizeSchedule: (preference: string) => Promise<{ items: ScheduleItem[]; insight: string }>;
  onUpdateScheduleList: (items: ScheduleItem[]) => void;
}

export default function Schedule({
  scheduleItems,
  tasks,
  onAddScheduleItem,
  onClearSchedule,
  onOptimizeSchedule,
  onUpdateScheduleList,
}: ScheduleProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:30");
  const [type, setType] = useState<"deep-work" | "meeting" | "break">("deep-work");
  const [details, setDetails] = useState("");
  const [duration, setDuration] = useState(45);
  const [pomodoros, setPomodoros] = useState(2);
  const [attendees, setAttendees] = useState(1);

  // AI Optimization modal state
  const [showOptimizeModal, setShowOptimizeModal] = useState(false);
  const [customPreference, setCustomPreference] = useState("");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationInsight, setOptimizationInsight] = useState<string | null>(null);

  // Review Draft Panel State
  const [showReviewDraft, setShowReviewDraft] = useState(false);
  const [draftContent, setDraftContent] = useState(
    "Hi team,\n\nFollowing up on our Sync Strategy Board, here is the immediate schedule we outlined today. Let me know if you have any questions.\n\nBest,\nTimePilot"
  );
  const [isCopied, setIsCopied] = useState(false);

  // Sort schedule items by time
  const sortedItems = [...scheduleItems].sort((a, b) => a.time.localeCompare(b.time));

  const handleInsertEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !time.trim()) return;

    onAddScheduleItem({
      title: title.trim(),
      time: time.trim(),
      type,
      details: details.trim() || undefined,
      durationMinutes: Number(duration) || 30,
      pomodoros: type === "deep-work" ? Number(pomodoros) : undefined,
      attendeesCount: type === "meeting" ? Number(attendees) : undefined,
      locked: type === "deep-work" ? true : undefined,
    });

    // Reset Form
    setTitle("");
    setDetails("");
    setShowAddForm(false);
  };

  const handleAIRequest = async () => {
    setIsOptimizing(true);
    setOptimizationInsight(null);
    try {
      const response = await onOptimizeSchedule(customPreference.trim());
      onUpdateScheduleList(response.items);
      setOptimizationInsight(response.insight);
      setShowOptimizeModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(draftContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="w-full space-y-6 pt-4 pb-12 px-2 max-w-lg mx-auto animate-in fade-in duration-500">
      {/* Date Header Section - Artistic Flair Style */}
      <section className="flex justify-between items-end border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-[9px] text-[#bef264] uppercase tracking-[0.3em] mb-1 font-bold">
            YOUR TIMELINE
          </p>
          <h1 className="text-3xl font-black font-sans uppercase tracking-tighter text-white">
            Daily Schedule
          </h1>
        </div>
        <button
          onClick={() => setShowOptimizeModal(true)}
          className="border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 group hover:border-[#bef264] hover:bg-[#bef264] hover:text-black transition-all cursor-pointer focus:outline-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#bef264] animate-pulse group-hover:bg-black" />
          <span className="font-mono text-[9px] text-white font-bold uppercase tracking-widest group-hover:text-black transition-colors">
            AI-Optimize Day
          </span>
        </button>
      </section>

      {/* Control Actions Row */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.01] text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-[#bef264]" />
          <span className="uppercase tracking-wider font-bold">Add Event</span>
        </button>
        <button
          onClick={onClearSchedule}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-500/15 hover:border-red-500/30 bg-red-950/10 text-xs font-mono text-red-300 hover:text-red-200 transition-all cursor-pointer"
        >
          <Clock className="w-3.5 h-3.5" />
          <span className="uppercase tracking-wider font-bold">Reset Day</span>
        </button>
      </div>

      {/* Stateful Insertion Form */}
      {showAddForm && (
        <form
          onSubmit={handleInsertEvent}
          className="p-5 rounded-xl glass-card border border-white/10 space-y-4 bg-[#111111] animate-in slide-in-from-top-4 duration-300"
        >
          <h2 className="text-xs font-mono text-[#bef264] font-bold uppercase tracking-widest flex items-center gap-2 pb-2 border-b border-white/5">
            <Plus className="w-3.5 h-3.5" />
            Add Schedule Block
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Block Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Core System Dev"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264]"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Start Time
              </label>
              <input
                type="text"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="09:30"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264] font-mono"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-2 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264]"
              >
                <option value="deep-work">Deep Focus Work</option>
                <option value="meeting">Team Meeting</option>
                <option value="break">Rest Break</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Length (minutes)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264] font-mono"
              />
            </div>

            {type === "deep-work" && (
              <div>
                <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                  Pomodoro Sessions
                </label>
                <input
                  type="number"
                  value={pomodoros}
                  onChange={(e) => setPomodoros(Number(e.target.value))}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264] font-mono"
                />
              </div>
            )}

            {type === "meeting" && (
              <div>
                <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                  Attendees
                </label>
                <input
                  type="number"
                  value={attendees}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264] font-mono"
                />
              </div>
            )}

            <div className="col-span-2">
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Notes & Description (Optional)
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Details of active items"
                rows={2}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#bef264]"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3.5 py-2 border border-white/10 rounded-xl text-white/40 hover:text-white text-xs font-mono cursor-pointer"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#bef264] text-black rounded-lg text-xs font-mono font-bold uppercase cursor-pointer"
            >
              ADD BLOCK
            </button>
          </div>
        </form>
      )}

      {/* AI Schedule Optimization Options Modal */}
      {showOptimizeModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-[10px] z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-xl w-full max-w-sm p-6 border border-white/15 bg-[#111111] animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-[#bef264] text-sm animate-spin">
                rotate_right
              </span>
              <h2 className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                AI SCHEDULE PLANNER
              </h2>
            </div>
            <p className="text-xs text-white/50 mb-4 font-sans leading-relaxed">
              Enter specialized instructions to align your day with maximum productivity.
            </p>

            <textarea
              value={customPreference}
              onChange={(e) => setCustomPreference(e.target.value)}
              placeholder="e.g. prioritize morning deep focus intervals, inject pacing slots..."
              rows={3}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-[#bef264] mb-4 text-left font-sans"
            />

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowOptimizeModal(false)}
                className="px-4 py-2 border border-white/10 rounded-lg text-white/40 hover:text-white font-mono text-[10px] uppercase cursor-pointer"
              >
                CANCEL
              </button>
              <button
                onClick={handleAIRequest}
                disabled={isOptimizing}
                className="px-4 py-2 bg-[#bef264] text-black font-mono text-[10px] font-bold uppercase rounded-lg flex items-center gap-2 cursor-pointer"
              >
                <span>ORGANIZE MY DAY</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis Pending Visual Screen */}
      {isOptimizing && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-[15px] z-50 flex flex-col items-center justify-center p-4">
          <div className="text-center space-y-6">
            <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 w-full h-full rounded-full border-4 border-dashed border-[#bef264]/20 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-2 w-20 h-20 rounded-full border-4 border-dashed border-white/10 animate-[spin_6s_linear_infinite_reverse]" />
              <span className="material-symbols-outlined text-[#bef264] text-2xl font-bold animate-ping">
                explore
              </span>
            </div>
            <div className="space-y-2">
              <p className="font-mono text-xs font-bold text-[#bef264] uppercase tracking-[0.25em] animate-pulse">
                Co-Pilot Organizing Your Day...
              </p>
              <p className="font-mono text-[10px] text-white/40 max-w-xs leading-relaxed mx-auto">
                Consulting AI for optimal task prioritization and scheduling.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Optimization Notification banner */}
      {optimizationInsight && (
        <div className="p-4 rounded-xl border border-[#bef264]/30 bg-[#bef264]/5 animate-in slide-in-from-top-3 flex items-start gap-3">
          <span className="material-symbols-outlined text-[#bef264] text-base mt-0.5">
            tips_and_updates
          </span>
          <div>
            <p className="font-mono text-[10px] text-[#bef264] font-bold uppercase tracking-widest mb-1.5">
              AI SCHEDULING COMPLETE
            </p>
            <p className="text-xs text-white/80 leading-normal font-sans">{optimizationInsight}</p>
          </div>
        </div>
      )}

      {/* Vertical Timeline */}
      <div className="relative space-y-6">
        {/* Vertical alignment background line */}
        <div className="absolute left-[20px] top-4 bottom-4 w-[1.5px] bg-white/10 z-0" />

        {sortedItems.map((item) => {
          const isDeepWork = item.type === "deep-work";
          const isMeeting = item.type === "meeting";
          const isBreak = item.type === "break";

          let blockStyle = "time-block-break";
          let textAccent = "text-white/60";
          if (isDeepWork) {
            blockStyle = "time-block-deep-work";
            textAccent = "text-[#bef264]";
          } else if (isMeeting) {
            blockStyle = "time-block-meeting";
            textAccent = "text-white";
          }

          return (
            <div key={item.id} className="flex gap-4 relative z-10 animate-in fade-in duration-300">
              {/* Left Hour Tag */}
              <div className="w-10 pt-1.5 shrink-0">
                <span className="font-mono text-[10px] text-white/40 font-bold uppercase tracking-widest">
                  {item.time}
                </span>
              </div>

              {/* Core Cards Content */}
              <div
                className={`flex-grow p-4 rounded-xl flex justify-between items-start transition-colors ${blockStyle}`}
              >
                <div className="space-y-2.5 flex-1">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <h3 className={`text-xs uppercase font-sans font-black tracking-wider ${textAccent}`}>{item.title}</h3>
                      {item.locked && (
                        <span className="material-symbols-outlined text-[13px] text-[#bef264] material-symbols-filled">
                          lock
                        </span>
                      )}
                      {isMeeting && (
                        <span className="bg-white/10 text-white text-[8px] font-mono px-1.5 py-0.5 rounded uppercase tracking-widest font-bold">
                          MEETING
                        </span>
                      )}
                    </div>
                    {item.details && (
                      <p className="text-[11px] text-white/50 font-sans leading-relaxed">{item.details}</p>
                    )}
                  </div>

                  {/* Pomodoro/Attendees details footer indicators */}
                  {(item.pomodoros || item.attendeesCount || item.durationMinutes) && (
                    <div className="flex flex-wrap gap-2 items-center text-[9px] font-mono shrink-0 uppercase tracking-wider text-white/40">
                      <span className="bg-white/5 px-2 py-0.5 rounded text-white/60 font-bold">{item.durationMinutes}m</span>

                      {isDeepWork && (
                        <div className="flex items-center gap-1">
                          {[...Array(item.pomodoros || 2)].map((_, i) => (
                            <div
                              key={i}
                              className={`pomodoro-pill px-2 py-0.5 rounded flex items-center gap-1 text-[9px] text-[#bef264] ${
                                i > 0 ? "opacity-40" : ""
                              }`}
                            >
                              <span className="material-symbols-outlined text-[11px] text-[#bef264]">
                                timer
                              </span>
                              <span>25M</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {isMeeting && (
                        <div className="flex items-center gap-1.5 font-mono text-[9px] text-white/50">
                          <span className="text-[#bef264]">+{item.attendeesCount || 3} ATTENDEES</span>
                          <span>Online Meeting</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center self-start text-white/20 hover:text-white transition-colors cursor-grab active:cursor-grabbing p-1 shrink-0">
                  <span className="material-symbols-outlined text-sm font-bold">drag_indicator</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live AI Assistant Advice Section */}
      <section className="glass-card p-5 rounded-xl bg-[#111111]/80 border border-white/10 mt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#bef264] text-sm animate-pulse">auto_awesome</span>
          <span className="font-mono text-[9px] text-[#bef264] font-bold uppercase tracking-widest">
            CO-PILOT SUGGESTION
          </span>
        </div>
        <p className="text-xs text-white/60 leading-relaxed font-sans">
          A 45-minute gap has been identified after 2:00 PM. I have drafted an email follow-up for you to stay aligned with your team.
        </p>

        <button
          onClick={() => setShowReviewDraft(true)}
          className="mt-4 w-full py-3 bg-[#bef264] hover:bg-[#bef264]/95 text-black rounded-lg font-mono text-[10px] uppercase font-black tracking-widest transition-all cursor-pointer"
        >
          REVIEW FOLLOW-UP EMAIL
        </button>
      </section>

      {/* Review Draft Followup Modal Details */}
      {showReviewDraft && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-[10px] z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-xl w-full max-w-sm p-6 border border-[#bef264]/30 bg-[#111111] animate-in zoom-in-95 duration-200 text-left">
            <h3 className="text-xs font-mono text-[#bef264] uppercase tracking-widest font-bold mb-4 border-b border-white/5 pb-2">
              EMAIL FOLLOW-UP DRAFT
            </h3>

            <div className="space-y-3 bg-[#0a0a0a] p-3.5 border border-white/10 font-mono text-[11px] text-white/80 mb-5 rounded-lg">
              <div>
                <span className="text-white/40">TO:</span> team@timepilot.ai
              </div>
              <div className="border-b border-white/5 pb-2">
                <span className="text-white/40">SUBJ:</span> Strategy follow-up action items
              </div>
              <textarea
                value={draftContent}
                onChange={(e) => setDraftContent(e.target.value)}
                rows={5}
                className="w-full bg-transparent text-xs text-white border-none outline-none focus:ring-0 mt-3 resize-none p-0 leading-relaxed"
              />
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowReviewDraft(false)}
                className="px-3.5 py-2 border border-white/10 rounded-lg text-white/40 hover:text-white font-mono text-[9px] uppercase cursor-pointer"
              >
                CANCEL
              </button>
              <button
                onClick={handleCopyDraft}
                className="px-4 py-2 bg-[#bef264] text-black font-mono text-[9px] font-bold uppercase rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-black" />
                <span>{isCopied ? "COPIED" : "COPY EMAIL"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
