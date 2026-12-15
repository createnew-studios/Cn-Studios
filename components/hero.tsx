"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const inter = Inter({ subsets: ["latin"], display: "swap" });

const VIDEO_ID = "wYlIIqKtxz8";

const EMBED_SRC =
  `https://www.youtube.com/embed/${VIDEO_ID}` +
  `?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=1&playsinline=1` +
  `&enablejsapi=1&modestbranding=1&rel=0&iv_load_policy=3`;

/**
 * COLOUR THEME
 *  Background #071E23 · Surface #10343A · Text #F4EFE6 · Accent #FFD3AE · Muted #A9C0BB
 *  (Tailwind arbitrary values below, e.g. bg-[#071E23]. Search and replace to change.)
 */
const TITLE_SIZE = "clamp(2.4rem, 11.5vw, 17rem)";

/**
 * VIDEO FRAME SIZE PER SCREEN (edit these class strings)
 *  - phones (< 768px):   16:9 frame, 0.75rem margin on each side
 *  - tablets (≥ 768px):  fills the screen minus 2rem sides / 3.5rem top+bottom
 *  - desktop (≥ 1024px): fills the screen minus 4rem sides / 5rem top+bottom
 * Tailwind needs full class names written out, so don't build these dynamically.
 */
const BOX_CLASSES = [
  // phones
  "w-[calc(100vw-1.5rem)] aspect-video rounded-lg",
  // tablets
  "md:aspect-auto md:w-[calc(100vw-4rem)] md:h-[calc(100svh-7rem)] md:rounded-xl",
  // desktop
  "lg:w-[calc(100vw-8rem)] lg:h-[calc(100svh-10rem)]",
].join(" ");

type HeroProps = { id?: string };

export default function KaciSmithHero({ id }: HeroProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);

  // Unmute on the first real user gesture (browsers won't allow it earlier)
  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchend"];
    const unmute = () => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      const send = (func: string, args: unknown[] = []) =>
        win.postMessage(JSON.stringify({ event: "command", func, args }), "*");
      send("unMute");
      send("setVolume", [100]);
      send("playVideo");
      events.forEach((e) => window.removeEventListener(e, unmute));
    };
    events.forEach((e) => window.addEventListener(e, unmute, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, unmute));
  }, []);

  useLayoutEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prevBg = document.documentElement.style.background;
    document.documentElement.style.background = "#071E23";
    document.body.style.background = "#071E23";

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set([titleRef.current, tagRef.current], {
          filter: "blur(0px)",
          force3D: true,
        });

        // Smaller screens: a bit less scroll distance, a slightly stronger text shrink
        const isMobile = window.matchMedia("(max-width: 767px)").matches;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true, // recalculates on resize / rotation
          },
        });

        // Video travels up from below the screen into the centre
        tl.fromTo(
          boxRef.current,
          { y: () => window.innerHeight, force3D: true },
          { y: 0, ease: "power2.inOut", duration: 0.8 },
          0
        )
          // Text stays centred but shrinks and blurs as the video covers it
          .to(groupRef.current, { scale: isMobile ? 0.6 : 0.5, ease: "power1.inOut", duration: 0.7 }, 0)
          .to(titleRef.current, { filter: `blur(${isMobile ? 10 : 24}px)`, ease: "power1.in", duration: 0.8 }, 0)
          .to(tagRef.current, { filter: "blur(18px)", autoAlpha: 0, duration: 0.6 }, 0)
          .to({}, { duration: 0 }, 0); // hold
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(boxRef.current, { y: 0 });
        gsap.set(titleRef.current, { filter: "blur(10px)" });
        gsap.set(tagRef.current, { autoAlpha: 0 });
      });
    }, wrapRef);

    return () => {
      ctx.revert();
      document.documentElement.style.background = prevBg;
    };
  }, []);

  return (
    <section
      id={id}
      className={`${inter.className} overflow-x-clip bg-[#071E23] text-[#F4EFE6] antialiased`}
    >
      {/* Hero: tall runway with a sticky 100svh stage inside */}
      <div ref={wrapRef} className="relative h-[300svh] md:h-[400svh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#071E23]">
          {/* Layer 2 (top): video rises from the bottom and covers the text */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={boxRef}
              className={`pointer-events-auto overflow-hidden bg-[#10343A] shadow-2xl ring-1 ring-[#FFD3AE]/15 will-change-transform ${BOX_CLASSES}`}
              style={{ transform: "translateY(100vh)" }}
            >
              <iframe
                ref={iframeRef}
                title="Kaci Smith 2026 showreel"
                src={EMBED_SRC}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>

          {/* Layer 1: typography, stationary in the centre, sits behind the video */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
            <div
              ref={groupRef}
              className="absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <h1
                ref={titleRef}
                className="whitespace-nowrap font-medium uppercase leading-none tracking-[-0.045em] will-change-[filter]"
                style={{ fontSize: "clamp(2rem, 8vw, 10rem)" }}
              >
                Create New
              </h1>
              <p
                ref={tagRef}
                className="absolute left-0 right-0 px-4 font-medium text-[#FFD3AE] uppercase tracking-tight will-change-[filter]"
                style={{
                  fontSize: "clamp(0.6rem, 1.3vw, 4rem)",
                  top: `calc(50% + ${TITLE_SIZE} * 0.5 + 1.25rem)`,
                }}
              >
                Motion. Storytelling. Creative Leadership.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}