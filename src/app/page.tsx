import { ArrowIcon } from "@/components/arrow-icon";
import Link from "next/link";
import { HomeMenu } from "@/components/home-menu";
import { SongSamples } from "@/components/song-samples";
import { publicSongSamples } from "@/lib/song-samples";
import { christmasGiftDemoPath, findChristmasGiftDemo } from "@/lib/christmas-gift-demo";
import { HolidaySongs } from "@/components/holiday-songs";
import { featuredHolidaySpotlight, holidayOccasions } from "@/lib/holidays";
import { audioPreviewEnabled } from "@/lib/preview-policy";
import { SongPrice } from "@/components/song-price";
import { publicSongPriceUsd } from "@/lib/pricing";
import { Brand } from "@/components/brand";
import { GiftingImage } from "@/components/gifting-image";
import { sceneForOccasion } from "@/lib/gifting-imagery";
import { songFaqGroups } from "@/lib/song-faqs";
import { SongFaqList } from "@/components/song-faq-list";

export const dynamic = "force-dynamic";
import { AccountNav } from "@/components/account-nav";
import { publicPageMetadata, websiteStructuredData } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";

export const metadata = publicPageMetadata(
  "Personalized Song Gifts from Your Story | songforalways",
  "Turn your memories into a personalized song gift. Edit the lyrics for free, hear original song samples, and pay once for your full recording and download.",
  "/",
);

const steps = [
  ["01", "Tell us the story", "Share the names, memories, and details that make this person special."],
  ["02", "Shape the feeling", "Choose a mood and music direction, then review the lyrics."],
  ["03", "Press play", "Receive an original song made around the story only you could tell."],
];

const occasions = [
  ["Birthday", "A surprise they will remember long after the candles are gone.", "/occasions/birthday"],
  ["Wedding", "The little moments that made your love story yours.", "/occasions/wedding"],
  ["Anniversary", "Celebrate the years, places, and memories you share.", "/occasions/anniversary"],
  ["Family", "A song for a parent, child, grandparent, or chosen family.", "/occasions/family"],
  ["Pet", "A joyful tribute for the companion always by your side.", "/occasions/pet"],
  ["In memory", "Keep a meaningful story close with a song full of heart.", "/occasions/memorial"],
];

export default async function Home() {
  const samples = await publicSongSamples();
  const hasPreview = audioPreviewEnabled();
  const price = publicSongPriceUsd();
  const spotlight = featuredHolidaySpotlight();
  const faqGroups = songFaqGroups({ price, hasPreview }).map(group => ({ ...group, items: group.items.filter(item => item.home !== false) }));
  return (
    <main>
      <JsonLd data={websiteStructuredData()} />
      <header className="site-header home-header">
        <Link className="brand-link" href="/" aria-label="songforalways home"><Brand /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#occasions">Occasions</a>
          <Link href="/pricing">Pricing</Link>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="header-actions"><HomeMenu /><AccountNav /><Link className="header-cta" href="/create">Create a song <ArrowIcon /></Link></div>
      </header>

      <section className="gift-hero">
        <GiftingImage scene="home-hero-bright" sizes="100vw" priority />
        <div className="gift-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />Personalized song gifts, made from your memories</p>
          <h1>Your story.<br />Their favorite song.</h1>
          <p className="gift-hero-description">
            Edit your lyrics for free. {hasPreview ? `Hear an available preview of up to 60 seconds, then unlock the same full song for US$${price}.` : `Create and download the full song for US$${price} when you’re ready.`}
          </p>
          <div className="gift-hero-actions">
            <Link className="primary-button" href="/create">Create their song <ArrowIcon /></Link>
            <a className="gift-hero-secondary" href={samples.length ? "#samples" : "#how-it-works"}>{samples.length ? "Hear a sample" : "See how it works"} <span aria-hidden="true">↓</span></a>
          </div>
          {hasPreview && <p className="gift-hero-note">One free audio preview per verified account. Availability limits apply.</p>}
        </div>
      </section>

      {spotlight?.slug === "christmas" && <aside className="home-season-entry" aria-label="Christmas song gifts">
        <p>A Christmas gift with their own story inside.</p>
        <div><Link href="/occasions/christmas" prefetch={false}>Christmas song gifts <ArrowIcon /></Link>{findChristmasGiftDemo(samples) ? <Link href={christmasGiftDemoPath} prefetch={false}>Open a sample Christmas gift</Link> : samples.some(sample => sample.occasion.trim().toLowerCase() === "christmas") && <Link href="/occasions/christmas#samples" prefetch={false}>Hear a Christmas sample</Link>}</div>
      </aside>}
      {spotlight?.slug === "new-year" && <aside className="home-season-entry" aria-label="New Year song gifts">
        <p>A song for the countdown or a thank-you for the year you shared.</p>
        <div>
          <Link href="/occasions/new-year" prefetch={false}>New Year song gifts <ArrowIcon /></Link>
          <Link href="/occasions/new-year#new-year-story-prompts" prefetch={false}>Choose a story prompt</Link>
        </div>
      </aside>}

      <div className="trust-strip">
        <span>Made for the moments words cannot quite hold</span>
        <div><strong>Personal</strong><strong>Original</strong><strong>Made to keep</strong></div>
      </div>

      {samples.length > 0 && <SongSamples samples={samples} showOccasionLinks />}

      <HolidaySongs />

      <section className="section" id="how-it-works">
        <div className="section-heading gift-centered-heading">
          <div><p className="section-kicker">The simple part</p><h2>A little story. A lasting gift.</h2></div>
          <p>No songwriting experience needed. Just bring the story that means something to you.</p>
        </div>
        <div className="step-grid">
          {steps.map(([number, title, text]) => (
            <article className="step-card" key={number}>
              <span className="step-number">{number}</span><span className="step-line" />
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-cream" id="occasions">
        <div className="section-heading gift-centered-heading">
          <div><p className="section-kicker">Made for their moment</p><h2>For their kind of special.</h2></div>
          <p>Start with an occasion, then make it completely personal with the memories behind it.</p>
        </div>
        <div className="occasion-grid">
          {occasions.map(([title, text, href], index) => (
            <Link className="occasion-card occasion-photo-card" href={href} key={title}>
              <GiftingImage scene={sceneForOccasion(href.slice("/occasions/".length))} sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1300px) 32vw, 400px" decorative />
              <span className="occasion-number">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <span className="occasion-arrow"><ArrowIcon /></span>
            </Link>
          ))}
        </div>
        <p className="occasion-season-links"><Link href="/occasions">Explore all song gift occasions →</Link></p>
        <p className="occasion-season-links">Planning a holiday gift? {holidayOccasions.map((holiday, index) => <span key={holiday.slug}>{index > 0 && " · "}<Link href={`/occasions/${holiday.slug}`}>{holiday.name} songs</Link></span>)}</p>
      </section>

      <div className="home-pricing"><SongPrice compact /></div>

      <section className="section home-guides" aria-labelledby="home-guides-heading">
        <div className="section-heading"><div><p className="section-kicker">Before you press play</p><h2 id="home-guides-heading">Make the words yours. Make the gift feel right.</h2></div><p>A few practical checks help your story become a song you can give with confidence.</p></div>
        <div className="guide-grid">
          <article><p className="section-kicker">Find your story</p><h3><Link href="/guides/turn-memories-into-a-song">Turn one memory into a personal song</Link></h3><p>Start with a real moment, choose who the song is for and turn a few specific details into a story you can build on.</p><Link className="text-link" href="/guides/turn-memories-into-a-song">Find a story to start with →</Link></article>
          <article><p className="section-kicker">Check the words</p><h3><Link href="/guides/review-lyrics-before-music">Review names, memories and the chorus</Link></h3><p>See a fictional before-and-after edit, save the approved version and understand what a free audio preview lets you check.</p><Link className="text-link" href="/guides/review-lyrics-before-music">Read the lyric checklist →</Link></article>
          <article><p className="section-kicker">Give the song</p><h3><Link href="/guides/give-a-personal-song-gift">Plan a listening moment they will enjoy</Link></h3><p>Create and test a private gift link, add a short greeting and keep a downloaded copy ready for the occasion.</p><Link className="text-link" href="/guides/give-a-personal-song-gift">Read the sharing guide →</Link></article>
        </div>
        <p className="occasion-season-links"><Link href="/guides">Explore the song gift guides →</Link></p>
      </section>

      <section className="section faq-section home-faq" id="faq" aria-labelledby="faq-heading">
        <div className="home-faq-intro">
          <p className="section-kicker">Good to know</p><h2 id="faq-heading">Questions,<br /> answered.</h2>
          <p className="home-faq-description">From your first memory to their first listen. Here are the details that help you create with confidence.</p>
          <nav className="home-faq-topics" aria-label="FAQ topics">{faqGroups.map(group => <a key={group.id} href={`#faq-${group.id}`}>{group.title}<span aria-hidden="true">{group.items.length}</span></a>)}</nav>
          <Link className="text-link" href="/help">Visit the full help centre <ArrowIcon /></Link>
        </div>
        <div className="home-faq-groups">
          {faqGroups.map((group, index) => <section className="home-faq-group" id={`faq-${group.id}`} aria-labelledby={`faq-heading-${group.id}`} key={group.id}>
            <div className="home-faq-group-heading"><span aria-hidden="true">0{index + 1}</span><h3 id={`faq-heading-${group.id}`}>{group.title}</h3></div>
            <SongFaqList items={group.items} idPrefix="home-faq" />
          </section>)}
          <div className="home-faq-support"><div><h3>Need a hand with your song?</h3><p>Bring your order reference so we can check the right recording.</p></div><Link className="primary-button" href="/contact">Contact support <ArrowIcon /></Link></div>
        </div>
      </section>

    </main>
  );
}
