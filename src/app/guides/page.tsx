import Link from "next/link";
import { AccountHeader } from "@/components/account-header";
import { publicPageMetadata } from "@/lib/seo";
import { guides } from "@/lib/guides";
export const metadata = publicPageMetadata(
  "Personal Song Gift Guides | songforalways",
  "Make a personalized song from your memories. Learn how to choose a style, review lyrics, preview a recording and share the finished gift.",
  "/guides",
);
export default function Guides() {
  return (
    <main className="form-page">
      <AccountHeader />
      <section className="guide-hub">
        <h1>Personalized song gift guides</h1>
        <p>Start with a memory and choose a sound. Then review your lyrics, find out what you can hear before paying, and share the finished song. Pick the guide that matches where you are now.</p>
        <div className="guide-grid">
          {guides.map((g) => (
            <article key={g.slug}>
              <p className="section-kicker">
                {g.category} · {g.minutes} min read
              </p>
              <h2>
                <Link href={"/guides/" + g.slug}>{g.title}</Link>
              </h2>
              <p>{g.description}</p>
              <Link className="text-link" href={"/guides/" + g.slug}>
                Read the guide →
              </Link>
            </article>
          ))}
        </div>
        <Link className="primary-button" href="/create">
          Start with your story →
        </Link>
      </section>
    </main>
  );
}
