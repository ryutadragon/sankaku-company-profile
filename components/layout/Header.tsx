"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const navLinks = [
  { href: "#services", label: "サービス" },
  { href: "#works", label: "実績" },
  { href: "#why-us", label: "強み" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-lg font-light tracking-[0.2em] text-foreground group-hover:text-gold transition-colors">
            SANKAKU
          </span>
          <span className="text-[10px] tracking-[0.15em] text-muted-foreground font-light hidden sm:block">
            サンキャク株式会社
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "border-gold/50 text-gold hover:bg-gold hover:text-background hover:border-gold transition-all font-light tracking-wider"
          )}
        >
          お問い合わせ
        </a>
      </div>
    </header>
  );
}
