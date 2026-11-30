"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getChoice,
  stopUsage,
  hasUsageSession,
  setUsageChoice,
  refreshContext,
  trackUsage,
  withdrawUsage,
} from "@/lib/growth/usage-client";
import { usagePage } from "@/lib/growth/usage";
const subscribe = (listener: () => void) => {
  window.addEventListener("songgift:consent", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("songgift:consent", listener);
    window.removeEventListener("storage", listener);
  };
};
export function UsageConsent({ campaigns }: { campaigns: string[] }) {
  const choice = useSyncExternalStore(subscribe, getChoice, () => "server"),
    path = usePathname();
  const [open, setOpen] = useState(false),
    [error, setError] = useState(""),
    [pending, setPending] = useState(false);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (choice === "allow" && usagePage(path)) {
      refreshContext(campaigns);
      void trackUsage("page_view");
    }
  }, [path, choice, campaigns]);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("songgift:preferences", show);
    return () => window.removeEventListener("songgift:preferences", show);
  }, []);
  useEffect(() => {
    if (open) {
      panel.current?.scrollIntoView({ block: "center" });
      panel.current?.focus({ preventScroll: true });
    }
  }, [open]);
  async function choose(allow: boolean) {
    setPending(true);
    setError("");
    try {
      if (!allow) {
        stopUsage();
        if (hasUsageSession()) await withdrawUsage();
      }
      setUsageChoice(allow, campaigns);
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setPending(false);
    }
  }
  if (path.startsWith("/admin") || path.startsWith("/gift/")) return null;
  if (!open && (choice !== "" || !usagePage(path))) return null;
  return (
    <section ref={panel} className="usage-consent" aria-label="Optional usage analytics" tabIndex={-1}>
      <div>
        <h2>Help us improve songforalways?</h2>
        <p>
          Optional first-party analytics records a random browser ID, broad
          traffic sources, occasion categories, playback and song-making steps such as resuming a draft, returning from sign-in and opening checkout within a 30-day reporting
          window. We do not record stories, lyrics, names or email addresses in
          analytics. <Link href="/policies/privacy">Privacy details</Link>
        </p>
      </div>
      <div className="draft-actions">
        <button
          className="primary-button"
          disabled={pending}
          onClick={() => void choose(true)}
        >
          Allow analytics
        </button>
        <button
          className="text-button"
          disabled={pending}
          onClick={() => void choose(false)}
        >
          No thanks
        </button>
        {open && (
          <button className="text-button" onClick={() => setOpen(false)}>
            Close
          </button>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
