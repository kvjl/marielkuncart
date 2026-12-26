import Image from "next/image";
import Link from "next/link";
import { PaperBirds } from "./components/PaperBirds";
import { Speckles } from "./components/Speckles";
import { SpilledPainting } from "./components/SpilledPainting";
import { birds, dancers } from "./data/artworks";

export default function Home() {
  return (
    <>
      <section className="hero relative overflow-hidden wide:h-svh wide:min-h-[34rem] flex flex-col wide:justify-end">
        <div className="relative wide:absolute wide:right-0 wide:top-0 wide:h-full aspect-[4/5]">
          <Image
            src={birds.src}
            alt={birds.alt}
            fill
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
            className="hero-painting object-cover"
          />
          {/* The bird resting on her finger: the others take off from here. */}
          <span data-bird-origin className="absolute left-[43%] top-[65%]" />
        </div>
        <PaperBirds />
        <div className="relative px-6 md:px-10 pb-16 wide:pb-12">
          <h1 className="hero-name font-display leading-[0.82] -ml-[0.04em]">
            Mariel
            <br />
            Kúncar
          </h1>
          <p className="mt-10 text-xl leading-relaxed">
            Artist born in Salta, Argentina.
            <br />
            <Link
              href="/about"
              className="underline underline-offset-4 decoration-2 hover:decoration-coral"
            >
              About her life and work
            </Link>
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ground pb-40 md:pb-56">
        <div className="sky relative">
          <Speckles className="inset-0 w-full h-full" />
          <p className="relative max-w-6xl mx-auto px-6 pt-32 pb-16 md:pt-48 md:pb-24 text-center font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-balance">
            Painting, installations, sculpture, illustration, photography
          </p>
        </div>
        <SpilledPainting
          art={dancers}
          sizes="(min-width: 1280px) 1152px, 100vw"
          className="mx-auto max-w-6xl"
          imageClassName="wide:feathered"
          left="linear-gradient(#411c4d, #3c1746 50%, #2f133c 80%, #382c3c 82%, #3b2e3d)"
          right="linear-gradient(#3a1646, #381a51 35%, #24123b 80%, #2f2c3a 84%, #372b3a)"
        >
          <Speckles
            seed={23}
            count={260}
            className="top-0 left-1/2 -translate-x-1/2 w-screen h-[78%]"
          />
        </SpilledPainting>
        <div className="relative text-center px-6 pt-14">
          <Link
            href="/portfolio"
            className="inline-block bg-coral text-night text-xl font-semibold px-8 py-4 hover:bg-white"
          >
            See the paintings
          </Link>
        </div>
      </section>
    </>
  );
}
