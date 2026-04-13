import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { clients } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.12 0.04 250 / 0.3) 0%, transparent 70%)",
        }}
      />

      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* Label */}
        <p className="text-xs text-gold tracking-[0.35em] font-light mb-8 uppercase">
          Storytelling Agency
        </p>

        {/* Main headline */}
        <h1 className="text-6xl md:text-8xl font-thin tracking-tight text-foreground leading-[1.1] mb-8">
          世界を、
          <br />
          愉快に。
        </h1>

        {/* Sub headline */}
        <p className="text-base md:text-lg text-muted-foreground font-light tracking-wide max-w-md mb-12 leading-relaxed">
          ストーリーテリングで、ビジネスを動かす。
          <br className="hidden md:block" />
          企画・制作・運用を一気通貫で担う映像制作集団。
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-gold hover:bg-gold-muted text-background font-light tracking-wider transition-all"
            )}
          >
            お問い合わせ
          </a>
          <a
            href="#works"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-border text-foreground hover:bg-muted font-light tracking-wider"
            )}
          >
            実績を見る
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-12 pt-8 border-t border-border/50">
          <div>
            <p className="text-2xl font-light text-foreground tracking-tight">
              2018
            </p>
            <p className="text-xs text-muted-foreground tracking-widest mt-1 font-light">
              FOUNDED
            </p>
          </div>
          <div>
            <p className="text-2xl font-light text-foreground tracking-tight">
              50+
            </p>
            <p className="text-xs text-muted-foreground tracking-widest mt-1 font-light">
              CLIENTS
            </p>
          </div>
          <div>
            <p className="text-2xl font-light text-foreground tracking-tight">
              Tokyo
            </p>
            <p className="text-xs text-muted-foreground tracking-widest mt-1 font-light">
              BASE
            </p>
          </div>
        </div>

        {/* Client list */}
        <div className="mt-16">
          <p className="text-xs text-muted-foreground/50 tracking-[0.3em] mb-4 font-light">
            TRUSTED BY
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {clients.map((client) => (
              <span
                key={client}
                className="text-sm text-muted-foreground/60 font-light tracking-wide"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
