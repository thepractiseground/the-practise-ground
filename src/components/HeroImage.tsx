import Image from "next/image";

/**
 * Reusable hero background image with dark overlay for text readability.
 * Wrap your hero content in a relative container and place this component first.
 *
 * Usage:
 *   <section className="relative overflow-hidden">
 *     <HeroImage src="/images/og/og-english.png" alt="English illustration" />
 *     <div className="relative z-10">...your content...</div>
 *   </section>
 */
export default function HeroImage({
  src,
  alt,
  overlay = 0.6,
}: {
  src: string;
  alt: string;
  overlay?: number;
}) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        className="tpg-heroimg object-cover"
        sizes="(max-width: 768px) 100vw, 1280px"
        priority
      />
      <div
        className="tpg-hero-overlay absolute inset-0"
        style={{ backgroundColor: `rgba(0,0,0,${overlay})` }}
      />
    </>
  );
}
