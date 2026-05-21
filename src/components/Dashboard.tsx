import React, { useState } from "react";
import { Sparkles, Trash2, Edit2, Check, AlertTriangle, Lightbulb, Send, Compass } from "lucide-react";
import { Task, PilotProfile, CopilotDraft } from "../types";

interface DashboardProps {
  pilot: PilotProfile;
  tasks: Task[];
  onAddTask: (title: string, time: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  focusHours: number;
  wastedHours: number;
  onAskCopilot: (message: string, currentTasks: Task[]) => Promise<{ reply: string; draft: CopilotDraft | null }>;
}

export default function Dashboard({
  pilot,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  focusHours,
  wastedHours,
  onAskCopilot,
}: DashboardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("09:30");
  const [showAddForm, setShowAddForm] = useState(false);

  // Copilot Chat States
  const [chatInput, setChatInput] = useState("");
  const [chatReply, setChatReply] = useState<string | null>(null);
  const [chatDraft, setChatDraft] = useState<CopilotDraft | null>(null);
  const [chatLoading, setChatLoading] = useState(false);

  // Calculate scores
  const completedTasks = tasks.filter((t) => t.checked).length;
  const totalTasks = tasks.length;
  const completionRatio = totalTasks > 0 ? completedTasks / totalTasks : 0;

  // Dynamic productivity score out of 100
  const baseScore = totalTasks === 0 ? 84 : Math.round(70 + completionRatio * 25);
  const efficiencyPercent =
    focusHours + wastedHours > 0
      ? Math.round((focusHours / (focusHours + wastedHours)) * 100)
      : 92;

  // Gauge ring circumference calculations (Radius = 110: 2 * PI * 110 = 691.15)
  const ringCircumference = 691;
  const strokeDashoffset = ringCircumference - (baseScore / 100) * ringCircumference;

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle.trim(), newTaskTime);
    setNewTaskTitle("");
    setShowAddForm(false);
  };

  const handleSendToCopilot = async () => {
    if (!chatInput.trim()) return;
    setChatLoading(true);
    setChatReply(null);
    setChatDraft(null);
    try {
      const response = await onAskCopilot(chatInput, tasks);
      setChatReply(response.reply);
      if (response.draft) {
        setChatDraft(response.draft);
      }
    } catch (err) {
      setChatReply("Telemetry link is unstable. Pacing advisory remains deep-focus ready.");
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6 pt-4 pb-12 px-2 max-w-lg mx-auto animate-in fade-in duration-500">
      {/* Dynamic Productivity Score Gauge Ring Card - Artistic Flair Edition */}
      <section className="flex flex-col items-center justify-center py-6 relative">
        <div className="relative flex items-center justify-center w-64 h-64">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background ring */}
            <circle
              className="text-white/[0.04]"
              cx="128"
              cy="128"
              fill="transparent"
              r="110"
              stroke="currentColor"
              strokeWidth="6"
            />
            {/* Dynamic visual indicator border gradient */}
            <circle
              className="gauge-ring transition-all duration-1000 ease-out animate-pulse"
              cx="128"
              cy="128"
              fill="transparent"
              r="110"
              stroke="url(#art_gradient)"
              strokeDasharray={ringCircumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="square"
              strokeWidth="10"
              style={{
                filter: "drop-shadow(0 0 12px rgba(190, 242, 100, 0.4))",
              }}
            />
            <defs>
              <linearGradient id="art_gradient" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="10%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center select-none">
            <span className="text-6xl font-black font-sans tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
              {baseScore}
            </span>
            <span className="font-mono text-[9px] text-[#bef264] uppercase mt-2 tracking-[0.3em] font-black">
              SCORE %
            </span>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card rounded-xl p-4 flex flex-col items-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-[#bef264]" />
          <span className="font-mono text-[9px] uppercase text-white/40 font-bold tracking-widest mb-1">
            Focus Hours
          </span>
          <span className="text-xl font-bold text-white font-sans">{focusHours.toFixed(1)}H</span>
        </div>
        <div className="glass-card rounded-xl p-4 flex flex-col items-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-white/20" />
          <span className="font-mono text-[9px] uppercase text-white/40 font-bold tracking-widest mb-1">
            Wasted
          </span>
          <span className="text-xl font-bold text-white/60 font-sans">{wastedHours.toFixed(1)}H</span>
        </div>
        <div className="glass-card rounded-xl p-4 flex flex-col items-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-[#bef264]" />
          <span className="font-mono text-[9px] uppercase text-white/40 font-bold tracking-widest mb-1">
            Efficiency
          </span>
          <span className="text-xl font-bold text-[#bef264] font-sans">{efficiencyPercent}%</span>
        </div>
      </div>

      {/* Copilot Chat Assistant Section - Artistic Flair */}
      <section className="glass-card rounded-xl p-5 border border-white/10 bg-[#111111]/80">
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-[#bef264] text-sm font-bold animate-pulse">
            auto_awesome
          </span>
          <h2 className="font-mono text-[10px] text-white tracking-[0.2em] font-bold uppercase">
            ASK CO-PILOT ASSISTANT (AI)
          </h2>
        </div>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="How can I optimize my workflows?"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendToCopilot()}
              className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#bef264] font-sans placeholder:text-white/20"
              disabled={chatLoading}
            />
            <button
              onClick={handleSendToCopilot}
              className="px-4 bg-[#bef264] text-black rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#bef264]/90 active:scale-95 transition-all text-xs font-mono font-bold uppercase focus:outline-none disabled:opacity-50"
              disabled={chatLoading}
            >
              {chatLoading ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>

          {chatReply && (
            <div className="p-4 bg-white/[0.02] border border-white/10 rounded-lg space-y-3 animate-in slide-in-from-top-1.5 duration-300 text-xs text-white/80">
              <p className="leading-relaxed font-sans">{chatReply}</p>
              
              {chatDraft && (
                <div className="mt-3 overflow-hidden border border-[#bef264]/20 rounded-lg bg-[#0a0a0a] p-3.5 font-sans">
                  <div className="text-[9px] font-mono text-[#bef264] border-b border-white/5 pb-1 flex justify-between items-center tracking-widest">
                    <span>PRODUCTIVITY REPORT</span>
                    <span className="text-white/40">TO: {chatDraft.recipient}</span>
                  </div>
                  <p className="mt-2 text-[11px] font-mono font-bold text-white">SUBJ: {chatDraft.subject}</p>
                  <p className="mt-1 text-[11px] text-white/60 whitespace-pre-wrap leading-relaxed">{chatDraft.content}</p>
                  <button className="mt-3 w-full py-2 bg-[#bef264]/10 hover:bg-[#bef264]/20 border border-[#bef264]/30 text-[#bef264] text-[10px] font-mono tracking-widest uppercase font-bold rounded-lg transition-all">
                    COPY SUMMARY DETAILS
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* AI Static/Deterministic Insights list */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#bef264] text-xs font-bold filled">
            auto_awesome
          </span>
          <h2 className="font-mono text-[10px] text-white/50 font-bold uppercase tracking-widest">
            DAILY PRODUCTIVITY INSIGHTS
          </h2>
        </div>

        {/* Warning card indicator */}
        <div className="glass-card rounded-xl p-4 border-l-4 border-l-white bg-[#111111]/40 relative overflow-hidden group">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/5 rounded-lg text-white mt-0.5">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="font-sans text-xs font-bold text-white leading-tight">
                About 2.0 hours lost daily due to multitasking
              </p>
              <span className="font-mono text-[9px] text-[#bef264] flex items-center gap-1.5 mt-1.5 font-bold tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bef264] animate-pulse" />
                RECOMMENDED ACTION
              </span>
            </div>
          </div>
        </div>

        {/* Lightbulb positive recommendation */}
        <div className="glass-card rounded-xl p-4 border-l-4 border-l-[#bef264] bg-[#111111]/40 relative overflow-hidden group">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-[#bef264]/10 rounded-lg text-[#bef264] mt-0.5">
              <Lightbulb className="w-4 h-4" />
            </div>
            <div>
              <p className="font-sans text-xs font-bold text-white leading-tight">
                Best focus window: 10:00 AM - 12:00 PM
              </p>
              <span className="font-mono text-[9px] text-white/40 flex items-center gap-1.5 mt-1.5 font-bold tracking-widest">
                RECOMMENDED FOCUS BLOCK
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Today's Tasks Focus List Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#bef264]" />
            <h2 className="text-sm font-bold text-white tracking-widest uppercase font-mono">TODAY'S TASKS</h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Stateful Editing Mode Trigger */}
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`p-1.5 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                isEditing
                  ? "border-[#bef264] bg-[#bef264]/10 text-[#bef264]"
                  : "border-white/10 hover:border-white/30 text-white/40 hover:text-white"
              }`}
              title={isEditing ? "Exit Edit Mode" : "Enter Edit Mode"}
            >
              {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-xs font-mono font-bold text-[#bef264] hover:underline cursor-pointer"
            >
              [ + ADD ]
            </button>
          </div>
        </div>

        {/* Task Addition Stateful Inline Form */}
        {showAddForm && (
          <form
            onSubmit={handleTaskSubmit}
            className="p-4 rounded-xl glass-card border border-white/10 space-y-3 bg-[#111111] animate-in slide-in-from-top-3 duration-300"
          >
            <div>
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Task Title
              </label>
              <input
                type="text"
                required
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="e.g. Code architecture layout"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264]"
              />
            </div>
            <div>
              <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold mb-1">
                Scheduled Time
              </label>
              <input
                type="text"
                required
                value={newTaskTime}
                onChange={(e) => setNewTaskTime(e.target.value)}
                placeholder="09:30"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#bef264] font-mono"
              />
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1.5 border border-white/10 rounded-lg text-white/50 hover:text-white text-xs font-mono cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-3.5 py-1.5 bg-[#bef264] text-black rounded-lg text-xs font-mono font-extrabold uppercase cursor-pointer"
              >
                ADD TASK
              </button>
            </div>
          </form>
        )}

        {/* Dynamic List */}
        <div className="space-y-2">
          {tasks.length === 0 ? (
            <div className="text-center p-8 bg-white/[0.01] border border-dashed border-white/10 rounded-xl text-xs text-white/30 font-mono uppercase tracking-widest">
              YOUR TASK LIST IS EMPTY. ADD A TASK.
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`glass-card rounded-xl p-4 flex items-center justify-between transition-all relative ${
                  task.checked ? "opacity-40 bg-white/[0.01]" : "hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3 w-full">
                  {/* Drag Handle visible in edit-mode */}
                  {isEditing && (
                    <span className="material-symbols-outlined text-white/30 cursor-grab active:cursor-grabbing font-bold text-lg select-none opacity-80 animate-in fade-in zoom-in duration-300">
                      drag_indicator
                    </span>
                  )}

                  <div className="flex items-center gap-3 flex-1">
                    {/* Checkbox with lime check for Artistic Flair */}
                    <button
                      onClick={() => !isEditing && onToggleTask(task.id)}
                      disabled={isEditing}
                      className={`task-checkbox w-5 h-5 rounded border-2 flex items-center justify-center transition-all cursor-pointer ${
                        task.checked
                          ? "border-[#bef264] bg-[#bef264] text-black"
                          : "border-white/20 hover:border-[#bef264]/50"
                      }`}
                    >
                      {task.checked && <Check className="w-3.5 h-3.5 stroke-[3.5] text-black" />}
                    </button>

                    <span
                      className={`text-xs text-white/90 font-sans leading-relaxed selection:bg-[#bef264]/20 ${
                        task.checked ? "line-through opacity-40 text-white/50" : ""
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-[10px]">
                    {!isEditing ? (
                      <span className="bg-[#bef264]/10 text-[#bef264] px-2 py-0.5 rounded border border-[#bef264]/20 font-bold uppercase tracking-wider">
                        {task.time}
                      </span>
                    ) : (
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="p-1.5 text-red-400 hover:text-red-300 hover:bg-white/5 rounded-lg border border-red-500/10 transition-all cursor-pointer animate-in fade-in duration-300"
                        title="Delete task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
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
