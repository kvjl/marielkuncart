export interface Artwork {
  src: string;
  width: number;
  height: number;
  // Describes the image for screen readers.
  alt: string;
  // Wall color behind the painting, picked from her palette, and the text color on it.
  wall: string;
  ink: string;
  // Optional details: each one appears beside the painting once filled in.
  title?: string;
  year?: string;
  medium?: string;
  size?: string;
}

export const portrait: Artwork = {
  src: "/images/marielkuncart_cuadro1.jpg",
  width: 1121,
  height: 1402,
  alt: "Portrait of a woman with short dark hair and coral lips, against a pale blue and deep blue background",
  wall: "#f55d72",
  ink: "#0f1551",
};

export const birds: Artwork = {
  src: "/images/marielkuncart_cuadro2.jpg",
  width: 720,
  height: 900,
  alt: "Woman in profile, painted in blues, with small white folded-paper birds flying around her",
  wall: "#cfe0fb",
  ink: "#0f1551",
};

export const dancers: Artwork = {
  src: "/images/marielkuncart_cuadro3_cropped.jpg",
  width: 1280,
  height: 968,
  alt: "Three women in colorful patterned dresses dancing beneath a starry purple sky",
  wall: "#27133b",
  ink: "#ffffff",
};

export const artworks: Artwork[] = [portrait, birds, dancers];
