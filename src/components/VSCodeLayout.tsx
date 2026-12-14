import { memo, useEffect, useRef, useState, ReactNode } from "react";
import {
  Files,
  Search,
  GitBranch,
  Play,
  Blocks,
  ChevronDown,
  FileCode2,
  X,
  Minus,
  Square,
  Bell,
  Check,
} from "lucide-react";

export const FILES = [
  { id: "home", name: "main.py" },
  { id: "about", name: "about.py" },
  { id: "education", name: "education.py" },
  { id: "experience", name: "experience.py" },
  { id: "skills", name: "skills.py" },
  { id: "projects", name: "projects.py" },
  { id: "research", name: "research.py" },
  { id: "achievements", name: "achievements.py" },
  { id: "contact", name: "contact.py" },
];

const LINE_HEIGHT = 20;

// Line numbers (sirf decoration) – memo taaki scroll pe re-render na ho
const Gutter = memo(() => (
  <div
    aria-hidden
    className="pointer-events-none absolute left-0 top-0 bottom-0 z-20 hidden w-12 select-none overflow-hidden border-r border-border/60 bg-background lg:block"
  >
    {Array.from({ length: 700 }, (_, i) => (
      <div
        key={i}
        className="pr-3 text-right font-mono text-xs text-muted-foreground/60"
        style={{ height: LINE_HEIGHT, lineHeight: `${LINE_HEIGHT}px` }}
      >
        {i + 1}
      </div>
    ))}
  </div>
));

const VSCodeLayout = ({ children }: { children: ReactNode }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [active, setActive] = useState("home");
  const [line, setLine] = useState(1);

  // Scroll ke saath "Ln" + active section dono update honge
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setLine(Math.floor(root.scrollTop / LINE_HEIGHT) + 1);

        // Agar bilkul bottom tak scroll ho gaya toh last section (contact) active karo
        if (root.scrollTop + root.clientHeight >= root.scrollHeight - 20) {
          setActive(FILES[FILES.length - 1].id);
          return;
        }

        const rootTop = root.getBoundingClientRect().top;
        // Viewport ke upper-middle (~35%) ko reference point maano
        const triggerPoint = rootTop + root.clientHeight * 0.35;

        let currentId = FILES[0].id;
        for (const f of FILES) {
          // querySelectorAll isliye taaki duplicate id (achievements) ho toh sab check ho sakein
          const els = root.querySelectorAll(`[id="${f.id}"]`);
          els.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerPoint) {
              currentId = f.id;
            }
          });
        }

        setActive(currentId);
      });
    };

    onScroll();
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile/small screen par active tab ko auto-scroll karke view mein rakhega
  useEffect(() => {
    tabRefs.current[active]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [active]);

  const goTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const activeFile = FILES.find((f) => f.id === active) ?? FILES[0];

  return (
    <div className="vscode-theme flex h-screen flex-col overflow-hidden bg-background text-foreground">
      {/* Title bar */}
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-border bg-[hsl(0_0%_1%)] px-3 text-xs text-muted-foreground">
        <div className="hidden items-center gap-4 md:flex">
          {["File", "Edit", "Selection", "View", "Go", "Run", "Terminal", "Help"].map((m) => (
            <span key={m} className="cursor-default hover:text-foreground">
              {m}
            </span>
          ))}
        </div>
        <div className="mx-auto rounded-md border border-border bg-card px-12 py-1 font-mono md:absolute md:left-1/2 md:-translate-x-1/2 md:mx-0">
          jiya-portfolio
        </div>
        <div className="ml-auto hidden items-center gap-4 md:flex">
          <Minus className="h-3.5 w-3.5" />
          <Square className="h-3 w-3" />
          <X className="h-3.5 w-3.5" />
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Activity bar */}
        <div className="hidden w-12 shrink-0 flex-col items-center gap-5 border-r border-border bg-[hsl(0_0%_1%)] py-3 md:flex">
          <Files className="h-6 w-6 text-foreground" />
          <Search className="h-6 w-6 text-muted-foreground" />
          <GitBranch className="h-6 w-6 text-muted-foreground" />
          <Play className="h-6 w-6 text-muted-foreground" />
          <Blocks className="h-6 w-6 text-muted-foreground" />
        </div>

        {/* Sidebar = NAVBAR */}
        <aside className="hidden w-48 shrink-0 flex-col border-r border-border bg-[hsl(0_0%_1%)] md:flex">
          <div className="px-4 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
            Explorer
          </div>
          <div className="flex items-center gap-1 px-2 py-1 text-xs font-bold uppercase text-foreground">
            <ChevronDown className="h-4 w-4" /> jiya-portfolio
          </div>
          <div className="flex items-center gap-1 px-5 py-1 text-sm text-foreground/80">
            <ChevronDown className="h-4 w-4" /> sections
          </div>
          <nav className="flex flex-col">
            {FILES.map((f) => {
              const isActive = f.id === active;
              return (
                <button
                  key={f.id}
                  onClick={() => goTo(f.id)}
                  className={`flex items-center gap-2 py-0.5 pl-8 pr-2 text-left font-mono text-sm transition-colors ${
                    isActive
                      ? "border-l-2 border-primary bg-primary/15 font-medium text-foreground"
                      : "border-l-2 border-transparent text-foreground/70 hover:bg-muted/60"
                  }`}
                >
                  <FileCode2 className="h-4 w-4 shrink-0 text-yellow-400" />
                  {f.name}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Editor */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Tabs (mobile pe yehi navbar ka kaam karega) */}
          <div className="flex shrink-0 overflow-x-auto border-b border-border bg-[hsl(0_0%_10%)] [scrollbar-width:none]">
            {FILES.map((f) => {
              const isActive = f.id === active;
              return (
                <button
                  key={f.id}
                  ref={(el) => {
                    tabRefs.current[f.id] = el;
                  }}
                  onClick={() => goTo(f.id)}
                  className={`flex shrink-0 items-center gap-2 border-r border-border px-3 py-1 font-mono text-xs ${
                    isActive
                      ? "border-t-2 border-t-primary bg-background text-foreground"
                      : "border-t-2 border-t-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5 text-yellow-400" />
                  {f.name}
                </button>
              );
            })}
          </div>

          {/* Breadcrumb */}
          <div className="shrink-0 border-b border-border/50 px-4 py-1 font-mono text-xs text-muted-foreground">
            jiya-portfolio &gt; sections &gt;{" "}
            <span className="text-foreground/80">{activeFile.name}</span>
          </div>

          {/* Scrollable content */}
          <div ref={scrollRef} className="vsc-scroll relative flex-1 overflow-y-auto scroll-smooth">
            <div className="relative lg:pl-12">
              <Gutter />
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex h-6 shrink-0 items-center justify-between bg-[#007acc] px-3 font-mono text-[11px] text-white">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <GitBranch className="h-3 w-3" /> main
          </span>
          <span className="hidden items-center gap-1 sm:flex">
            <Check className="h-3 w-3" /> 0 errors
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>Ln {line}, Col 1</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden sm:inline">Python 3.12</span>
          <Bell className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
};

export default VSCodeLayout;