import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AccountHeader } from "@/components/account-header";
import { JsonLd } from "@/components/json-ld";
import { guideBySlug, guides } from "@/lib/guides";
import { publicPageMetadata, absoluteUrl, organizationStructuredData, socialImagePath } from "@/lib/seo";
import { formatContentDate } from "@/lib/content-dates";
import { occasionCreateHref } from "@/lib/occasion-presets";
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  return g
    ? publicPageMetadata(
        g.title + " | songforalways",
        g.description,
        "/guides/" + g.slug,
      )
    : { robots: { index: false, follow: false } };
}
export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const createHref = g.occasion ? occasionCreateHref(g.occasion) : "/create";
  const structured = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", item: absoluteUrl("/") },
      { name: "Guides", item: absoluteUrl("/guides") },
      { name: g.title, item: absoluteUrl("/guides/" + g.slug) },
    ].map((v, i) => ({ "@type": "ListItem", position: i + 1, ...v })),
  };
  return (
    <main className="form-page">
      <AccountHeader />
      <article className="guide-article">
        <JsonLd
          data={[
            structured,
            { "@context": "https://schema.org", ...organizationStructuredData() },
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: g.title,
              description: g.description,
              url: absoluteUrl("/guides/" + g.slug),
              mainEntityOfPage: absoluteUrl("/guides/" + g.slug),
              datePublished: g.publishedOn,
              dateModified: g.updatedOn || g.publishedOn,
              inLanguage: "en",
              image: absoluteUrl(socialImagePath),
              author: { "@id": absoluteUrl("/#organization") },
              publisher: { "@id": absoluteUrl("/#organization") },
            },
          ]}
        />
        <nav aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/guides">Guides</Link>
        </nav>
        <p className="section-kicker">
          {g.category} · {g.minutes} min read
        </p>
        <h1>{g.title}</h1>
        <p className="guide-intro">{g.description}</p>
        {g.startLabel && <Link className="primary-button" href={createHref}>{g.startLabel}</Link>}
        <p className="guide-date">songforalways guide · {g.updatedOn ? "Updated" : "Published"}{" "}<time dateTime={g.updatedOn || g.publishedOn}>{formatContentDate(g.updatedOn || g.publishedOn)}</time></p>
        <nav className="guide-toc" aria-label="In this guide">
          <strong>In this guide</strong>
          {g.sections.map((s, i) => (
            <a key={s.title} href={"#section-" + i}>
              {s.title}
            </a>
          ))}
          {g.example && <a href="#editing-example">A fictional before-and-after example</a>}
        </nav>
        {g.sections.map((s, i) => (
          <section id={"section-" + i} key={s.title}>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.checklist && <ul className="guide-checklist">{s.checklist.map(item => (
              <li key={item}>{item}</li>
            ))}</ul>}
            {s.examples && <ul>{s.examples.map(example => (
              <li key={example.href}><Link className="text-link" href={example.href}>{example.label}</Link></li>
            ))}</ul>}
          </section>
        ))}
        {g.example && <section className="guide-example" id="editing-example" aria-labelledby="editing-example-heading">
          <p className="section-kicker">Fictional editing example</p>
          <h2 id="editing-example-heading">{g.example.heading}</h2>
          <p><strong>The story:</strong> {g.example.brief}</p>
          <div className="guide-example-lines"><div><h3>Before review</h3><blockquote>{g.example.before}</blockquote></div><div><h3>After review</h3><blockquote>{g.example.after}</blockquote></div></div>
          <p>{g.example.explanation}</p>
        </section>}
        <section>
          <h2>Common questions</h2>
          {g.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <aside>
          <h2>Make something personal.</h2>
          <p>
            Explore{" "}
            <Link href={g.occasion ? "/occasions/" + g.occasion : "/occasions"}>
              {g.occasion ? `${g.occasion} song ideas` : "song ideas for different occasions"}
            </Link>
            , read <Link href="/pricing">pricing and what is included</Link>, or{" "}
            <Link href={createHref}>start your story</Link>.
          </p>
          <p><Link href="/#samples">Listen to original AI demo songs</Link> · <Link href="/help#audio-preview">Free preview and saved-order help</Link></p>
          <h3>Keep reading</h3>
          {guides
            .filter((other) => other.slug !== g.slug)
            .map((other) => (
              <p key={other.slug}>
                <Link href={"/guides/" + other.slug}>{other.title} →</Link>
              </p>
            ))}
        </aside>
      </article>
    </main>
  );
}
