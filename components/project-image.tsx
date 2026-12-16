import Image from "next/image";

type Props = {
  title: string;
  category: string;
  src?: string;
  alt?: string;
  caption?: string;
};

export function ProjectImage({ title, category, src, alt, caption }: Props) {
  const isLightFramed = src?.includes("/bflex/") || src?.includes("/violet-ecommerce/");
  const isRozana = src?.includes("/violet-ecommerce/");

  return (
    <div className={`${src ? "project-image has-image" : "project-image"}${isLightFramed ? " light-image" : ""}${isRozana ? " cover-image" : ""}`} role={src ? undefined : "img"} aria-label={src ? undefined : `${title} screenshot placeholder`}>
      {src ? (
        <Image src={src} alt={alt ?? `${title} project screenshot`} fill sizes="(max-width: 57rem) 100vw, 50vw" />
      ) : (
        <div className="project-placeholder">
          <span className="placeholder-mark" aria-hidden>◈</span>
          <span className="placeholder-title">{title}</span>
          <span className="placeholder-caption font-mono">Screenshot placeholder · {category}</span>
        </div>
      )}
      {src && caption && <span className="project-image-caption font-mono">{caption}</span>}
    </div>
  );
}
