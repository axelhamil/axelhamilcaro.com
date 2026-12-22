import { cn } from "@/lib/utils";

export interface ProjectPosterProps {
  name: string;
  lines: readonly [string, string];
  status: string;
  year: string;
  className?: string;
}

export function ProjectPoster({
  name,
  lines,
  status,
  year,
  className,
}: ProjectPosterProps) {
  return (
    <div aria-hidden="true" className={cn("affiche", className)}>
      <p className="affiche-surtitre">Axel Hamilcaro / {name}</p>
      <p className="affiche-titre">
        <span>{lines[0]}</span>{" "}
        <span className="affiche-titre-accent">{lines[1]}</span>
      </p>
      <p className="tampon tampon-droite affiche-tampon">
        <span className="tampon-haut">{status}</span>{" "}
        <span className="tampon-bas">{year}</span>
      </p>
    </div>
  );
}
