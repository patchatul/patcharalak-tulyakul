'use client';
import Icon1 from "../public/Icon1.svg";
import Link from "next/link";
import Image from "next/image";
import { spawnIconBurst } from "./Effects";
import FlipText from "./FlipText";
import { useEffect, useRef, useState } from "react";

// Logo demo: DEMO_AT after the page opens the logo bursts flowers by itself,
// then HINT_AFTER_DEMO later the "click for more flowers" hint shows.
// Skipped if the visitor already clicked the logo before then.
const DEMO_AT = 10000; // ms after page load
const HINT_AFTER_DEMO = 1800; // ms after the demo burst

function Nav() {
  const [showHint, setShowHint] = useState(false);
  const clicked = useRef(false);

  // true while the header logo is on screen; once it is scrolled away, a small
  // floating logo takes over so the flowers (and the hint) are still reachable
  const [logoVisible, setLogoVisible] = useState(true);
  const logoRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setLogoVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let hintTimer: ReturnType<typeof setTimeout>;
    const demoTimer = setTimeout(() => {
      if (clicked.current) return;
      spawnIconBurst(Icon1.src);
      hintTimer = setTimeout(() => setShowHint(true), HINT_AFTER_DEMO);
    }, DEMO_AT);
    return () => {
      clearTimeout(demoTimer);
      clearTimeout(hintTimer);
    };
  }, []);

  const onLogoClick = () => {
    clicked.current = true;
    setShowHint(false);
    spawnIconBurst(Icon1.src);
  };

  // Shown after the demo burst, then fades away (see .logo-hint in globals.css).
  // Removed when its fade ends, so it does not replay on the other logo.
  const hint = showHint && (
    <span
      className="logo-hint"
      aria-hidden="true"
      onAnimationEnd={(e) => e.animationName === "logo-hint" && setShowHint(false)}
    >
      click for more flowers
      <span className="logo-hint-arrow">↓</span>
    </span>
  );

  return (
    <>
    {/* items-baseline: the name and the links sit on the same text baseline.
        leading-20 (= icon height) keeps that text centred on the icon.
        Below lg the name is split over two lines so the icon stays on screen.
        overflow-x-clip (not overflow-clip) so the hint can show below the
        logo without being cut off. */}
    <div className="flex items-baseline lg:justify-evenly justify-between m-4 lg:m-0 overflow-x-clip">
      <h1 className="text-4xl leading-tight lg:leading-20 flex font-medium">
        <Link href="/" aria-label="Patcharalak Tulyakul">
          <span className="flex flex-col lg:flex-row lg:gap-[0.3em]">
            <FlipText text="Patcharalak" />
            {/* offset 12 = "Patcharalak " so the flip wave continues */}
            <FlipText text="Tulyakul" offset={12} />
          </span>
        </Link>
      </h1>

      {/* wrapper so the hint can sit below the logo; the hint is a sibling of
          the spinning logo, so it doesn't spin with it */}
      <span ref={logoRef} className="relative self-center">
        <Image src={Icon1} alt="" className="App-logo h-20 w-20" onClick={onLogoClick} />
        {logoVisible && hint}
      </span>

      <nav className="gap-4 text-2xl leading-20 font-medium lg:flex lg:flex-row hidden">
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/certificates">Certificates</Link>
      </nav>

    </div>

    {/* floating logo, only while the header logo is scrolled out of view */}
    {!logoVisible && (
      <button type="button" className="logo-float" aria-label="Show flowers" onClick={onLogoClick}>
        <Image src={Icon1} alt="" className="App-logo h-12 w-12" />
        {hint}
      </button>
    )}
    </>
  );
}

export default Nav;
