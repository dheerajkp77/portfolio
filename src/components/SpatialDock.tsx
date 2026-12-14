"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Briefcase,
  Cpu,
  FolderKanban,
  GanttChart,
  Home,
  IdCard,
  Search,
} from "lucide-react";
import { playPop, playTick } from "@/lib/sound";

interface DockItemConfig {
  id: string;
  label: string;
  href?: string;
  action?: () => void;
  icon: typeof Home;
  gradient: string;
}

const DOCK_ITEMS: DockItemConfig[] = [
  {
    id: "stage",
    label: "Studio",
    href: "#stage",
    icon: Home,
    gradient: "linear-gradient(135deg, #38bdf8, #0284c7)",
  },
  {
    id: "projects",
    label: "Live Apps",
    href: "#projects",
    icon: FolderKanban,
    gradient: "linear-gradient(135deg, #818cf8, #4f46e5)",
  },
  {
    id: "gantt",
    label: "Gantt OS",
    href: "#gantt-demo",
    icon: GanttChart,
    gradient: "linear-gradient(135deg, #34d399, #059669)",
  },
  {
    id: "circuit",
    label: "Stack Circuit",
    href: "#skills",
    icon: Cpu,
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
  },
  {
    id: "journey",
    label: "Journey",
    href: "#experience",
    icon: Briefcase,
    gradient: "linear-gradient(135deg, #f472b6, #db2777)",
  },
  {
    id: "card",
    label: "3D Card",
    href: "#contact",
    icon: IdCard,
    gradient: "linear-gradient(135deg, #22d3ee, #6366f1)",
  },
  {
    id: "search",
    label: "Search ⌘K",
    action: () => window.dispatchEvent(new Event("open-command-palette")),
    icon: Search,
    gradient: "linear-gradient(135deg, #94a3b8, #475569)",
  },
];

function DockIcon({
  item,
  mouseX,
}: {
  item: DockItemConfig;
  mouseX: MotionValue<number>;
}) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-130, 0, 130], [42, 62, 42]);
  const size = useSpring(sizeSync, {
    mass: 0.1,
    stiffness: 220,
    damping: 14,
  });

  const Icon = item.icon;

  const content = (
    <motion.div
      style={{ width: size, height: size, background: item.gradient }}
      onMouseEnter={() => playTick(740)}
      className="group relative flex items-center justify-center rounded-2xl text-white shadow-lg"
    >
      <Icon className="h-5 w-5" />
      <span
        className="pointer-events-none absolute -top-9 scale-90 rounded-lg border px-2 py-0.5 font-mono text-[10px] whitespace-nowrap opacity-0 shadow-md transition-all group-hover:scale-100 group-hover:opacity-100"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-strong)",
          color: "var(--fg)",
        }}
      >
        {item.label}
      </span>
    </motion.div>
  );

  if (item.href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={item.href}
        onClick={() => playPop()}
        aria-label={item.label}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={() => {
        playPop();
        item.action?.();
      }}
      aria-label={item.label}
      className="hover:cursor-pointer"
    >
      {content}
    </button>
  );
}

export function SpatialDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <nav
      aria-label="Spatial dock navigation"
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 px-2 no-print"
    >
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="spatial-window flex h-16 items-end gap-2.5 rounded-3xl px-3.5 pb-2.5"
      >
        {DOCK_ITEMS.map((item) => (
          <DockIcon key={item.id} item={item} mouseX={mouseX} />
        ))}
      </motion.div>
    </nav>
  );
}
