import { giftingScenes, type GiftingScene } from "@/lib/gifting-imagery";

export function GiftingImage({ scene, className = "", sizes, priority = false, decorative = false }: {
  scene: GiftingScene; className?: string; sizes: string; priority?: boolean; decorative?: boolean;
}) {
  const details = giftingScenes[scene];
  const widths = "widths" in details ? details.widths : [480, 960, 1440];
  // Prebuilt responsive WebP files work on both Next and Workers without a runtime image service.
  // eslint-disable-next-line @next/next/no-img-element
  const image = <img className={`gifting-image ${className}`} src={`/images/gifting/${scene}-960.webp`}
    srcSet={widths.map(width => `/images/gifting/${scene}-${width}.webp ${width}w`).join(", ")}
    sizes={sizes} width={1440} height={"height" in details ? details.height : 960} alt={decorative ? "" : details.alt}
    loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : decorative ? "low" : "auto"} decoding="async"
    style={{ objectPosition: details.position }} />;
  if (!("mobileWidths" in details)) return image;
  return <picture className="gifting-picture">
    <source media="(max-width: 600px)" sizes="100vw" srcSet={details.mobileWidths.map(width => `/images/gifting/${scene}-mobile-${width}.webp ${width}w`).join(", ")} />
    {image}
  </picture>;
}
