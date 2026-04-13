import { strengths } from "@/lib/data";

export default function WhyUs() {
  return (
    <section id="why-us" className="py-32 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs text-gold tracking-[0.35em] font-light mb-4 uppercase">
            Why us
          </p>
          <h2 className="text-4xl md:text-5xl font-thin text-foreground leading-tight">
            選ばれる理由
          </h2>
        </div>

        {/* Award callout */}
        <div className="mb-16 p-6 border border-gold/20 bg-gold/5 rounded-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="text-gold text-2xl">★</span>
            <div>
              <p className="text-sm text-gold font-light tracking-widest mb-1">
                AWARD
              </p>
              <p className="text-base font-light text-foreground">
                第7回 JAPAN PODCAST AWARDS 企画賞 受賞
              </p>
              <p className="text-xs text-muted-foreground font-light mt-1">
                番組「近本光司のチカブレンド」— 2026年3月18日授賞式
              </p>
            </div>
          </div>
        </div>

        {/* Strengths grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {strengths.map((strength) => (
            <div
              key={strength.id}
              className="p-6 border border-border hover:border-gold/20 bg-card rounded-sm transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <span className="text-xs text-gold/50 tracking-[0.2em] font-light shrink-0 pt-1 group-hover:text-gold transition-colors">
                  {strength.num}
                </span>
                <div>
                  <h3 className="text-base font-light text-foreground mb-3 tracking-wide">
                    {strength.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
