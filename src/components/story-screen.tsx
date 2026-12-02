"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { IMAGE_SIZE, SEAM, leftScreen, quadTransform, rightScreen, screenBounds } from "@/lib/perspective";
import type { Clip } from "@/lib/types";

type YTPlayer = {
  destroy: () => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onError?: () => void;
        onStateChange?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export type ScreenLayout = "single" | "dual";

const PANEL = { width: 640, height: 480 };
const VIDEO_WIDTH = Math.round((PANEL.height * 16) / 9);

function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    if (!document.querySelector("script[src='https://www.youtube.com/iframe_api']")) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(script);
    }
  });
}

function useStageScale(ref: React.RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => setScale(element.clientWidth / IMAGE_SIZE.width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return scale;
}

export function StoryScreen({
  clip,
  holding,
  layout,
  onCutToBlack,
}: {
  clip?: Clip;
  holding: string;
  layout: ScreenLayout;
  onCutToBlack: () => void;
}) {
  const dual = layout === "dual";
  const frameRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const twinRef = useRef<YTPlayer | null>(null);
  const cutRef = useRef(false);
  const scale = useStageScale(frameRef);
  const [black, setBlack] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!clip) return;
    let timer = 0;
    let cancelled = false;
    let mirror: YTPlayer | null = null;
    let mirrorReady = false;

    const destroyAll = () => {
      for (const player of [playerRef.current, mirror]) {
        try {
          player?.destroy();
        } catch {
          /* The iframe may already be gone. */
        }
      }
      playerRef.current = null;
      twinRef.current = null;
      mirror = null;
    };

    const finish = () => {
      if (cutRef.current || cancelled) return;
      cutRef.current = true;
      window.clearInterval(timer);
      destroyAll();
      setPlaying(false);
      setBlack(true);
      onCutToBlack();
    };

    const fail = () => {
      setFailed(true);
      onCutToBlack();
    };

    const playerVars: Record<string, string | number> = {
      start: clip.start,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      origin: window.location.origin,
      ...(dual ? { controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3 } : {}),
    };

    loadYouTube()
      .then(() => {
        if (cancelled || !hostRef.current || !window.YT?.Player) return;
        const YT = window.YT;
        playerRef.current = new YT.Player(hostRef.current, {
          videoId: clip.youtubeId,
          host: "https://www.youtube-nocookie.com",
          playerVars,
          events: {
            onError: fail,
            onStateChange: (event) => {
              if (event.data === 0) {
                finish();
                return;
              }
              if (event.data === 1) {
                setPlaying(true);
                try {
                  mirror?.playVideo();
                } catch {
                  /* The twin is not ready yet. */
                }
              }
              if (event.data === 2) {
                setPlaying(false);
                try {
                  mirror?.pauseVideo();
                } catch {
                  /* The twin is not ready yet. */
                }
              }
            },
          },
        });

        if (dual && mirrorRef.current) {
          mirror = new YT.Player(mirrorRef.current, {
            videoId: clip.youtubeId,
            host: "https://www.youtube-nocookie.com",
            playerVars,
            events: {
              onReady: () => {
                mirrorReady = true;
                try {
                  mirror?.mute();
                  if (playerRef.current?.getPlayerState?.() === 1) {
                    mirror?.seekTo(playerRef.current.getCurrentTime(), true);
                    mirror?.playVideo();
                  }
                } catch {
                  /* ignore */
                }
              },
            },
          });
          twinRef.current = mirror;
        }

        timer = window.setInterval(() => {
          const time = playerRef.current?.getCurrentTime?.();
          if (typeof time !== "number") return;
          if (time >= clip.end - 0.15) {
            finish();
            return;
          }
          if (mirror && mirrorReady && playerRef.current?.getPlayerState?.() === 1) {
            try {
              const twinState = mirror.getPlayerState();
              if (twinState !== 1 && twinState !== 3) mirror.playVideo();
              if (Math.abs(mirror.getCurrentTime() - time) > 0.35) mirror.seekTo(time, true);
            } catch {
              /* ignore */
            }
          }
        }, 200);
      })
      .catch(fail);

    const giveUp = window.setTimeout(() => {
      if (!playerRef.current && !cutRef.current) fail();
    }, 12000);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.clearTimeout(giveUp);
      destroyAll();
    };
  }, [clip, dual, onCutToBlack]);

  const toggle = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    try {
      const twin = twinRef.current;
      if (player.getPlayerState() === 1) {
        player.pauseVideo();
        twin?.pauseVideo();
      } else {
        player.playVideo();
        twin?.playVideo();
      }
    } catch {
      /* The player is still loading. */
    }
  }, []);

  if (!clip && !dual) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black px-6 text-center">
        <p className="max-w-md text-sm leading-relaxed text-primary/90">{holding}</p>
      </div>
    );
  }

  const failure = (
    <p className="max-w-sm px-6 text-center text-sm text-primary/90">
      The story player could not open from here. You can still read the takeaway and record the action.
      The full talk stays on YouTube.
    </p>
  );

  if (!dual) {
    if (black) return <div className="h-full w-full bg-black" role="img" aria-label="End of the story" />;
    return (
      <div className="relative h-full w-full bg-black">
        <div className="h-full w-full [&_iframe]:!h-full [&_iframe]:!w-full">
          <div ref={hostRef} />
        </div>
        {failed ? <div className="absolute inset-0 flex items-center justify-center bg-black">{failure}</div> : null}
      </div>
    );
  }

  const panel = (quad: typeof leftScreen, host: React.RefObject<HTMLDivElement | null>, label: string) => (
    <div
      className="absolute top-0 left-0 overflow-hidden bg-black"
      style={{
        width: PANEL.width,
        height: PANEL.height,
        transformOrigin: "0 0",
        transform: quadTransform(PANEL.width, PANEL.height, quad),
      }}
      data-screen={label}
    >
      {black || failed || !clip ? (
        <div className="h-full w-full bg-black" role={black ? "img" : undefined} aria-label={black ? "End of the story" : undefined} />
      ) : (
        <div
          className="pointer-events-none absolute top-0 [&_iframe]:!h-full [&_iframe]:!w-full"
          style={{ left: (PANEL.width - VIDEO_WIDTH) / 2, width: VIDEO_WIDTH, height: PANEL.height }}
        >
          <div ref={host} />
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 60px rgba(0,0,0,0.55)" }}
        aria-hidden
      />
    </div>
  );

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute top-0 left-0"
        style={{
          width: IMAGE_SIZE.width,
          height: IMAGE_SIZE.height,
          transformOrigin: "0 0",
          transform: `scale(${scale})`,
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {panel(leftScreen, hostRef, "left")}
        {panel(rightScreen, mirrorRef, "right")}
        {failed || !clip ? (
          <div
            className="absolute flex items-center justify-center"
            style={{
              left: screenBounds.left,
              top: screenBounds.top,
              width: screenBounds.right - screenBounds.left,
              height: screenBounds.bottom - screenBounds.top,
            }}
          >
            {clip ? (
              failure
            ) : (
              <p className="max-w-sm px-6 text-center text-sm text-primary/90">{holding}</p>
            )}
          </div>
        ) : null}
        {clip && !black && !failed ? (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the story" : "Play the story"}
            className={`absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-black/70 text-primary shadow-[0_0_30px_rgba(244,196,80,0.45)] transition-opacity hover:bg-black/85 focus-visible:opacity-100 ${playing ? "opacity-0 hover:opacity-100" : "opacity-100"}`}
            style={{ left: SEAM[0], top: SEAM[1] }}
          >
            {playing ? (
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-6 w-1.5 rounded-sm bg-primary" />
                <span className="h-6 w-1.5 rounded-sm bg-primary" />
              </span>
            ) : (
              <span
                aria-hidden
                className="ml-1 h-0 w-0 border-y-[13px] border-l-[22px] border-y-transparent border-l-primary"
              />
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
