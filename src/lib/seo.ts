import type { Metadata } from "next";
import { brandIcon, brandName } from "./brand";

export const siteUrl = "https://www.songforalways.com";
export const siteName = brandName;
export const socialImagePath = "/brand/songforalways-social.png";
export const socialImageAlt = "songforalways — personalized song gifts from your story";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function publicPageMetadata(title: string, description: string, path: string): Metadata {
  const url = absoluteUrl(path);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName, locale: "en_US", url, title, description,
      images: [{ url: absoluteUrl(socialImagePath), width: 1200, height: 630, alt: socialImageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: absoluteUrl(socialImagePath), alt: socialImageAlt }] },
  };
}

// Public brand facts only. Customer stories and private order URLs never belong here.
export function organizationStructuredData() {
  return { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: siteName, url: siteUrl, logo: absoluteUrl(brandIcon) };
}

export function websiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationStructuredData(),
      {
        "@type": "WebSite", "@id": absoluteUrl("/#website"), name: siteName,
        url: siteUrl, inLanguage: "en", publisher: { "@id": absoluteUrl("/#organization") },
      },
    ],
  };
}

export function songServiceStructuredData(publicPriceUsd: string) {
  const serviceId = absoluteUrl("/pricing#song");
  return {
    "@context": "https://schema.org",
    "@graph": [organizationStructuredData(), {
      "@type": "Service",
      "@id": serviceId,
      name: "Personalized AI song gift",
      serviceType: "Personalized song creation",
      description: "Personalized AI song creation with lyric review, available audio previews, account playback, audio download and private gift sharing for personal listening and gifting.",
      url: absoluteUrl("/pricing"),
      image: absoluteUrl(socialImagePath),
      provider: { "@id": absoluteUrl("/#organization") },
      offers: {
        "@type": "Offer", url: absoluteUrl("/pricing"), price: publicPriceUsd, priceCurrency: "USD",
        itemOffered: { "@id": serviceId },
        description: "One standard song order with a single payment and no subscription.",
      },
    }],
  };
}
