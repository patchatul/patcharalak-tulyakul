'use client';
import Icon1 from "../public/Icon1.svg";
import Link from "next/link";
import Image from "next/image";
import { spawnIconBurst } from "./Effects";
import FlipText from "./FlipText";
import { useEffect, useRef, useState } from "react";

// Logo demo: 15s after the page opens the logo bursts flowers by itself,
// then 1.5s later the "click for more flowers" hint shows.
// Skipped if the visitor already clicked the logo before then.
const DEMO_AT = 15000; // ms after page load
const HINT_AFTER_DEMO = 1500; // ms after the demo burst

function Nav() {
  const [showHint, setShowHint] = useState(false);
  const clicked = useRef(false);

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

  return (
    // items-baseline: the name and the links sit on the same text baseline.
    // leading-20 (= icon height) keeps that text centred on the icon.
    // Below lg the name is split over two lines so the icon stays on screen.
    // overflow-x-clip (not overflow-clip) so the "click for flowers" hint can
    // show above the logo without being cut off.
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

      {/* wrapper so the hint can sit above the logo; the hint is a sibling of
          the spinning logo, so it doesn't spin with it */}
      <span className="relative self-center">
        <Image src={Icon1} alt="" className="App-logo h-20 w-20" onClick={onLogoClick} />
        {/* shown after the demo burst, then fades away (see .logo-hint in globals.css) */}
        {showHint && (
          <span className="logo-hint" aria-hidden="true">
            click for more flowers
            <span className="logo-hint-arrow">↓</span>
          </span>
        )}
      </span>

      <nav className="gap-4 text-2xl leading-20 font-medium lg:flex lg:flex-row hidden">
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/certificates">Certificates</Link>
      </nav>

    </div>
  );
}

export default Nav;
