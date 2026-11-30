import Link from "next/link";
import { SupportShell } from "@/components/support-shell";
import { ArrowIcon } from "@/components/arrow-icon";
import { publicPageMetadata, songServiceStructuredData } from "@/lib/seo";
import { legalDetails } from "@/lib/legal/documents";
import { publicSongPriceUsd } from "@/lib/pricing";
import { JsonLd } from "@/components/json-ld";
import { audioPreviewEnabled } from "@/lib/preview-policy";

export const dynamic = "force-dynamic";
export const metadata = publicPageMetadata("Custom Song Pricing | songforalways", "See the one-time price for a custom song, what you can try for free, and how playback, download and private gift sharing work.", "/pricing");

export default function PricingPage() {
  const hasPreview = audioPreviewEnabled();
  const price = publicSongPriceUsd();
  return <SupportShell>
    <JsonLd data={songServiceStructuredData(price)} />
    <section className="pricing-hero" aria-labelledby="pricing-heading">
      <h1 className="customer-title" id="pricing-heading">One personalized song for US${price}</h1>
      <p className="customer-intro">Edit your lyrics for free. {hasPreview ? "When available, hear up to 60 seconds of your song for free and pay once to unlock that same full recording." : "Pay once when you’re ready to create the full recording."}</p>
      <div className="pricing-actions">
        <Link className="primary-button" href="/create">Start with free lyrics <ArrowIcon /></Link>
        <Link className="text-link" href="/#samples">Hear the public demos</Link>
      </div>
      <p className="pricing-detail">Includes the full AI song, download and optional private gift link. PayPal in USD. One payment, no subscription.</p>
      <p className="pricing-detail">Operated by {legalDetails.operator} in {legalDetails.location}. <Link className="text-link" href="/contact">Contact support</Link> or see <Link className="text-link" href="/policies/refunds">payment and refund help</Link>.</p>
    </section>
    <section className="customer-card"><h2>From your story to a song gift</h2><ol><li>Share who the song is for, a few memories and the mood you want.</li><li>Read, edit and save your free lyric draft before starting a recording.</li>{hasPreview && <li>If your account has a free audio allowance, create one recording and hear up to 60 seconds before purchasing.</li>}<li>Pay once to create a complete song or unlock the same recording you previewed, then play and download it from your account.</li></ol><p>Giving it to someone else? Download the audio or enable a private gift link from the completed song. Your account and order links stay private. Before starting, <Link className="text-link" href="/#samples">hear original AI demo songs</Link> made from fictional stories; your approved lyrics guide your own recording.</p><p><Link className="text-link" href="/occasions">Find ideas for your occasion</Link> · <Link className="text-link" href="/help#downloads">Playback and download help</Link> · <Link className="text-link" href="/guides/review-lyrics-before-music">What to check before a recording</Link></p></section>
    {hasPreview && <section className="customer-card"><h2>Your free audio preview</h2><p>Each verified account has one free audio creation, with up to 60 seconds available to listen to before purchase. Replaying that excerpt does not use another allowance. Free creation is subject to availability; your order shows whether you can start one.</p><p>Starting a recording locks its approved lyrics. A change of lyrics, style or arrangement requires a new recording and is not an unlimited free remake. A confirmed technical generation failure restores the allowance; an uncertain submission stays reserved while the original request is checked.</p><p>If you purchase the previewed song, payment unlocks the same full recording and its download. Your first-minute excerpt is not a promise about every line or the ending: listen to the full song before giving it. If you have no free allowance, you can still purchase another song through the usual flow.</p></section>}
    <section className="customer-card"><h2>Currency and payment options</h2><p>songforalways prices and charges standard orders in US dollars (USD). The currently available payment method is PayPal. PayPal decides which accounts, cards and regions can use its checkout; availability is not guaranteed for every visitor.</p><p>The listed price is songforalways’s total charge for one standard song order. Your bank or payment provider may apply separate currency-conversion or payment fees. Review those before authorising payment. Waffo and local-currency checkout are not currently offered on this site.</p><p>If your order already has a saved quote or an account-specific offer, its confirmed checkout price applies. The original quote will be shown before payment; existing orders are not repriced from this page.</p></section>
    <section className="customer-card"><h2>Edits, remakes and delivery issues</h2><p>You can edit and save the lyric text before music generation. Changing lyrics after generation starts does not revise the recording already in progress. A new musical arrangement, an additional song or a remake requested for preference is not automatically included.</p><p>For an undelivered song, a duplicate payment or a technical audio problem, contact us with the order reference so we can check the original task and the appropriate remedy. Any optional additional service will be explained and priced before you decide; no automatic add-on charge is made.</p><p><Link className="text-link" href="/policies/refunds">Payment and refund information</Link> · <Link className="text-link" href="/contact">Contact support</Link></p></section>
    <section className="customer-card"><h2>Keep and give your song</h2><p>The price includes account access to the completed audio, personal listening, downloading and gifting to the recipient. We currently keep purchased audio long term with no scheduled expiry; download a backup. Commercial distribution or additional usage rights require checking before purchase.</p><p><Link className="text-link" href="/policies/terms">Terms of Service</Link> · <Link className="text-link" href="/policies/audio-storage">Keeping your audio</Link></p></section>
    <section className="customer-card" aria-labelledby="compare-song-options">
      <h2 id="compare-song-options">Which song option fits your gift?</h2>
      <p>For one digital gift, songforalways lets you buy a single song directly. If you compare it with a credit pack, check the number of finished recordings, how credits expire and whether the download and gift link are included.</p>
      <p>For a live performance or a musician who can work through creative revisions with you, ask a commissioned songwriter about delivery dates, revisions and usage rights. For a private digital gift, listen to a demo and check what the finished order includes.</p>
      <p><Link className="text-link" href="/guides/give-a-personal-song-gift">Plan when and how to give the song</Link></p>
    </section>
  </SupportShell>;
}
