"use client";

import { useRef, useState } from "react";
import { trackUsage } from "@/lib/growth/usage-client";

export function ChristmasGiftPlayer({ title, src }: { title: string; src: string }) {
  const played = useRef(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  return (
    <>
      <audio key={attempt} controls preload="none" src={src} aria-label={`Play ${title}`}
        onError={() => setFailed(true)}
        onPlaying={() => {
          if (played.current) return;
          played.current = true;
          void trackUsage("sample_played", undefined, "Christmas");
        }}
      />
      {failed && <div role="status">
        <p>The sample could not load.</p>
        <button type="button" className="text-button" onClick={() => {
          setFailed(false);
          setAttempt(value => value + 1);
        }}>Reload player</button>
      </div>}
    </>
  );
}
