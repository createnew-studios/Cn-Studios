
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  X,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  Youtube,
  ArrowUpRight,
} from "lucide-react";

import Footer from "@/components/footer";

// ==================== TYPES ====================

type Work = {
  title: string;
  poster?: string;
  video?: string;
  url?: string;
};

type WorkGroup = {
  title: string;
  description: string;
  vertical?: boolean;
  items: Work[];
};

type ActiveVideo = {
  groupIndex: number;
  itemIndex: number;
};

// ==================== VIDEO DATA ====================

const groups: WorkGroup[] = [
  {
    title: "Short-form Videos",
    description: "Vertical map storytelling and geography shorts.",
    vertical: true,
    items: [
      {
        title: "Hardest U.S. States to Invade",
        video: "/shortVideos/short-video1.mp4",
      },
      {
        title: "China War With America",
        video: "/shortVideos/short-video2.mp4",
      },
      {
        title: "Why North Korea Doesn't Mess With America",
        video: "/shortVideos/short-video3.mp4",
      },
      {
        title: "Invisible Plane Highway",
        video: "/shortVideos/short-video4.mp4",
      },
      {
        title: "No Planes Over Tibet",
        video: "/shortVideos/short-video5.mp4",
      },
    ],
  },
  {
    title: "Long-form Videos",
    description: "Full-length visual storytelling and documentary edits.",
    items: [
      {
        title: "Map animation workflow",
        poster: "/mapImages/1.jpg",
        url: "https://youtu.be/_89YYh8vEWQ",
      },
      {
        title: "Cinematic documentary animation",
        poster: "/mapImages/13.jpg",
        url: "https://youtu.be/zZdhnt3rEK0",
      },
    ],
  },
  {
    title: "Documentary Map Reel",
    description: "Custom cartography, geographic visuals and map styles.",
    items: [4, 5, 6, 7, 8].map((n) => ({
      title: "Map style " + n,
      poster: "/mapImages/" + n + ".jpg",
    })),
  },
  {
    title: "Motion Graphics",
    description: "Cinematic motion and creative editing.",
    items: [
      {
        title: "Real estate animation",
        poster: "/mapImages/10.jpg",
        url: "https://www.youtube.com/watch?v=etUM_GKxEEU",
      },
    ],
  },
];

// ==================== HELPERS ====================

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.split("/")[1];
    }

    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.split("/")[2];
    }

    if (parsed.pathname.startsWith("/embed/")) {
      return parsed.pathname.split("/")[2];
    }

    return parsed.searchParams.get("v");
  } catch {
    return null;
  }
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}

const glassButton =
  "flex shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-white/25 active:scale-95 disabled:cursor-not-allowed disabled:opacity-25";

// ==================== VIDEO GALLERY ====================

function Gallery({
  group,
  onOpen,
}: {
  group: WorkGroup;
  onOpen: (index: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    const update = () => {
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(
        el.scrollLeft + el.clientWidth < el.scrollWidth - 5
      );
    };

    update();

    el.addEventListener("scroll", update, { passive: true });

    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const scroll = (direction: number) => {
    const el = track.current;

    if (el) {
      el.scrollBy({
        left: direction * el.clientWidth * 0.8,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="border-t border-white/[0.08] py-7 md:py-9">
      {/* Section heading */}

      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight md:text-3xl">
            {group.title}
          </h2>

          <p className="mt-2 hidden text-sm text-white/40 md:block">
            {group.description}
          </p>
        </div>

        {/* Navigation arrows */}

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
            aria-label={`Previous ${group.title}`}
            className={`${glassButton} h-10 w-10 md:h-12 md:w-12`}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
            aria-label={`Next ${group.title}`}
            className={`${glassButton} h-10 w-10 md:h-12 md:w-12`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal video track */}

      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {group.items.map((item, index) => {
          const playable = Boolean(item.video || item.url);

          return (
            <button
              type="button"
              key={`${item.title}-${index}`}
              onClick={() => onOpen(index)}
              aria-label={
                playable ? `Play ${item.title}` : `View ${item.title}`
              }
              className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl bg-[#252525] text-left outline-none ring-white/30 focus-visible:ring-2 ${
                group.vertical
                  ? "aspect-[9/16] w-[44%] sm:w-[30%] lg:w-[calc((100%-60px)/4)] xl:w-[calc((100%-80px)/5)]"
                  : "aspect-video w-[85%] sm:w-[48%] lg:w-[calc((100%-40px)/3)]"
              }`}
            >
              {/* Thumbnail image */}

              {item.poster ? (
                <Image
                  src={item.poster}
                  alt={item.title}
                  fill
                  sizes={
                    group.vertical
                      ? "(max-width: 640px) 45vw, 20vw"
                      : "(max-width: 640px) 85vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : item.video ? (
                /* Display a video frame without playing the video */

                <video
                  src={`${item.video}#t=0.1`}
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : null}

              {/* Gradient overlay */}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/10" />

              {/* Play button */}

              {playable && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className={`${glassButton} h-14 w-14 group-hover:scale-110 group-hover:bg-white/25 md:h-16 md:w-16`}
                  >
                    <Play
                      size={24}
                      fill="currentColor"
                      className="ml-1"
                    />
                  </span>
                </div>
              )}

              {/* Image preview icon */}

              {!playable && (
                <span className="absolute right-4 top-4 rounded-full bg-black/40 p-3 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                  <Maximize size={18} />
                </span>
              )}

              {/* Video title */}

              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className="text-sm font-semibold leading-snug text-white md:text-lg">
                  {item.title}
                </h3>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// ==================== LOCAL VIDEO PLAYER ====================

function LocalVideoPlayer({ item }: { item: Work }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const handleFullscreen = () => {
      setFullscreen(
        document.fullscreenElement === playerRef.current
      );
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreen
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreen
      );
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  const skip = (seconds: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = Math.max(
      0,
      Math.min(video.duration, video.currentTime + seconds)
    );
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (playerRef.current?.requestFullscreen) {
        await playerRef.current.requestFullscreen();
      } else {
        const video = videoRef.current as
          | (HTMLVideoElement & {
              webkitEnterFullscreen?: () => void;
            })
          | null;

        video?.webkitEnterFullscreen?.();
      }
    } catch {
      // The overlay remains available if fullscreen is unsupported.
    }
  };

  const progress =
    duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={playerRef}
      className="group/player relative h-full w-full overflow-hidden bg-black"
    >
      {/* Actual video */}

      <video
        ref={videoRef}
        src={item.video}
        poster={item.poster}
        autoPlay
        playsInline
        preload="auto"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setError(true)}
        onTimeUpdate={(e) =>
          setCurrentTime(e.currentTarget.currentTime)
        }
        onLoadedMetadata={(e) =>
          setDuration(e.currentTarget.duration)
        }
        onDurationChange={(e) =>
          setDuration(e.currentTarget.duration)
        }
        className="h-full w-full cursor-pointer object-contain"
      />

      {/* Top gradient and title */}

      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-5 pb-16 pt-6">
        <h3 className="text-base font-semibold text-white md:text-xl">
          {item.title}
        </h3>
      </div>

      {/* Center playback controls */}

      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center gap-5 transition-opacity duration-300 ${
          playing
            ? "opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100"
            : "opacity-100"
        }`}
      >
        {/* Rewind */}

        <button
          type="button"
          onClick={() => skip(-10)}
          aria-label="Rewind 10 seconds"
          className={`${glassButton} pointer-events-auto relative h-12 w-12 md:h-14 md:w-14`}
        >
          <RotateCcw size={26} />

          <span className="absolute mt-1 text-[9px] font-bold">
            10
          </span>
        </button>

        {/* Play / Pause */}

        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className={`${glassButton} pointer-events-auto h-16 w-16 md:h-20 md:w-20`}
        >
          {playing ? (
            <Pause size={30} fill="currentColor" />
          ) : (
            <Play
              size={30}
              fill="currentColor"
              className="ml-1"
            />
          )}
        </button>

        {/* Forward */}

        <button
          type="button"
          onClick={() => skip(10)}
          aria-label="Forward 10 seconds"
          className={`${glassButton} pointer-events-auto relative h-12 w-12 md:h-14 md:w-14`}
        >
          <RotateCw size={26} />

          <span className="absolute mt-1 text-[9px] font-bold">
            10
          </span>
        </button>
      </div>

      {/* Bottom video controls */}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-5 pt-16">
        <div className="flex items-center gap-3">
          {/* Volume */}

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
            className={`${glassButton} h-10 w-10 md:h-12 md:w-12`}
          >
            {muted ? (
              <VolumeX size={19} />
            ) : (
              <Volume2 size={19} />
            )}
          </button>

          {/* Current time */}

          <span className="shrink-0 text-xs font-semibold tabular-nums">
            {formatTime(currentTime)}
          </span>

          {/* Progress bar */}

          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.01}
            value={currentTime}
            aria-label="Video progress"
            onChange={(e) => {
              if (videoRef.current) {
                const time = Number(e.target.value);

                videoRef.current.currentTime = time;
                setCurrentTime(time);
              }
            }}
            style={{
              background: `linear-gradient(to right, white ${progress}%, rgba(255,255,255,0.35) ${progress}%)`,
            }}
            className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full accent-white [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />

          {/* Duration */}

          <span className="shrink-0 text-xs font-semibold tabular-nums">
            {formatTime(duration)}
          </span>

          {/* Fullscreen */}

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              fullscreen ? "Exit fullscreen" : "Enter fullscreen"
            }
            className={`${glassButton} h-10 w-10 md:h-12 md:w-12`}
          >
            {fullscreen ? (
              <Minimize size={12} />
            ) : (
              <Maximize size={12} />
            )}
          </button>
        </div>
      </div>

      {/* Video loading error */}

      {error && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/90 p-6 text-center">
          <div>
            <p className="font-semibold">Video unavailable</p>
            <p className="mt-2 break-all text-sm text-white/50">
              Check the video path: {item.video}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== YOUTUBE PLAYER ====================

function YouTubePlayer({ item }: { item: Work }) {
  const videoId = getYouTubeId(item.url || "");

  return (
    <div className="flex w-full flex-col bg-[#111111]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <h3 className="text-sm font-semibold md:text-lg">
          {item.title}
        </h3>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#FF0033] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#d90029] md:text-sm"
        >
          <Youtube size={19} />
          Watch on YouTube
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="relative aspect-video w-full bg-black">
        {videoId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            Invalid YouTube video URL
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== FULLSCREEN VIDEO MODAL ====================

function VideoModal({
  active,
  onClose,
  onNavigate,
}: {
  active: ActiveVideo;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}) {
  const group = groups[active.groupIndex];
  const item = group.items[active.itemIndex];

  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const canGoPrevious = active.itemIndex > 0;
  const canGoNext = active.itemIndex < group.items.length - 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!document.fullscreenElement) {
          onClose();
        }

        return;
      }

      if (event.key === "Tab") {
        const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input, iframe, [tabindex="0"]'
        );

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }

      if (
        event.target instanceof HTMLInputElement ||
        document.fullscreenElement
      ) {
        return;
      }

      if (event.key === "ArrowLeft" && canGoPrevious) {
        event.preventDefault();
        onNavigate(-1);
      }

      if (event.key === "ArrowRight" && canGoNext) {
        event.preventDefault();
        onNavigate(1);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, onNavigate, canGoPrevious, canGoNext]);

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 px-24 py-24 text-white backdrop-blur-md md:px-20"
      onClick={onClose}
    >
      {/* Modal animation */}

      <style>{`
        @keyframes videoModalIn {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>

      {/* Player wrapper */}

      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-w-full items-center justify-center ${
  group.vertical
    ? "w-[min(82vw,calc(86dvh*0.5625))] md:w-[min(70vw,calc(90dvh*0.5625))]"
    : "w-full max-w-[min(900px,calc((90dvh_-_180px)*1.77778))]"
}`}
        style={{
          animation: "videoModalIn 0.3s ease-out both",
        }}
      >
        {/* Close button */}

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className={`${glassButton} absolute -right-2 -top-3 z-50 h-10 w-10 md:-right-16 md:top-0 md:h-12 md:w-12`}
        >
          <X size={22} />
        </button>

        {/* Previous video */}

        <button
          type="button"
          onClick={() => onNavigate(-1)}
          disabled={!canGoPrevious}
          aria-label="Previous video"
          className={`${glassButton} absolute -left-4 top-1/2 z-40 h-9 w-9 -translate-y-1/2 md:-left-[72px] md:h-12 md:w-12`}
        >
          <ChevronLeft size={22} />
        </button>

        {/* Next video */}

        <button
          type="button"
          onClick={() => onNavigate(1)}
          disabled={!canGoNext}
          aria-label="Next video"
          className={`${glassButton} absolute -right-4 top-1/2 z-40 h-9 w-9 -translate-y-1/2 md:-right-[72px] md:h-12 md:w-12`}
        >
          <ChevronRight size={22} />
        </button>

        {/* Player container */}

        <div
          key={`${active.groupIndex}-${active.itemIndex}`}
          className={`relative w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl md:rounded-3xl ${
            group.vertical
              ? "aspect-[9/16]"
              : item.video
              ? "aspect-video"
              : ""
          }`}
        >
          {item.video ? (
            <LocalVideoPlayer item={item} />
          ) : item.url ? (
            <YouTubePlayer item={item} />
          ) : item.poster ? (
            /* Fullscreen image preview */

            <div className="relative aspect-video w-full">
              <Image
                src={item.poster}
                alt={item.title}
                fill
                sizes="100vw"
                className="object-contain"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN WORKS PAGE ====================

export default function WorksPage() {
  const [activeVideo, setActiveVideo] =
    useState<ActiveVideo | null>(null);

  const navigateVideo = (direction: number) => {
    setActiveVideo((current) => {
      if (!current) return null;

      const group = groups[current.groupIndex];
      const nextIndex = current.itemIndex + direction;

      if (nextIndex < 0 || nextIndex >= group.items.length) {
        return current;
      }

      return {
        groupIndex: current.groupIndex,
        itemIndex: nextIndex,
      };
    });
  };

  return (
    <main className="min-h-screen bg-[#171717] pt-28 text-[#F5F5F5] md:pt-32">
      <div className="mx-auto max-w-[1800px] px-5 pb-20 md:px-10 lg:px-12">
        {/* Page heading */}

        <header className="pb-10 md:pb-12">
          <h1 className="text-5xl font-bold leading-none tracking-[-0.06em] sm:text-6xl md:text-8xl">
            Selected Work.
          </h1>

          <p className="mt-5 max-w-[680px] text-sm leading-relaxed text-[#A3A3A3] md:text-lg">
            Custom map animations crafted using GEOlayers 3 and
            After Effects for YouTube channels, documentaries,
            and vertical Shorts.
          </p>
        </header>

        {/* All portfolio categories */}

        {groups.map((group, groupIndex) => (
          <Gallery
            key={group.title}
            group={group}
            onOpen={(itemIndex) =>
              setActiveVideo({
                groupIndex,
                itemIndex,
              })
            }
          />
        ))}
      </div>

      <Footer id="footer" />

      {/* Video overlay is only mounted after clicking a card */}

      {activeVideo && (
        <VideoModal
          active={activeVideo}
          onClose={() => setActiveVideo(null)}
          onNavigate={navigateVideo}
        />
      )}
    </main>
  );
}
