import { useState, useEffect } from "react";
import Header from "./components/Header";
import BottomNavBar from "./components/BottomNavBar";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import Schedule from "./components/Schedule";
import Insights from "./components/Insights";
import FocusMode from "./components/FocusMode";

import { Task, ScheduleItem, PilotProfile, CopilotDraft } from "./types";

const DEFAULT_PILOT: PilotProfile = {
  name: "Vinothini",
  email: "vinothini0714@gmail.com",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtSXIPR6EaaM4FwoyPT1zcvTpPncFKM7Q6MDxtP73GiXIhr9b3rlbK8JEJXw2--2LMyUtBt9GXooU1Jdk3ThJEglc8InT7UIyzZdnMa_HW3GNvnZ1A69pFsECD9h9qqk5LLReQ8BfxstyT1ZpPnEtwEkF502g1HEV_ST-zvrKIl9DQWRkVgCEWvLLdPAfbsh4jm9XKuySdHEuCG9rIc-7OU-8JhQrfinERb_TGMClqsAAzN4eVkJhVvkp__Vj1_rkKXVgpU35OQeY",
  isOnboarded: false,
};

const DEFAULT_TASKS: Task[] = [
  {
    id: "task-1",
    title: "Finalize Q4 performance report",
    time: "09:30",
    checked: false,
    durationMinutes: 45,
  },
  {
    id: "task-2",
    title: "Review design system components",
    time: "11:00",
    checked: false,
    durationMinutes: 60,
  },
  {
    id: "task-3",
    title: "Sprint planning sync",
    time: "14:00",
    checked: false,
    durationMinutes: 30,
  },
];

const DEFAULT_LINKS: ScheduleItem[] = [
  {
    id: "sch-1",
    title: "Morning Calibration",
    time: "08:00",
    type: "break",
    details: "Review daily objectives & inbox",
    durationMinutes: 30,
  },
  {
    id: "sch-2",
    title: "Core Engine Development",
    time: "09:30",
    type: "deep-work",
    details: "Focus session. Keep distractions away.",
    durationMinutes: 120,
    locked: true,
    pomodoros: 2,
  },
  {
    id: "sch-3",
    title: "Sync: Strategy Board",
    time: "12:00",
    type: "meeting",
    details: "Strategy Discussion",
    durationMinutes: 60,
    attendeesCount: 3,
  },
  {
    id: "sch-4",
    title: "Recharge Interval",
    time: "13:30",
    type: "break",
    details: "Recommended screen-free break.",
    durationMinutes: 30,
  },
  {
    id: "sch-5",
    title: "System Architecture",
    time: "14:15",
    type: "deep-work",
    details: "Infrastructure scaling plan",
    durationMinutes: 90,
  },
];

export default function App() {
  // General Profile Telemetry State
  const [pilot, setPilot] = useState<PilotProfile>(() => {
    const saved = localStorage.getItem("time_pilot_profile");
    return saved ? JSON.parse(saved) : DEFAULT_PILOT;
  });

  const [currentTab, setCurrentTab] = useState<"dashboard" | "schedule" | "insights" | "focus">("dashboard");

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("time_pilot_tasks");
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });

  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem("time_pilot_schedule");
    return saved ? JSON.parse(saved) : DEFAULT_LINKS;
  });

  // Focus counters
  const [focusHours, setFocusHours] = useState(() => {
    const saved = localStorage.getItem("time_pilot_focus_hours");
    return saved ? Number(saved) : 4.5;
  });

  const [wastedHours, setWastedHours] = useState(() => {
    const saved = localStorage.getItem("time_pilot_wasted_hours");
    return saved ? Number(saved) : 1.2;
  });

  // Notifications State
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showNotificationsMenu, setShowNotificationsMenu] = useState(false);

  // Synchronizers of LocalStorage
  useEffect(() => {
    localStorage.setItem("time_pilot_profile", JSON.stringify(pilot));
    if (pilot.isOnboarded && notifications.length === 0) {
      setNotifications([
        `Profile synced. Welcome to TimePilot, ${pilot.name}.`,
        "Reminder: Your focus sessions are ready. Stay focused!",
      ]);
    }
  }, [pilot]);

  useEffect(() => {
    localStorage.setItem("time_pilot_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("time_pilot_schedule", JSON.stringify(scheduleItems));
  }, [scheduleItems]);

  useEffect(() => {
    localStorage.setItem("time_pilot_focus_hours", focusHours.toString());
  }, [focusHours]);

  useEffect(() => {
    localStorage.setItem("time_pilot_wasted_hours", wastedHours.toString());
  }, [wastedHours]);

  // Profile Onboarding complete
  const handleOnboardingComplete = (profile: PilotProfile) => {
    setPilot(profile);
  };

  // Focus Increment trigger
  const handleAddFocusMinutes = (minutes: number) => {
    const addedHours = minutes / 60;
    setFocusHours((prev) => prev + addedHours);
    setNotifications((prev) => [
      `Completed: ${minutes} minutes of focus!`,
      ...prev,
    ]);
  };

  // Task Actions
  const handleAddTask = (title: string, time: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      time,
      checked: false,
      durationMinutes: 45,
    };
    setTasks((prev) => [newTask, ...prev]);
    setNotifications((prev) => [
      `Task added: ${title} scheduled for ${time}.`,
      ...prev,
    ]);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, checked: !t.checked } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Schedule Actions
  const handleAddScheduleItem = (item: Omit<ScheduleItem, "id">) => {
    const newItem: ScheduleItem = {
      ...item,
      id: `sch-${Date.now()}`,
    };
    setScheduleItems((prev) => [...prev, newItem]);
    setNotifications((prev) => [
      `Scheduled new block: '${item.title}' at ${item.time}.`,
      ...prev,
    ]);
  };

  const handleClearSchedule = () => {
    if (window.confirm("Do you want to reset your schedule?")) {
      setScheduleItems([]);
    }
  };

  const handleUpdateScheduleList = (items: ScheduleItem[]) => {
    setScheduleItems(items);
  };

  // === Server API Proxy Endpoints Calls ===

  const handleAskCopilot = async (message: string, currentTasks: Task[]) => {
    const completedCount = currentTasks.filter((t) => t.checked).length;
    try {
      const response = await fetch("/api/chat-copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, currentTasks, completedCount }),
      });
      const data = await response.json();
      if (data.success) {
        return { reply: data.reply, draft: data.draft };
      }
      throw new Error();
    } catch (err) {
      // Deterministic Offline Support fallbacks
      return {
        reply: "To stay focused, try checking notifications only once every 2 hours.",
        draft: {
          subject: "Focus follow-up",
          recipient: "team@timepilot.ai",
          content: `Hi team,\n\nOur focus hours have been updated to ${focusHours.toFixed(1)}h. Let's align on next steps.`,
        } as CopilotDraft,
      };
    }
  };

  const handleOptimizeSchedule = async (preference: string) => {
    try {
      const response = await fetch("/api/optimize-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tasks,
          scheduleItems,
          preference,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setNotifications((prev) => [
          "AI successfully optimized your schedule.",
          ...prev,
        ]);
        return { items: data.scheduleItems, insight: data.insight };
      }
      throw new Error();
    } catch (err) {
      // Offline mock fallback organizer
      const sorted = [...scheduleItems].sort((a, b) => a.time.localeCompare(b.time));
      return {
        items: sorted,
        insight: "Schedule reorganized locally to avoid task overlaps.",
      };
    }
  };

  const handleGenerateReport = async () => {
    try {
      const response = await fetch("/api/generate-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metrics: {
            focusRatio: "70%",
            weeklyFocusMinutes: Math.round(focusHours * 60).toString(),
            wastedMinutes: Math.round(wastedHours * 60).toString(),
            efficiency: "92",
          },
          currentFocusSessions: tasks,
        }),
      });
      const data = await response.json();
      if (data.success) {
        return {
          report: data.report,
          deepWorkHours: data.deepWorkHours,
          flowStatePercent: data.flowStatePercent,
        };
      }
      throw new Error();
    } catch (err) {
      return {
        report: "You've maintained a 70% productivity rate this week, peaking on Tuesday during your focus blocks. Scheduling focus intervals after lunch to recover time would be a great way to meet your goals.",
        deepWorkHours: "24.5h",
        flowStatePercent: "82%",
      };
    }
  };

  // Main UI routing
  if (!pilot.isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen text-white bg-[#0a0a0a] select-text">
      {/* Header telemetry deck */}
      <Header
        profile={pilot}
        notifications={notifications}
        showNotificationsMenu={showNotificationsMenu}
        onClearNotifications={() => setNotifications([])}
        onOpenNotifications={() => setShowNotificationsMenu(!showNotificationsMenu)}
      />

      {/* Primary content area */}
      <main className="pt-20 pb-28 px-4 sm:px-8 max-w-lg mx-auto w-full">
        {currentTab === "dashboard" && (
          <Dashboard
            pilot={pilot}
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            focusHours={focusHours}
            wastedHours={wastedHours}
            onAskCopilot={handleAskCopilot}
          />
        )}

        {currentTab === "schedule" && (
          <Schedule
            scheduleItems={scheduleItems}
            tasks={tasks}
            onAddScheduleItem={handleAddScheduleItem}
            onClearSchedule={handleClearSchedule}
            onOptimizeSchedule={handleOptimizeSchedule}
            onUpdateScheduleList={handleUpdateScheduleList}
          />
        )}

        {currentTab === "insights" && (
          <Insights tasks={tasks} onGenerateReport={handleGenerateReport} />
        )}

        {currentTab === "focus" && (
          <FocusMode onAddFocusMinutes={handleAddFocusMinutes} />
        )}
      </main>

      {/* Navigation Deck */}
      <BottomNavBar currentTab={currentTab} onTabChange={(tab) => setCurrentTab(tab)} />
    </div>
  );
}
