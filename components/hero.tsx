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

const TITLE_SIZE = "clamp(2.4rem, 11.5vw, 17rem)";

// Video box: always 16:9, centred, with breathing room on every side
const BOX_WIDTH = "min(calc(100vw - 1.5rem), calc((100svh - 1.5rem) * 16 / 9))";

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
    const unmute = () => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      const send = (func: string, args: unknown[] = []) =>
        win.postMessage(JSON.stringify({ event: "command", func, args }), "*");
      send("unMute");
      send("setVolume", [100]);
      send("playVideo");
      ["pointerdown", "keydown", "touchend"].forEach((e) =>
        window.removeEventListener(e, unmute)
      );
    };
    ["pointerdown", "keydown", "touchend"].forEach((e) =>
      window.addEventListener(e, unmute, { passive: true })
    );
    return () =>
      ["pointerdown", "keydown", "touchend"].forEach((e) =>
        window.removeEventListener(e, unmute)
      );
  }, []);

  useLayoutEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prevBg = document.documentElement.style.background;
    document.documentElement.style.background = "#0f0f0f";
    document.body.style.background = "#0f0f0f";

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set([titleRef.current, tagRef.current], {
          filter: "blur(0px)",
          force3D: true,
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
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
          .to(groupRef.current, { scale: 0.5, ease: "power1.inOut", duration: 0.8 }, 0)
          .to(titleRef.current, { filter: "blur(28px)", ease: "power1.in", duration: 0.8 }, 0)
          .to(tagRef.current, { filter: "blur(18px)", autoAlpha: 0, duration: 0.3 }, 0)
          .to({}, { duration: 0.2 }, 0.8); // hold
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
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
    <section id={id} className={`${inter.className} overflow-x-clip bg-[#0f0f0f] text-white antialiased`}>
      {/* Hero: tall runway with a sticky 100svh stage inside */}
      <div ref={wrapRef} className="relative h-[400svh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0f0f0f]">
          {/* Layer 2 (top): video rises from the bottom and covers the text */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={boxRef}
              className="pointer-events-auto aspect-video overflow-hidden rounded-xl bg-black shadow-2xl will-change-transform sm:rounded-2xl"
              style={{ width: BOX_WIDTH, transform: "translateY(100vh)" }}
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
           <div ref={groupRef} className="absolute inset-0 flex items-center justify-center will-change-transform">
            <h1
              ref={titleRef}
              className="whitespace-nowrap font-medium uppercase leading-none tracking-[-0.045em] will-change-[filter]"
              style={{ fontSize: TITLE_SIZE }}
            >
              Kaci Smith
            </h1>
            <p
              ref={tagRef}
              className="absolute left-0 right-0 font-medium uppercase tracking-tight will-change-[filter]"
              style={{
                fontSize: "clamp(0.6rem, 1.3vw, 1.1rem)",
                top: `calc(50% + ${TITLE_SIZE} * 0.5 + 1.25rem)`,
              }}
            >
              Motion. Storytelling. Creative Leadership.
            </p>
           </div>
          </div>
        </div>
      </div>

      {/* Everything after the hero: replace with your own sections */}
      <section className="relative z-30 flex min-h-[100svh] items-center justify-center bg-[#0f0f0f] px-6">
        <p className="text-sm uppercase tracking-widest text-white/50">
          Your next section goes here
        </p>
      </section>
    </section>
  );
}