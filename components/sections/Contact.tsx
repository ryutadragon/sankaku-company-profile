import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.76 0.13 75 / 0.04) 0%, transparent 70%)",
        }}
      />

      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <p className="text-xs text-gold tracking-[0.35em] font-light mb-8 uppercase">
          Contact
        </p>

        {/* Headline */}
        <h2 className="text-5xl md:text-7xl font-thin text-foreground leading-[1.1] mb-8 tracking-tight">
          まず、
          <br />
          話しましょう。
        </h2>

        <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-md mx-auto mb-12">
          映像制作・YouTube戦略・SNS運用に関するご相談は
          <br />
          お気軽にお問い合わせください。
          <br />
          初回のご相談は無料です。
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="mailto:ryu@sankyaku.com"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-gold hover:bg-gold-muted text-background font-light tracking-widest px-10 text-base transition-all"
            )}
          >
            メールでお問い合わせ
          </a>
        </div>

        {/* Email direct */}
        <div className="mt-8">
          <a
            href="mailto:ryu@sankyaku.com"
            className="text-sm text-muted-foreground/60 hover:text-gold transition-colors font-light tracking-widest"
          >
            ryu@sankyaku.com
          </a>
        </div>

        {/* Decorative */}
        <div className="mt-20 flex items-center gap-4 justify-center">
          <div className="h-px w-16 bg-border" />
          <span className="text-xs text-muted-foreground/40 tracking-[0.3em] font-light">
            SANKAKU
          </span>
          <div className="h-px w-16 bg-border" />
        </div>
      </div>
    </section>
  );
}
