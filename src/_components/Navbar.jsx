"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const links = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
];

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null); 
  const [hovered, setHovered] = useState(null); 
  const root = useRef(null);
  const pill = useRef(null);
  const menu = useRef(null);
  const linkEls = useRef({});


  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  
  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

 
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

 
  useGSAP(
    () => {
      const target = hovered ?? active;
      const el = target && linkEls.current[target];

      if (!el) {
        gsap.to(pill.current, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
        return;
      }

      const box = {
        x: el.offsetLeft,
        y: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };

      if (gsap.getProperty(pill.current, "opacity") === 0) {
        gsap.set(pill.current, box);
      }

      gsap.to(pill.current, {
        ...box,
        autoAlpha: 1,
        duration: prefersReduced() ? 0 : 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    { dependencies: [hovered, active], scope: root }
  );


  useGSAP(
    () => {
      const el = menu.current;
      const d = prefersReduced() ? 0 : 1;

      if (open) {
        gsap.set(el, { display: "block" });
        gsap.fromTo(
          el,
          { height: 0, autoAlpha: 0 },
          { height: "auto", autoAlpha: 1, duration: 0.3 * d, ease: "power2.out" }
        );
      } else {
        gsap.to(el, {
          height: 0,
          autoAlpha: 0,
          duration: 0.2 * d,
          ease: "power2.in",
          onComplete: () => gsap.set(el, { display: "none" }),
        });
      }
    },
    { dependencies: [open], scope: root }
  );

  return (
    <header ref={root} className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <Link
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </Link>

      <nav
        aria-label="Main"
        data-scrolled={scrolled}
        className="glass mx-auto max-w-4xl rounded-3xl px-2 py-2"
      >
        <div className="flex items-center justify-between">
          <Link
            href="#main"
            className="grid size-11 place-items-center rounded-full"
          >
            <Image
              src="/logo.svg"
              alt="Sorted, back to top"
              width={30}
              height={30}
              priority
            />
          </Link>

          <ul
            className="relative hidden items-center gap-1 text-base md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            <span
              ref={pill}
              aria-hidden="true"
              className="pointer-events-none invisible absolute left-0 top-0 rounded-full bg-white/70 opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.95),0_2px_8px_rgb(5_16_31/0.08)]"
            />
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  ref={(el) => (linkEls.current[l.href] = el)}
                  onMouseEnter={() => setHovered(l.href)}
                  onFocus={() => setHovered(l.href)}
                  onBlur={() => setHovered(null)}
                  aria-current={active === l.href ? "location" : undefined}
                  className="relative z-10 block rounded-full px-4 py-2 text-ink/80 transition-colors hover:text-ink aria-[current=location]:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <Link
              href="#download"
              className="rounded-full bg-[#F28C28] px-5 py-2.5 text-base font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_4px_14px_rgb(10_85_245/0.35)] transition-transform hover:-translate-y-px active:translate-y-0 motion-reduce:transition-none hidden lg:block"
            >
              Download app
            </Link>

            <button
              type="button"
              className="grid size-11 place-items-center rounded-full md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M4 4l12 12M16 4L4 16" />
                ) : (
                  <path d="M3 6h14M3 14h14" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <ul
          id="mobile-menu"
          ref={menu}
          className="hidden overflow-hidden px-2"
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-3 py-3 text-base hover:bg-white/60"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}