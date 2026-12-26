import { Gallery } from "../components/Gallery";
import { artworks } from "../data/artworks";

export default function PortfolioPage() {
  return (
    <>
      <h1 className="sr-only">Portfolio</h1>
      <Gallery artworks={artworks} />
    </>
  );
}
