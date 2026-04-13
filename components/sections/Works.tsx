import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/data";

export default function Works() {
  return (
    <section id="works" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs text-gold tracking-[0.35em] font-light mb-4 uppercase">
            Selected Works
          </p>
          <h2 className="text-4xl md:text-5xl font-thin text-foreground leading-tight">
            代表実績
          </h2>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="bg-card border-border overflow-hidden group hover:border-gold/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-muted">
                <Image
                  src={project.thumbnail}
                  alt={`${project.client} サムネイル`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  unoptimized
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Client badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] bg-background/80 backdrop-blur-sm text-gold px-2 py-1 rounded font-light tracking-wider border border-gold/20">
                    {project.client}
                  </span>
                </div>
              </div>

              <CardContent className="p-5">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-[10px] bg-secondary text-muted-foreground font-light px-2 tracking-wide border-0"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Headline */}
                <h3 className="text-base font-light text-foreground leading-tight mb-2 whitespace-pre-line">
                  {project.headline}
                </h3>
                <p className="text-xs text-muted-foreground/70 font-light mb-3 tracking-wide">
                  {project.subtitle}
                </p>

                {/* Stats */}
                <div className="flex gap-4 pt-3 border-t border-border/50">
                  {project.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-sm font-light text-gold">{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground/60 font-light tracking-wide">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
