
"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import YouTubePlayer from "youtube-player";

gsap.registerPlugin(ScrollTrigger);

const inter = Inter({ subsets: ["latin"], display: "swap" });

const VIDEO_ID = "wYlIIqKtxz8";

const EMBED_SRC =
  `https://www.youtube.com/embed/${VIDEO_ID}` +
  `?autoplay=0&mute=1&loop=1&playlist=${VIDEO_ID}` +
  `&controls=1&playsinline=1&enablejsapi=1` +
  `&modestbranding=1&rel=0&iv_load_policy=3`;

const TITLE_SIZE = "clamp(2.4rem, 11.5vw, 17rem)";

const BOX_CLASSES = [
  "w-[calc(100vw-1.5rem)] aspect-video rounded-lg",
  "md:aspect-auto md:w-[calc(100vw-4rem)] md:h-[calc(100svh-7rem)] md:rounded-xl",
  "lg:w-[calc(100vw-8rem)] lg:h-[calc(100svh-10rem)]",
].join(" ");

type HeroProps = { id?: string };

const TITLE = "CREATE NEW";

// Required video visibility before playback
const VIDEO_VISIBILITY = 0.7;

export default function KaciSmithHero({ id }: HeroProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);

  // ----------------------------------
  // VIDEO VIEWPORT PLAYBACK
  // ----------------------------------

  useEffect(() => {
    const box = boxRef.current;
    const container = playerRef.current;

    if (!box || !container) return;

    const iframe = document.createElement("iframe");

    iframe.src =
      EMBED_SRC +
      `&origin=${encodeURIComponent(window.location.origin)}`;

    iframe.title = "Create New showreel";

    iframe.allow =
      "autoplay; encrypted-media; picture-in-picture; fullscreen";

    iframe.allowFullscreen = true;
    iframe.className = "h-full w-full border-0";

    container.appendChild(iframe);

    const player = YouTubePlayer(iframe);

    let isVisible = false;
    let isPlaying: boolean | null = null;
    let isReady = false;
    let disposed = false;

    const syncPlayback = () => {
      if (!isReady || disposed) return;

      const shouldPlay =
        isVisible &&
        document.visibilityState === "visible";

      if (shouldPlay === isPlaying) return;

      isPlaying = shouldPlay;

      if (shouldPlay) {
        void player.playVideo();
      } else {
        void player.pauseVideo();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible =
          entry.isIntersecting &&
          entry.intersectionRatio >= VIDEO_VISIBILITY;

        syncPlayback();
      },
      {
        root: null,
        threshold: [0, VIDEO_VISIBILITY, 1],
      }
    );

    observer.observe(box);

    // Muted autoplay is supported by most browsers
    void player.mute().then(() => {
      if (disposed) return;

      isReady = true;
      syncPlayback();
    });

    // Pause when the user switches browser tabs
    document.addEventListener(
      "visibilitychange",
      syncPlayback
    );

    return () => {
      disposed = true;

      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        syncPlayback
      );

      void player.destroy();

      iframe.remove();
    };
  }, []);

  // ----------------------------------
  // GSAP ANIMATIONS
  // ----------------------------------

  useLayoutEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    const prevBg =
      document.documentElement.style.background;

    const prevBodyBg =
      document.body.style.background;

    document.documentElement.style.background = "#071E23";
    document.body.style.background = "#071E23";

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // ----------------------------------
      // LETTER ENTRANCE ANIMATION
      // ----------------------------------

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = gsap.utils.toArray<HTMLElement>(
          ".hero-letter"
        );

        gsap.set(letters, {
          yPercent: 120,
          autoAlpha: 0,
        });

        const entrance = gsap.timeline({
          delay: 0.2,
          paused: true,
        });

        entrance.to(letters, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 3,
          stagger: 0.1,
          ease: "power4.out",
        });

        let cancelled = false;

        document.fonts.ready.then(() => {
          if (!cancelled) {
            entrance.play(0);
          }
        });

        return () => {
          cancelled = true;
          entrance.kill();
        };
      });

      // ----------------------------------
      // VIDEO SCROLL ANIMATION
      // ----------------------------------

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set([titleRef.current, tagRef.current], {
          filter: "blur(0px)",
          force3D: true,
        });

        const isMobile = window.matchMedia(
          "(max-width: 767px)"
        ).matches;

        const tl = gsap.timeline({
          defaults: {
            ease: "none",
          },

          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          boxRef.current,
          {
            y: () => window.innerHeight,
            force3D: true,
          },
          {
            y: 0,
            ease: "power2.inOut",
            duration: 0.8,
          },
          0
        )
          .to(
            groupRef.current,
            {
              scale: isMobile ? 0.6 : 0.5,
              ease: "power1.inOut",
              duration: 0.7,
            },
            0
          )
          .to(
            titleRef.current,
            {
              filter: `blur(${isMobile ? 10 : 24}px)`,
              ease: "power1.in",
              duration: 0.8,
            },
            0
          )
          .to(
            tagRef.current,
            {
              filter: "blur(18px)",
              autoAlpha: 0,
              duration: 0.6,
            },
            0
          )
          .to({}, { duration: 0 }, 0);
      });

      // ----------------------------------
      // REDUCED MOTION
      // ----------------------------------

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(boxRef.current, {
          y: 0,
        });

        gsap.set(titleRef.current, {
          filter: "blur(10px)",
        });

        gsap.set(tagRef.current, {
          autoAlpha: 0,
        });

        gsap.set(".hero-letter", {
          yPercent: 0,
          autoAlpha: 1,
        });
      });
    }, wrapRef);

    return () => {
      mm.revert();
      ctx.revert();

      document.documentElement.style.background = prevBg;
      document.body.style.background = prevBodyBg;
    };
  }, []);

  return (
    <section
      id={id}
      className={`${inter.className} overflow-x-clip bg-[#071E23] text-[#F4EFE6] antialiased`}
    >
      {/* HERO RUNWAY */}
      <div
        ref={wrapRef}
        className="relative h-[300svh] md:h-[400svh]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#071E23]">

          {/* VIDEO LAYER */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={boxRef}
              className={`pointer-events-auto overflow-hidden bg-[#10343A] shadow-2xl ring-1 ring-[#FFD3AE]/15 will-change-transform ${BOX_CLASSES}`}
              style={{
                transform: "translateY(100vh)",
              }}
            >
              <div
                ref={playerRef}
                className="h-full w-full"
              />
            </div>
          </div>

          {/* TYPOGRAPHY LAYER */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
            <div
              ref={groupRef}
              className="absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <h1
                ref={titleRef}
                aria-label={TITLE}
                className="relative whitespace-nowrap font-medium uppercase leading-none tracking-[-0.045em] md:tracking-[-0.06em]"
                style={{
                  fontSize: "clamp(2rem, 8vw, 10rem)",
                }}
              >
                {/* LETTER CLIPPING CONTAINER */}
                <span className="relative inline-flex overflow-hidden">
                  {TITLE.split("").map((letter, index) => (
                    <span
                      key={index}
                      className="hero-letter inline-block"
                      aria-hidden="true"
                      style={{
                        marginRight:
                          letter === " " ? "0.25em" : undefined,
                        willChange: "transform, opacity",
                      }}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </span>
                  ))}
                </span>

                {/* UNDERLINE IN FRONT OF LETTERS */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 z-10 h-[2px] md:h-[3px] bg-[#FFD3AE]/60"
                  style={{
                    bottom: "-0.02em",
                  }}
                />
              </h1>

              {/* TAGLINE */}
              <p
                ref={tagRef}
                className="absolute left-0 right-0 px-4 font-medium text-[#FFD3AE] uppercase tracking-tight will-change-[filter]"
                style={{
                  fontSize: "clamp(0.6rem, 1.3vw, 4rem)",
                  top: `calc(50% + ${TITLE_SIZE} * 0.5 + 1.25rem)`,
                }}
              >
                Every frame is something we've built.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
