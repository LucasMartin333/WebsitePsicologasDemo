import { SiteImage } from "@/components/SiteImage";

type PageBannerProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export function PageBanner({ title, description, imageSrc, imageAlt }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200">
      <SiteImage
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/88 via-zinc-950/72 to-zinc-950/45" />
      <div className="container-page relative z-10 py-16 md:py-20">
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-100 md:text-base">{description}</p>
      </div>
    </section>
  );
}
