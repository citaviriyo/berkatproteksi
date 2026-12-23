"use client";

import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { plans } from "@/lib/proteksi";
import { useAnimate } from "framer-motion/mini";
import { useTheme } from "next-themes";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Brand, ContactButton } from "./brand";
import { Button } from "@/components/ui/button";

const links = [
  ["beranda", "Beranda"],
  ["paket", "Paket Asuransi"],
  ["perluasan", "Perluasan"],
  ["klaim", "Cara Klaim"],
  ["faq", "FAQ"],
];

function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="nav-icon theme-toggle"
      onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">Aktifkan mode gelap</span>
      <span className="sr-only hidden dark:block">Aktifkan mode terang</span>
    </Button>
  );
}

export function SiteHeader() {
  const [active, setActive] = useState("beranda");
  const [expanded, setExpanded] = useState(false);
  const [packagesOpen, setPackagesOpen] = useState(false);
  const packageMenu = useRef<HTMLDivElement>(null);
  const packageToggle = useRef<HTMLButtonElement>(null);
  const [nav, animate] = useAnimate<HTMLElement>();
  const previous = useRef(active);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Animate only the underline, keeping the links in normal document flow.
  useLayoutEffect(() => {
    const from = nav.current.querySelector<HTMLElement>(`a[href="#${previous.current}"]`);
    const to = nav.current.querySelector<HTMLElement>("[aria-current]");
    previous.current = active;
    if (!from || !to || from === to ||
      !window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)").matches) return;

    const delta = from.getBoundingClientRect().left - to.getBoundingClientRect().left;
    const controls = animate(".nav-indicator", {
      transform: [`translateX(${delta}px) scaleX(${from.offsetWidth / to.offsetWidth})`, "translateX(0px) scaleX(1)"],
    }, { duration: 0.32, ease: [0.18, 0.95, 0.28, 1.08] });
    // The old underline can already be detached when scrolling past several sections.
    return () => controls.cancel();
  }, [active, animate, nav]);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    function update() {
      const offset = (header.current?.offsetHeight ?? 0) + 80;
      let current = "beranda";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= offset) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = "faq";
      }
      setActive(current);
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 12);
      header.current?.toggleAttribute("data-show-top", window.scrollY > window.innerHeight * 0.7);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!expanded && !packagesOpen) return;
    function dismiss(event: Event) {
      if (!packageMenu.current?.contains(event.target as Node)) setPackagesOpen(false);
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (packagesOpen) {
          setPackagesOpen(false);
          packageToggle.current?.focus();
          return;
        }
        setExpanded(false);
        toggle.current?.focus();
      }
    }
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => {
      setExpanded(false);
      setPackagesOpen(false);
    };
    wide.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKey);
    };
  }, [expanded, packagesOpen]);

  return (
    <header className="site-header" ref={header} onClick={event => {
      if ((event.target as Element).closest("a")) {
        setExpanded(false);
        setPackagesOpen(false);
      }
    }}>
      <div className="wrap flex h-full items-center justify-between gap-3">
        <Brand />
        <div className="nav-actions flex items-center gap-2 lg:order-3 lg:gap-4">
          <ThemeToggle />
          <ContactButton className="hidden sm:inline-flex" />
          <Button
            type="button" className="nav-icon lg:hidden" size="icon" variant="ghost"
            ref={toggle} aria-controls="navigasi" aria-expanded={expanded}
            aria-label={expanded ? "Tutup menu" : "Buka menu"}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
        <nav ref={nav} id="navigasi" aria-label="Navigasi utama" data-expanded={expanded}>
          {links.map(([id, label]) => {
            const link = (
            <a
              key={id} href={`#${id}`} className="nav-link"
              aria-current={active === id ? "location" : undefined}
            >
              {label}
              {active === id && <span className="nav-indicator" />}
            </a>
            );
            if (id !== "paket") return link;
            return (
              <div key={id} ref={packageMenu} className="package-menu">
                {link}
                <button type="button" ref={packageToggle} aria-label="Daftar paket asuransi"
                  aria-expanded={packagesOpen} aria-controls="pilihan-paket"
                  onClick={() => setPackagesOpen(!packagesOpen)}>
                  <ChevronDown size={17} aria-hidden />
                </button>
                <div id="pilihan-paket" hidden={!packagesOpen}>
                  {plans.map(plan => (
                    <a key={plan.id} href={`#paket-${plan.id}`}>{plan.name}</a>
                  ))}
                </div>
              </div>
            );
          })}
          <ContactButton className="mt-3 sm:hidden" />
        </nav>
      </div>
    </header>
  );
}
