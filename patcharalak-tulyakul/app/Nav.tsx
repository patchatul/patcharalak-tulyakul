'use client';
import Icon1 from "../public/Icon1.svg";
import Link from "next/link";
import Image from "next/image";
import { spawnIconBurst } from "./Effects";
import FlipText from "./FlipText";

function Nav() {

  return (
    // items-baseline: the name and the links sit on the same text baseline.
    // leading-20 (= icon height) keeps that text centred on the icon.
    // Below lg the name is split over two lines so the icon stays on screen.
    <div className="flex items-baseline lg:justify-evenly justify-between m-2 lg:m-0 overflow-clip ">
      <h1 className="text-4xl leading-tight lg:leading-20 flex font-medium">
        <Link href="/" aria-label="Patcharalak Tulyakul">
          <span className="flex flex-col lg:flex-row lg:gap-[0.3em]">
            <FlipText text="Patcharalak" />
            {/* offset 12 = "Patcharalak " so the flip wave continues */}
            <FlipText text="Tulyakul" offset={12} />
          </span>
        </Link>
      </h1>

      <Image src={Icon1} alt="" className="App-logo h-20 w-20 self-center"  onClick={() => spawnIconBurst(Icon1.src)} />

      <nav className="gap-4 text-2xl leading-20 font-medium md:flex md:flex-row hidden">
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/certificates">Certificates</Link>
      </nav>

    </div>
  );
}

export default Nav;
