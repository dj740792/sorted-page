"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
];

function RollText({ text }) {
  return (
    <span className="relative block overflow-hidden leading-[1.15] whitespace-nowrap">
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/link:-translate-y-full group-focus-visible/link:-translate-y-full"
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/link:translate-y-0 group-focus-visible/link:translate-y-0"
      >
        {text}
      </span>
    </span>
  );
}

function MenuDots({ dotsRef, className = "" }) {
  return (
    <svg
      ref={dotsRef}
      viewBox="0 0 20 20"
      aria-hidden="true"
      fill="currentColor"
      className={`will-change-transform ${className}`}
    >
      <circle cx="8" cy="4.5" r="2.6" />
      <circle cx="3" cy="13.5" r="2.6" />
      <circle cx="14" cy="13.5" r="2.6" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const root = useRef(null);
  const button = useRef(null);
  const dots = useRef(null);
  const tile = useRef(null);
  const closeTimer = useRef(null);
  const lastPointer = useRef("mouse");
  const isFirstRender = useRef(true);
  const hiddenRef = useRef(false);
  const openRef = useRef(false);

  openRef.current = open;

  function openNow() {
    clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function closeSoon() {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  }

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);


  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      let lastY = window.scrollY;
      let ticking = false;

      const setHidden = (nextHidden) => {
        if (nextHidden === hiddenRef.current) return;
        hiddenRef.current = nextHidden;

        if (nextHidden && openRef.current) {
          clearTimeout(closeTimer.current);
          setOpen(false);
        }

        gsap.to(header, {
          yPercent: nextHidden ? -115 : 0,
          autoAlpha: nextHidden ? 0 : 1,
          duration: reduced ? 0 : nextHidden ? 0.28 : 0.34,
          ease: nextHidden ? "power2.in" : "power3.out",
          overwrite: "auto",
        });
      };

      const update = () => {
        ticking = false;
        const y = Math.max(0, window.scrollY);
        const delta = y - lastY;

        if (y <= 72) {
          setHidden(false);
        } else if (delta > 8 && !openRef.current) {
          setHidden(true);
        } else if (delta < -6) {
          setHidden(false);
        }

        lastY = y;
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    },
    { scope: headerRef }
  );

  useGSAP(
    () => {
      const speed = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
        ? 0
        : 1;

      if (isFirstRender.current) {
        isFirstRender.current = false;
        gsap.set(tile.current, {
          autoAlpha: 0,
          y: -8,
          scale: 0.94,
          transformOrigin: "100% 0%",
        });
        gsap.set(".menu-item", { autoAlpha: 0, y: -6 });
        gsap.set(dots.current, { rotate: 0 });
        gsap.set(button.current, {
          backgroundColor: "#37C1FD",
          color: "#ffffff",
        });
        return;
      }

      if (open) {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo(
            tile.current,
            {
              autoAlpha: 0,
              y: -8,
              scale: 0.94,
              transformOrigin: "100% 0%",
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.42 * speed,
            },
            0
          )
          .to(
            button.current,
            {
              backgroundColor: "#ffffff",
              color: "#37C1FD",
              duration: 0.44 * speed,
            },
            0.03
          )
          .to(
            dots.current,
            {
              rotate: 180,
              duration: 0.54 * speed,
              ease: "none",
            },
            0.04
          )
          .fromTo(
            ".menu-item",
            { autoAlpha: 0, y: -6 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.24 * speed,
              stagger: 0.05,
            },
            0.1
          );
      } else {
        gsap
          .timeline({ defaults: { ease: "none" } })
          .to(".menu-item", { autoAlpha: 0, y: -4, duration: 0.12 * speed }, 0)
          .to(
            tile.current,
            {
              autoAlpha: 0,
              y: -6,
              scale: 0.96,
              duration: 0.2 * speed,
            },
            0.03
          )
          .to(
            button.current,
            {
              backgroundColor: "#37C1FD",
              color: "#ffffff",
              duration: 0.4 * speed,
            },
            0.04
          )
          .to(
            dots.current,
            {
              rotate: 0,
              duration: 0.2 * speed,
            },
            0.04
          );
      }
    },
    { dependencies: [open], scope: root }
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-5 pt-4 will-change-transform lg:px-12"
    >
      <nav
        ref={root}
        aria-label="Main"
        className="mx-auto flex h-14 items-center justify-between"
      >
        <Link href="#main" className="relative flex items-center shrink-0 ">
          <Image
            src="/logo.svg"
            alt="trace"
            width={40}
            height={40}
            priority
            className="h-10 w-auto lg:h-11 xl:h-12"
          />
          <h1 className="text-[#0F2942] font-[anton] text-xl xl:text-2xl self-end">Trace</h1>
        </Link>

        <div
          className="relative"
          onPointerEnter={(e) => e.pointerType === "mouse" && openNow()}
          onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
        >
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            onPointerDown={(e) => (lastPointer.current = e.pointerType)}
            onClick={(e) => {
              if (lastPointer.current === "mouse" && e.detail > 0) return;
              setOpen((o) => !o);
            }}
            className="relative z-20 flex h-11 items-center gap-2.5 rounded-2xl bg-[#37C1FD] px-5 text-lg font-medium text-white lg:h-12 lg:px-6 lg:text-xl"
          >
            <span>Menu</span>
            <MenuDots dotsRef={dots} className="size-5 lg:size-5.5" />
          </button>

          <div
            ref={tile}
            id="nav-menu"
            style={{ visibility: "hidden", opacity: 0 }}
            className="pointer-events-none absolute -top-2.5 -right-2.5 z-10 w-67 rounded-[28px] bg-[#37C1FD] p-3.5 pt-16.5 sm:w-[288px] lg:w-77.5 lg:p-4 lg:pt-18.5"
          >
            <ul className="space-y-2.5 px-3 pb-3 lg:space-y-3 lg:px-4 lg:pb-4">
              {links.map((link) => (
                <li key={link.href} className="menu-item">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group/link pointer-events-auto flex items-center gap-3.5 text-[22px] font-medium text-white lg:text-[25px]"
                  >
                    <span className="size-2.5 shrink-0 rounded-full bg-white" />
                    <RollText text={link.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
