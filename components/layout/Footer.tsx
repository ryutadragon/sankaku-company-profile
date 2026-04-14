import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p
              className="text-lg font-light tracking-[0.25em] text-foreground mb-3"
  
            >
              SANKAKU
            </p>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              世界を、愉快に。
            </p>
            <p className="text-xs text-muted-foreground/60 font-light mt-2 leading-relaxed">
              ストーリーテリングで、ビジネスを動かす。
            </p>
          </div>

          {/* Company Info */}
          <div>
            <p className="text-xs text-gold tracking-[0.2em] mb-4 font-light">
              COMPANY
            </p>
            <dl className="space-y-2 text-sm font-light">
              <div className="flex gap-4">
                <dt className="text-muted-foreground w-16 shrink-0">社名</dt>
                <dd className="text-foreground/80">サンキャク株式会社</dd>
              </div>
              <div className="flex gap-4">
                <dt className="text-muted-foreground w-16 shrink-0">代表</dt>
                <dd className="text-foreground/80">竹内竜太</dd>
              </div>
              <div className="flex gap-4">
                <dt className="text-muted-foreground w-16 shrink-0">設立</dt>
                <dd className="text-foreground/80">2018年</dd>
              </div>
              <div className="flex gap-4">
                <dt className="text-muted-foreground w-16 shrink-0">所在地</dt>
                <dd className="text-foreground/80">東京</dd>
              </div>
            </dl>
          </div>

          {/* Services & Contact */}
          <div>
            <p className="text-xs text-gold tracking-[0.2em] mb-4 font-light">
              SERVICES
            </p>
            <ul className="space-y-2 text-sm font-light text-muted-foreground">
              <li>YouTube動画制作（企画〜納品）</li>
              <li>映像制作・ブランドムービー</li>
              <li>YouTubeチャンネル運営・コンテンツ戦略</li>
            </ul>
            <Separator className="my-6 bg-border" />
            <a
              href="mailto:ryu@sankyaku.com"
              className="text-sm font-light text-muted-foreground hover:text-gold transition-colors tracking-wide"
            >
              ryu@sankyaku.com
            </a>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />
        <p className="text-xs text-muted-foreground/50 font-light text-center tracking-widest">
          © 2018 – {new Date().getFullYear()} サンキャク株式会社
        </p>
      </div>
    </footer>
  );
}
