"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Props {
  images: string[];
  alt: string;
  position?: string;
  /** Tempo de cada imagem em tela, em ms. */
  intervalo?: number;
}

/**
 * Alterna as imagens do topo com um crossfade suave — pedido do cliente:
 * "ficar alterando como se fosse um slideshow ali".
 * Respeita quem prefere menos movimento: nesse caso mostra só a primeira.
 */
export default function HeroSlideshow({
  images,
  alt,
  position = "center",
  intervalo = 5000,
}: Props) {
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(
      () => setAtual((i) => (i + 1) % images.length),
      intervalo
    );
    return () => clearInterval(id);
  }, [images.length, intervalo]);

  return (
    <>
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          aria-hidden={i !== 0}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-[1400ms] ease-in-out ${
            i === atual ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: position }}
        />
      ))}
    </>
  );
}
