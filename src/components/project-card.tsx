import Link from "next/link";
import Image from "next/image";
import { type Project } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { trackEvent } from "@/lib/privacy-consent";
import { PlayCircle } from "lucide-react";

type ProjectCardProps = {
  project: Project;
};

function getYoutubeThumbnail(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:embed|watch\?v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
}

function getFallbackProjectImage(imageId?: string): string {
  const projectPlaceholders = PlaceHolderImages.filter((p) => p.id.startsWith("project"));
  const exact = imageId ? projectPlaceholders.find((p) => p.id === imageId) : undefined;
  if (exact) return exact.imageUrl;
  const num = imageId ? parseInt(imageId.replace("project", ""), 10) : 1;
  const idx = Number.isFinite(num) && num > 0 ? (num - 1) % projectPlaceholders.length : 0;
  return projectPlaceholders[idx]?.imageUrl ?? "https://picsum.photos/seed/1/600/400";
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isVideo = Boolean(project.src && (project.src.includes('youtube') || project.src.includes('youtu.be')));
  const imageUrl = isVideo
    ? getYoutubeThumbnail(project.src) || getFallbackProjectImage(project.imageId)
    : (project.src || getFallbackProjectImage(project.imageId));

  return (
    <Link
      href={`/projects/${project.slug}`}
      onClick={() => trackEvent("project_open", { project_slug: project.slug, project_title: project.title })}
      className="group block h-full"
    >
      <Card className="flex h-full flex-col overflow-hidden border-white/10 bg-card/80 transition-all duration-300 ease-in-out hover:border-primary/40 hover:shadow-lg hover:shadow-primary/15 hover:-translate-y-1">
        <div className="relative aspect-video overflow-hidden bg-secondary/40">
          <Image
            src={imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          />
          {isVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <PlayCircle className="h-16 w-16 text-white/80" />
            </div>
          )}
        </div>
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
          <CardDescription className="line-clamp-2">{project.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex-wrap gap-2 pt-4">
          {project.technologies.map((tech) => {
            const Icon = getIcon(tech.icon);
            return (
              <Badge key={tech.name} variant="outline" className="gap-1 text-xs">
                 {Icon && <Icon className="h-3 w-3" />}
                 {tech.name}
              </Badge>
            );
          })}
        </CardFooter>
      </Card>
    </Link>
  );
}
