import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ASCII = [
  "     ██╗██╗██╗   ██╗ █████╗ ",
  "     ██║██║╚██╗ ██╔╝██╔══██╗",
  "     ██║██║ ╚████╔╝ ███████║",
  "██   ██║██║  ╚██╔╝  ██╔══██║",
  "╚█████╔╝██║   ██║   ██║  ██║",
  " ╚════╝ ╚═╝   ╚═╝   ╚═╝  ╚═╝",
];
const TOTAL = ASCII.reduce((n, l) => n + l.length, 0);

const Caret = () => (
  <span
    aria-hidden="true"
    className="loader-caret ml-0.5 inline-block h-[1.05em] w-[0.55em] bg-primary align-[-0.15em]"
  />
);

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [lines, setLines] = useState<string[]>([""]);
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);

  // keep the latest callback without restarting the typing when the parent re-renders
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        timers.push(window.setTimeout(res, ms));
      });

    setLines([""]);

    (async () => {
      await wait(reduce ? 0 : 250);
      for (let i = 0; i < ASCII.length; i++) {
        const line = ASCII[i];
        for (let c = 1; c <= line.length; c++) {
          if (cancelled) return;
          setLines((prev) => {
            const next = prev.slice();
            next[i] = line.slice(0, c);
            return next;
          });
          // uneven keystrokes read as typed by a person, not a loop
          if (!reduce) await wait(7 + Math.random() * 12);
        }
        if (cancelled) return;
        if (i < ASCII.length - 1) setLines((prev) => [...prev, ""]);
        await wait(reduce ? 0 : 50 + Math.random() * 60);
      }
      if (cancelled) return;
      setDone(true);
      await wait(reduce ? 300 : 700);
      if (cancelled) return;
      setLeaving(true);
      await wait(reduce ? 0 : 400);
      if (cancelled) return;
      onCompleteRef.current();
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  const typed = lines.reduce((n, l) => n + l.length, 0);
  const pct = Math.min(100, Math.round((typed / TOTAL) * 100));

  return (
    <motion.div
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background px-4"
      role="status"
      aria-label="Loading portfolio"
    >
      <style>{`
        .loader-caret{animation:loader-caret 1s steps(1) infinite}
        @keyframes loader-caret{0%,49%{opacity:1}50%,100%{opacity:0}}
        @media (prefers-reduced-motion: reduce){.loader-caret{animation:none}}
      `}</style>

      <div className="w-full max-w-md overflow-hidden rounded-md border border-border bg-card">
        <div className="border-b border-border px-4 py-2 font-mono text-xs text-muted-foreground">
          ~/jiya-portfolio
        </div>

        <div className="p-5 md:p-8">
          <div className="flex items-start gap-3">
            <span className="select-none font-mono text-sm text-muted-foreground">$</span>
            <pre className="m-0 whitespace-pre font-mono text-[11px] leading-tight text-primary sm:text-base md:text-xl">
              {lines.join("\n")}
              {!done && <Caret />}
            </pre>
          </div>

          {done && (
            <div className="mt-5 flex items-center gap-3 font-mono text-sm">
              <span className="text-muted-foreground">$</span>
              <span className="text-secondary">Loading portfolio...</span>
              <Caret />
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div className="h-[3px] flex-1 bg-border">
              <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
            </div>
            <span className="w-9 text-right font-mono text-xs tabular-nums text-muted-foreground">
              {pct}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;