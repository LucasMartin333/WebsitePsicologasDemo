import Image, { type ImageProps } from "next/image";

type SiteImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
};

export function SiteImage({ className, sizes = "(max-width: 768px) 100vw, 50vw", ...props }: SiteImageProps) {
  return <Image {...props} sizes={sizes} className={className} />;
}
