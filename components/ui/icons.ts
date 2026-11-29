import {
  BadgeCheck,
  ChartColumn,
  BrainCircuit,
  Calculator,
  Laptop,
  Presentation,
  LockKeyhole,
  BookImage,
  Bot,
  Boxes,
  CalendarDays,
  CircuitBoard,
  Code2,
  Cpu,
  GraduationCap,
  Hammer,
  House,
  Lightbulb,
  LifeBuoy,
  MapPin,
  NotebookPen,
  Package,
  PencilRuler,
  Plug,
  Radar,
  Rocket,
  School,
  ShieldCheck,
  Sun,
  Timer,
  Trophy,
  User,
  Users,
  UsersRound,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Content files refer to icons by a short name (e.g. `icon: "robot"`).
 * Add a new name here to make it available everywhere.
 */
export const icons: Record<string, LucideIcon> = {
  // skills and topics
  circuit: Zap,
  code: Code2,
  ai: BrainCircuit,
  data: ChartColumn,
  maths: Calculator,
  lock: LockKeyhole,
  online: Laptop,
  teacher: Presentation,
  robot: Bot,
  sensor: Radar,
  design: PencilRuler,
  team: UsersRound,
  arduino: Cpu,
  // reasons and approach
  hands: Hammer,
  local: MapPin,
  kit: Package,
  timetable: CalendarDays,
  parents: Users,
  progress: NotebookPen,
  // programmes and audiences
  school: School,
  club: Users,
  camp: Sun,
  pilot: Rocket,
  home: House,
  learner: User,
  pupils: GraduationCap,
  teams: UsersRound,
  instructors: BadgeCheck,
  // pilot "achievable" points
  tested: ShieldCheck,
  plug: Plug,
  guide: BookImage,
  help: LifeBuoy,
  // kits
  starter: Lightbulb,
  sensors: Radar,
  classroom: Boxes,
  parts: Wrench,
  board: CircuitBoard,
  // one-on-one
  pace: Timer,
  support: LifeBuoy,
  project: Wrench,
  trophy: Trophy,
};

export function iconFor(name: string): LucideIcon {
  return icons[name] ?? Lightbulb;
}
