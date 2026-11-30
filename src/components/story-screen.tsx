"use client";

import { useEffect, useRef, useState } from "react";
import type { Clip } from "@/lib/types";

type YTPlayer = {
  destroy: () => void;
  getCurrentTime: () => number;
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

export function StoryScreen({
  clip,
  holding,
  onCutToBlack,
}: {
  clip?: Clip;
  holding: string;
  onCutToBlack: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const cutRef = useRef(false);
  const [black, setBlack] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!clip) return;
    let timer = 0;
    let cancelled = false;

    const finish = () => {
      if (cutRef.current || cancelled) return;
      cutRef.current = true;
      window.clearInterval(timer);
      try {
        playerRef.current?.destroy();
      } catch {
        /* The iframe may already be gone. */
      }
      playerRef.current = null;
      setBlack(true);
      onCutToBlack();
    };

    loadYouTube()
      .then(() => {
        if (cancelled || !hostRef.current || !window.YT?.Player) return;
        playerRef.current = new window.YT.Player(hostRef.current, {
          videoId: clip.youtubeId,
          host: "https://www.youtube-nocookie.com",
          playerVars: {
            start: clip.start,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onError: () => {
              setFailed(true);
              onCutToBlack();
            },
            onStateChange: (event) => {
              if (event.data === 0) finish();
            },
          },
        });
        timer = window.setInterval(() => {
          const time = playerRef.current?.getCurrentTime?.();
          if (typeof time === "number" && time >= clip.end - 0.15) finish();
        }, 200);
      })
      .catch(() => setFailed(true));

    const giveUp = window.setTimeout(() => {
      if (!playerRef.current && !cutRef.current) {
        setFailed(true);
        onCutToBlack();
      }
    }, 12000);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.clearTimeout(giveUp);
      try {
        playerRef.current?.destroy();
      } catch {
        /* ignore */
      }
    };
  }, [clip, onCutToBlack]);

  if (!clip) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black px-6 text-center">
        <p className="max-w-md text-sm leading-relaxed text-primary/90">{holding}</p>
      </div>
    );
  }

  if (black) {
    return <div className="h-full w-full bg-black" role="img" aria-label="End of the story" />;
  }

  return (
    <div className="relative h-full w-full bg-black">
          <div ref={hostRef} className="h-full w-full [&_iframe]:h-full [&_iframe]:w-full" />
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black px-6 text-center">
          <p className="max-w-sm text-sm text-primary/90">
            The story player could not open from here. You can still read the takeaway and record the action.
            The full talk stays on YouTube.
          </p>
        </div>
      ) : null}
    </div>
  );
}
