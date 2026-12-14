"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarRange,
  CheckCircle2,
  Clock,
  GripVertical,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Wand2,
} from "lucide-react";

type TaskStatus = "completed" | "in-progress" | "planned";

interface GanttTask {
  id: string;
  title: string;
  track: string;
  startDay: number;
  duration: number;
  status: TaskStatus;
  color: string;
}

const TOTAL_DAYS = 14;
const DAYS = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1);

const INITIAL_TASKS: GanttTask[] = [
  {
    id: "t1",
    title: "UI Architecture & Design System",
    track: "Frontend",
    startDay: 0,
    duration: 4,
    status: "completed",
    color: "#2563eb",
  },
  {
    id: "t2",
    title: "Redux Toolkit & TanStack Query Cache",
    track: "State",
    startDay: 2,
    duration: 4,
    status: "completed",
    color: "#4f46e5",
  },
  {
    id: "t3",
    title: "Socket.IO Real-Time Thread Sync",
    track: "Real-Time",
    startDay: 5,
    duration: 5,
    status: "in-progress",
    color: "#0284c7",
  },
  {
    id: "t4",
    title: "Next.js SSR & Bundle Optimization",
    track: "Performance",
    startDay: 8,
    duration: 4,
    status: "in-progress",
    color: "#059669",
  },
  {
    id: "t5",
    title: "Docker Compose & Production Release",
    track: "DevOps",
    startDay: 10,
    duration: 4,
    status: "planned",
    color: "#6366f1",
  },
];

const STATUS_CYCLE: Record<TaskStatus, TaskStatus> = {
  planned: "in-progress",
  "in-progress": "completed",
  completed: "planned",
};

const STATUS_LABEL: Record<TaskStatus, string> = {
  planned: "Planned",
  "in-progress": "In Progress",
  completed: "Completed",
};

export function InteractiveGanttDemo() {
  const [tasks, setTasks] = useState<GanttTask[]>(INITIAL_TASKS);
  const [newTitle, setNewTitle] = useState("");
  const [playing, setPlaying] = useState(false);
  const [playheadDay, setPlayheadDay] = useState(5);
  const [dragInfo, setDragInfo] = useState<{
    taskId: string;
    mode: "move" | "resize";
    startX: number;
    origStart: number;
    origDuration: number;
  } | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPlayheadDay((d) => (d + 1) % TOTAL_DAYS);
    }, 650);
    return () => clearInterval(id);
  }, [playing]);

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const progressPct = Math.round(
    (tasks.reduce(
      (acc, t) =>
        acc + (t.status === "completed" ? 1 : t.status === "in-progress" ? 0.5 : 0),
      0
    ) /
      Math.max(tasks.length, 1)) *
      100
  );

  const handlePointerDown = (
    e: React.PointerEvent,
    task: GanttTask,
    mode: "move" | "resize"
  ) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragInfo({
      taskId: task.id,
      mode,
      startX: e.clientX,
      origStart: task.startDay,
      origDuration: task.duration,
    });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragInfo || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    const dayWidth = rect.width / TOTAL_DAYS;
    const deltaDays = Math.round((e.clientX - dragInfo.startX) / dayWidth);

    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== dragInfo.taskId) return task;
        if (dragInfo.mode === "move") {
          const nextStart = Math.max(
            0,
            Math.min(TOTAL_DAYS - task.duration, dragInfo.origStart + deltaDays)
          );
          return { ...task, startDay: nextStart };
        }
        const nextDuration = Math.max(
          1,
          Math.min(TOTAL_DAYS - task.startDay, dragInfo.origDuration + deltaDays)
        );
        return { ...task, duration: nextDuration };
      })
    );
  };

  const handlePointerUp = () => setDragInfo(null);

  const cycleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: STATUS_CYCLE[t.status] } : t
      )
    );
  };

  const handleAutoOptimize = () => {
    setTasks((prev) =>
      prev.map((t, idx) => ({
        ...t,
        startDay: Math.min(idx * 2, TOTAL_DAYS - t.duration),
      }))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const palette = ["#2563eb", "#4f46e5", "#0284c7", "#059669", "#6366f1"];
    setTasks((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        title: trimmed,
        track: "Custom",
        startDay: 3,
        duration: 4,
        status: "planned",
        color: palette[prev.length % palette.length],
      },
    ]);
    setNewTitle("");
  };

  return (
    <section
      id="gantt-demo"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Interactive Engineering Demo
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Custom Gantt Chart Scheduler
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm sm:text-base"
              style={{ color: "var(--fg-muted)" }}
            >
              A live demonstration inspired by the custom scheduling library I
              built from scratch in Next.js &amp; Redux. Drag task bars across
              days, resize durations from the right edge, or simulate a sprint
              timeline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-92 hover:cursor-pointer"
              style={{ backgroundColor: "var(--accent)" }}
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause Sprint
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Play Timeline
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleAutoOptimize}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:cursor-pointer"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-strong)",
                color: "var(--fg)",
              }}
            >
              <Wand2 className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              Auto-Schedule
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setPlayheadDay(5);
                setTasks(INITIAL_TASKS);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:cursor-pointer"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border)",
                color: "var(--fg-muted)",
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="spatial-window mt-8 overflow-hidden rounded-3xl">
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-3.5 text-xs"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-2 font-medium">
              <CalendarRange
                className="h-4 w-4"
                style={{ color: "var(--accent)" }}
              />
              <span>Sprint Roadmap · 14-Day Window</span>
            </div>

            <div className="flex items-center gap-4">
              <span style={{ color: "var(--fg-muted)" }}>
                Day{" "}
                <strong style={{ color: "var(--accent)" }}>
                  {playheadDay + 1}
                </strong>{" "}
                of {TOTAL_DAYS}
              </span>
              <div className="flex items-center gap-2">
                <div
                  className="h-2 w-24 overflow-hidden rounded-full"
                  style={{ backgroundColor: "var(--bg-muted)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: "var(--emerald)",
                    }}
                  />
                </div>
                <span className="font-mono font-semibold">
                  {progressPct}% ({completedCount}/{tasks.length})
                </span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[740px]">
              <div
                className="grid grid-cols-[260px_1fr] border-b text-[11px] font-semibold uppercase tracking-wider"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--fg-soft)",
                }}
              >
                <div
                  className="border-r px-4 py-2.5"
                  style={{ borderColor: "var(--border)" }}
                >
                  Task &amp; Status
                </div>
                <div
                  ref={gridRef}
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${TOTAL_DAYS}, minmax(0, 1fr))`,
                  }}
                >
                  {DAYS.map((day, idx) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setPlayheadDay(idx)}
                      className="border-r py-2.5 text-center font-mono transition-colors last:border-r-0 hover:cursor-pointer"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor:
                          idx === playheadDay
                            ? "var(--accent-soft)"
                            : undefined,
                        color:
                          idx === playheadDay ? "var(--accent)" : undefined,
                      }}
                    >
                      D{day}
                    </button>
                  ))}
                </div>
              </div>

              <div
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="divide-y select-none"
                style={{ borderColor: "var(--border)" }}
              >
                {tasks.map((task) => {
                  const leftPct = (task.startDay / TOTAL_DAYS) * 100;
                  const widthPct = (task.duration / TOTAL_DAYS) * 100;

                  return (
                    <div
                      key={task.id}
                      className="grid grid-cols-[260px_1fr] items-center"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <div
                        className="flex items-center justify-between gap-2 border-r px-4 py-3"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold">
                            {task.title}
                          </div>
                          <div
                            className="mt-0.5 font-mono text-[10px]"
                            style={{ color: "var(--fg-soft)" }}
                          >
                            {task.track} · D{task.startDay + 1}–D
                            {task.startDay + task.duration} ({task.duration}d)
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => cycleStatus(task.id)}
                          title="Click to update status"
                          className="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors hover:cursor-pointer"
                          style={{
                            backgroundColor:
                              task.status === "completed"
                                ? "var(--emerald-soft)"
                                : task.status === "in-progress"
                                  ? "var(--accent-soft)"
                                  : "var(--bg-subtle)",
                            borderColor:
                              task.status === "completed"
                                ? "var(--emerald-border)"
                                : task.status === "in-progress"
                                  ? "var(--accent-border)"
                                  : "var(--border)",
                            color:
                              task.status === "completed"
                                ? "var(--emerald)"
                                : task.status === "in-progress"
                                  ? "var(--accent)"
                                  : "var(--fg-muted)",
                          }}
                        >
                          {STATUS_LABEL[task.status]}
                        </button>
                      </div>

                      <div className="relative h-12">
                        <div
                          className="pointer-events-none absolute inset-0 grid"
                          style={{
                            gridTemplateColumns: `repeat(${TOTAL_DAYS}, minmax(0, 1fr))`,
                          }}
                        >
                          {DAYS.map((d, idx) => (
                            <div
                              key={d}
                              className="border-r last:border-r-0"
                              style={{
                                borderColor: "var(--border)",
                                backgroundColor:
                                  idx === playheadDay
                                    ? "var(--accent-soft)"
                                    : undefined,
                              }}
                            />
                          ))}
                        </div>

                        <div
                          onPointerDown={(e) =>
                            handlePointerDown(e, task, "move")
                          }
                          className="absolute top-2 bottom-2 flex items-center justify-between rounded-lg px-2.5 text-[11px] font-medium text-white shadow-xs cursor-grab active:cursor-grabbing"
                          style={{
                            left: `calc(${leftPct}% + 3px)`,
                            width: `calc(${widthPct}% - 6px)`,
                            backgroundColor: task.color,
                            touchAction: "none",
                          }}
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            {task.status === "completed" ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <Clock className="h-3.5 w-3.5 shrink-0 opacity-85" />
                            )}
                            <span className="truncate">{task.title}</span>
                          </span>

                          <span
                            onPointerDown={(e) =>
                              handlePointerDown(e, task, "resize")
                            }
                            title="Drag to resize duration"
                            className="ml-1 flex h-full w-4 shrink-0 cursor-ew-resize items-center justify-center opacity-75 hover:opacity-100"
                            style={{ touchAction: "none" }}
                          >
                            <GripVertical className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleAddTask}
            className="flex flex-col gap-2 border-t p-4 sm:flex-row"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-subtle)",
            }}
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add a milestone to the timeline (e.g. Deploy dheeraj.digismartz.in)..."
              className="flex-1 rounded-lg border px-3.5 py-2 text-sm outline-none transition-colors focus:border-blue-600"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border)",
                color: "var(--fg)",
              }}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-92 hover:cursor-pointer"
              style={{ backgroundColor: "var(--accent)" }}
            >
              <Plus className="h-4 w-4" />
              Add Task
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
