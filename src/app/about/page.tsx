import { SpilledPainting } from "../components/SpilledPainting";
import { portrait } from "../data/artworks";

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden flex-1 bg-[#2f3a7c]">
      {/* On wide screens the text sits on the painting's sky and sea. */}
      <div className="bg-aqua wide:bg-transparent text-night px-6 md:px-10 pt-32 pb-12 wide:absolute wide:z-10 wide:top-0 wide:right-0 wide:w-1/2 wide:h-[calc(50vw*1.2507*0.555)] wide:p-10 wide:flex wide:flex-col wide:justify-end">
        <h1 className="font-display text-[19vw] wide:text-[8vw] leading-[0.85]">
          Bolivian
          <br />
          artist
        </h1>
        <p className="mt-6 text-xl wide:text-[1.45vw] leading-relaxed max-w-[34em]">
          Mariel Kuncar is a Bolivian artist. Born in 1967 in Salta, Argentina,
          she studied Fine Arts at both the{" "}
          <span lang="es" className="italic">
            Universidad Nacional de La Plata
          </span>{" "}
          in Argentina and the{" "}
          <span lang="es" className="italic">
            Universidad Mayor de San Andrés
          </span>{" "}
          in La Paz, Bolivia.
        </p>
      </div>
      <SpilledPainting
        art={portrait}
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="wide:w-1/2"
        left="linear-gradient(#9ebeba, #a3cacd 30%, #a3c8cb 57.1%, #37498c 57.3%, #2f418d 75%, #2f3a7c)"
        right="linear-gradient(transparent 55.4%, #0f1551 55.5%, #2f3a7c), linear-gradient(to right, #98a798 25%, #a3cacd 50%)"
      />
      <div className="px-6 md:px-10 pt-12 pb-44 md:pb-56 wide:absolute wide:z-10 wide:right-0 wide:top-[calc(50vw*1.2507*0.555)] wide:w-1/2 wide:p-10">
        <p className="text-xl wide:text-[1.45vw] leading-relaxed max-w-[34em]">
          With a creative career spanning more than two decades, Kuncar explores
          a wide range of media, including painting, installations, sculpture,
          illustration, and photography. Her work reflects a rich fusion of
          cultural influences and a dynamic visual language that has been
          exhibited internationally.
        </p>
      </div>
      <div className="hidden wide:block h-[max(8rem,14vw)]" />
    </section>
  );
}
