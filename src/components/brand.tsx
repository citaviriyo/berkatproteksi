import Image from "next/image";
import { Button } from "@/components/ui/button";
import { consultation } from "@/lib/proteksi";
import { cn } from "@/lib/utils";

export function BrandLogo({ standalone = false }: { standalone?: boolean }) {
  return (
    <span className="brand-logo">
      <Image
        src={standalone ? "/logo-berkatproteksi.jpg" : "/Favicon.PNG"}
        alt={standalone ? "Berkat Proteksi" : ""}
        width={128}
        height={128}
        quality={95}
      />
    </span>
  );
}

export function Brand() {
  return (
    <a href="#beranda" className="brand inline-flex items-center gap-2 whitespace-nowrap">
      <BrandLogo />
      Berkat Proteksi
    </a>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("size-5", className)}>
      <path d="M3.6 17.1a9.8 9.8 0 1 1 3.7 3.5L2 22l1.6-4.9Z"
        stroke="currentColor" strokeWidth="1.85" strokeLinejoin="round" />
      <path fill="currentColor" d="M8.4 6.6h.8c.3 0 .5.1.6.5l1 2.3c.1.3.1.5-.1.8l-.9 1c-.1.2-.1.3 0 .5.9 1.5 1.9 2.3 3.4 3 .2.1.4.1.5-.1l1.2-1.4c.2-.2.4-.2.6-.1l2.3 1.1c.3.2.4.3.4.6 0 1.3-.9 2.2-2.1 2.5-1 .2-2 0-3.6-.7A12.3 12.3 0 0 1 6.7 11c-.8-1.9-.1-3.3.9-4.1.2-.2.5-.3.8-.3Z" />
    </svg>
  );
}

export function ContactButton({
  href = consultation,
  children = "Konsultasi Gratis",
  className,
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Button asChild className={cn("action action-ink", className)}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
        <span className="sr-only"> (WhatsApp, tab baru)</span>
      </a>
    </Button>
  );
}
