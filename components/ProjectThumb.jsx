import Image from "next/image";

export default function ProjectThumb({ project, className = "", priority = false }) {
  const { title, image, imageAlt, color, tint } = project;
  const style = {
    "--project-color": color || "var(--foreground)",
    "--project-tint": tint || "var(--panel-muted)",
  };

  return (
    <div
      className={`project-thumb relative flex min-h-0 items-center justify-center overflow-hidden ${className}`}
      style={style}
    >
      {image ? (
        <Image
          src={image}
          alt={imageAlt?.fr || `Capture d’écran du projet ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover"
          priority={priority}
        />
      ) : (
        <span className="select-none text-center font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </span>
      )}
    </div>
  );
}
