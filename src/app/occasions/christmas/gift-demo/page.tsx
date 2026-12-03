import type { Metadata } from "next";
import Link from "next/link";
import { AccountHeader } from "@/components/account-header";
import { ArrowIcon } from "@/components/arrow-icon";
import { ChristmasGiftPlayer } from "@/components/christmas-gift-player";
import { GiftingImage } from "@/components/gifting-image";
import { christmasGiftDemoPath, findChristmasGiftDemo } from "@/lib/christmas-gift-demo";
import { occasions } from "@/lib/occasions";
import { occasionCreateHref } from "@/lib/occasion-presets";
import { publicPageMetadata } from "@/lib/seo";
import { publicSongSamples } from "@/lib/song-samples";
import "./preview.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...publicPageMetadata("Open a Christmas song gift | songforalways",
    "Open a sample Christmas song gift, read its dedication and hear an original song inspired by a family tradition.",
    christmasGiftDemoPath),
  robots: { index: false, follow: true },
};

export default async function ChristmasGiftDemoPage() {
  const sample = findChristmasGiftDemo(await publicSongSamples());
  const christmas = occasions.christmas;
  const createHref = occasionCreateHref("christmas");

  return (
    <main className="christmas-demo">
      <AccountHeader />
      <div className="christmas-demo-shell">
        <p className="section-kicker">A public example · No sign-in needed</p>
        <h1>Open a Christmas song gift.</h1>
        <p className="christmas-demo-intro">See what it feels like to receive a song made from one small memory.</p>

        {sample ? <details className="christmas-demo-card">
          <summary>
            <span className="christmas-demo-image"><GiftingImage scene="winter" sizes="(max-width: 720px) calc(100vw - 32px), 680px" priority decorative /></span>
            <span className="christmas-demo-trigger"><span className="christmas-demo-closed">Open the gift</span><span className="christmas-demo-open">Close the gift</span><span aria-hidden="true">✦</span></span>
          </summary>
          <div className="christmas-demo-inside">
            <p className="section-kicker">For my family, this Christmas</p>
            <h2>{sample.title}</h2>
            <blockquote>Here’s to our orange cake, our two kitchens, and the half hour that still feels like home.</blockquote>
            <p className="christmas-demo-note">Original AI song · Fictional story</p>
            <ChristmasGiftPlayer title={sample.title} src={sample.url} />
            <div className="christmas-demo-story">
              <div><h3>The story behind the song</h3><p>{christmas.prompt}</p></div>
              <div><h3>A few lines from the song</h3><p>{christmas.lyricExample?.lines.join("\n")}</p></div>
            </div>
          </div>
        </details> : <p role="status">The sample is temporarily unavailable. You can still start your own Christmas song below.</p>}

        <div className="christmas-demo-next">
          <p>A memory of your own is enough to get started. Draft and edit your lyrics for free.</p>
          <Link className="primary-button" href={createHref}>Create your Christmas song <ArrowIcon /></Link>
          <Link className="text-link" href="/occasions/christmas">More Christmas song ideas</Link>
        </div>
      </div>
    </main>
  );
}
