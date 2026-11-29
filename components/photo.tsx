import Image from "next/image";
import type { CSSProperties } from "react";

// Photos du site public servies par next/image (formats modernes, tailles adaptées à l'écran).
// Les photos sont signées par Falcon : on garde le cadrage des maquettes (object-position)
// et on ne recadre jamais pour masquer la signature.
const DIMENSIONS: Record<string, readonly [number, number]> = {
  "/images/photos/diaw.jpg": [800, 1200],
  "/images/photos/enfants.jpg": [1400, 935],
  "/images/photos/etu_coach.jpg": [933, 1400],
  "/images/photos/etu_homme.jpg": [933, 1400],
  "/images/photos/foule1.jpg": [1400, 933],
  "/images/photos/foule2.jpg": [1400, 933],
  "/images/photos/mer1.jpg": [1400, 933],
  "/images/photos/mer2.jpg": [1400, 933],
  "/images/photos/mer3.jpg": [1400, 933],
  "/images/photos/portrait.jpg": [933, 1400],
  "/images/photos/remise.jpg": [1400, 933],
  "/images/photos/stlouis.jpg": [1720, 2576],
};

/** Tailles servies selon la mise en page : pleine largeur sur mobile, colonne fixe sur ordinateur. */
export const TAILLES = {
  colonne: "(max-width: 600px) 100vw, 480px",
  carte: "(max-width: 600px) 100vw, (max-width: 1240px) 33vw, 400px",
  moitie: "(max-width: 600px) 100vw, 560px",
} as const;

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
};

/** Photo dans le flux (cadre fixé par la classe CSS et le style, comme dans les maquettes). */
export function Photo({ src, alt, sizes, className, style }: PhotoProps) {
  const [width, height] = DIMENSIONS[src] ?? [1400, 933];
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={className} style={style} />;
}

/**
 * Photo de fond du bandeau d'en-tête : remplace l'ancien background-image,
 * même cadrage (cover et position identiques). C'est l'image principale de chaque page :
 * elle seule est préchargée.
 */
export function FondHero({ src, position }: { src: string; position: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      preload
      sizes="100vw"
      className="s-hero-img"
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
}
