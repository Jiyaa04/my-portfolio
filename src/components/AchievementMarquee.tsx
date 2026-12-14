import { useCallback, useEffect, useRef, useState } from "react";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import anchoringEventImg from "@/assets/gallery/anchoring-event.jpg";
import bestOutgoingStudentImg from "@/assets/gallery/Best_outgoing_student.jpeg";
import challengeXImg from "@/assets/gallery/Challenge_X.png";
import ibmHackathonImg from "@/assets/gallery/ibm-hackathon.jpg";
import iiitmHackathonImg from "@/assets/gallery/iiitm-hackathon.jpg";
import iuceeImg from "@/assets/gallery/IUCEE.png";
import mathCompetitionImg from "@/assets/gallery/math-competition.jpg";
import nvidiaCertImg from "@/assets/gallery/nvidia-cert.jpg";

const achievements: WorksWheelItem[] = [
  {
    title: "IBM WatsonX Hackathon – Top 50",
    image: ibmHackathonImg,
  },
  {
    title: "2nd Prize – Mathematical Model Making",
    image: mathCompetitionImg,
  },
  {
    title: "Top Performers – Data Science & ML Hackathon, IIITM Gwalior",
    image: iiitmHackathonImg,
  },
  {
    title: "Best Outgoing Student",
    image: bestOutgoingStudentImg,
  },
  {
    title: "Event Hosting",
    image: anchoringEventImg,
  },
  {
    title: "Nvidia Certification",
    image: nvidiaCertImg,
  },
  {
    title: "Challenge X (AI Challenge, George Mason University) – 1st Place",
    image: challengeXImg,
  },
  {
    title: "Leadership and Sustainability – IUCEE Foundation",
    image: iuceeImg,
  },
];

/** How many screens of scrolling each step of the wheel takes. Raise it to make
    the wheel turn more slowly per scroll, lower it to make it quicker. */
const SCREENS_PER_STEP = 0.5;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

/** The element that actually scrolls the page. Many layouts (an app shell with
    a fixed header/sidebar, say) scroll an inner <div>, not the window.
    Returns null for the window itself. */
function findScroller(el: HTMLElement): HTMLElement | null {
  let p = el.parentElement;
  while (p && p !== document.body && p !== document.documentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (
      (oy === "auto" || oy === "scroll" || oy === "overlay") &&
      p.scrollHeight > p.clientHeight + 1
    ) {
      return p;
    }
    p = p.parentElement;
  }
  return null;
}

/** The nearest ancestor `position: sticky` would stick against: the first one
    that is not `overflow: visible`. If that is not the element that really
    scrolls (e.g. an `overflow-x-hidden` wrapper that never scrolls), sticky
    silently does nothing, so the pin is done in JS instead. */
function findStickyHost(el: HTMLElement): HTMLElement | null {
  let p = el.parentElement;
  while (p && p !== document.body && p !== document.documentElement) {
    const cs = getComputedStyle(p);
    if (cs.overflowX !== "visible" || cs.overflowY !== "visible") return p;
    p = p.parentElement;
  }
  return null;
}

// How it works: no scroll hijacking at all. The section is several screens
// tall; inside it a screen-sized stage stays pinned while you scroll through
// the section, and how far you have scrolled turns the wheel. Before the stage
// is pinned the wheel just sits as a ring, so the animation can only start once
// the whole section is on screen - scrolling up from below plays it in reverse.
// It's ordinary scrolling, so the mouse wheel, scrollbar, touch and keys all
// work and the page can never get stuck.
const AchievementMarquee = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef(true);
  const progress = useRef(0);

  const [areaH, setAreaH] = useState(0);
  const [sticky, setSticky] = useState(true);

  const count = achievements.length;
  const h = areaH || (typeof window !== "undefined" ? window.innerHeight : 800);

  // Visible height of the scrolling area, and whether sticky will work here.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const measure = () => {
      const scroller = findScroller(el);
      scrollerRef.current = scroller;
      const canStick = findStickyHost(el) === scroller;
      stickyRef.current = canStick;
      setSticky(canStick);
      setAreaH(scroller ? scroller.clientHeight : window.innerHeight);
    };
    measure();
    const late = window.setTimeout(measure, 800); // after images/layout settle
    const ro = new ResizeObserver(measure);
    const scroller = findScroller(el);
    if (scroller) ro.observe(scroller);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      window.clearTimeout(late);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  // Scroll position -> wheel progress (and the JS pin when sticky can't work).
  useEffect(() => {
    const el = sectionRef.current;
    const pin = pinRef.current;
    if (!el || !pin) return;

    const update = () => {
      const scroller = scrollerRef.current;
      const top = scroller ? scroller.getBoundingClientRect().top : 0;
      const vh = scroller ? scroller.clientHeight : window.innerHeight;
      const rel = el.getBoundingClientRect().top - top;
      const range = el.offsetHeight - vh; // distance the stage stays pinned
      progress.current = range > 0 ? clamp(-rel / range, 0, 1) : 0;
      pin.style.transform = stickyRef.current
        ? ""
        : `translateY(${clamp(-rel, 0, Math.max(range, 0))}px)`;
    };

    update();
    // Scroll events don't bubble; capture them so any scroll container counts.
    window.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", update);
    };
  }, [areaH, sticky]);

  // Clicking an entry in the index scrolls to where that item is at the front.
  const onPick = useCallback(
    (index: number) => {
      const el = sectionRef.current;
      if (!el) return;
      const scroller = scrollerRef.current;
      const top = scroller ? scroller.getBoundingClientRect().top : 0;
      const vh = scroller ? scroller.clientHeight : window.innerHeight;
      const range = el.offsetHeight - vh;
      const sectionTop =
        (scroller ? scroller.scrollTop : window.scrollY) +
        (el.getBoundingClientRect().top - top);
      const y = sectionTop + ((index + 1) / count) * range;
      if (scroller) scroller.scrollTo({ top: y, behavior: "smooth" });
      else window.scrollTo({ top: y, behavior: "smooth" });
    },
    [count],
  );

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="relative w-full bg-background"
      style={{ height: h * (1 + count * SCREENS_PER_STEP) }}
    >
      <div
        ref={pinRef}
        className={sticky ? "sticky top-0" : undefined}
        style={{ height: h, willChange: sticky ? undefined : "transform" }}
      >
        <WorksWheel
          items={achievements}
          label="Achievements"
          progressRef={progress}
          onPick={onPick}
          className="h-full"
        />
      </div>
    </section>
  );
};

export default AchievementMarquee;