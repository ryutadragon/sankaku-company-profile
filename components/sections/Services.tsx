import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { services } from "@/lib/data";

const icons: Record<string, string> = {
  strategy: "◆",
  production: "◈",
  operation: "◉",
};

export default function Services() {
  return (
    <section id="services" className="py-32 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs text-gold tracking-[0.35em] font-light mb-4 uppercase">
            What we do
          </p>
          <h2 className="text-4xl md:text-5xl font-thin text-foreground leading-tight mb-6">
            一気通貫で、
            <br />
            ブランドを動かす。
          </h2>
          <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-lg">
            企画・戦略の上流設計から、撮影・編集・配信・分析まで。
            <br />
            単発の制作ではなく「チャンネルを育てる」視点で、
            <br className="hidden md:block" />
            クライアントの事業成長に貢献します。
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.id}
              className="bg-card border-border hover:border-gold/30 transition-all duration-300 group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-2xl text-gold/60 group-hover:text-gold transition-colors">
                    {icons[service.id]}
                  </span>
                  <span className="text-xs text-muted-foreground/50 tracking-[0.25em] font-light">
                    {service.num} / {service.label}
                  </span>
                </div>
                <h3 className="text-xl font-light text-foreground tracking-wide">
                  {service.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
