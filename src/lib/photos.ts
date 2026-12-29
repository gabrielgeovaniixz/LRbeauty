import type { StaticImageData } from "next/image";
import design from "@/assets/fotos/design.webp";
import lamination from "@/assets/fotos/lamination.webp";
import laminationMicro from "@/assets/fotos/lamination-micro.webp";
import laminationTintura from "@/assets/fotos/lamination-tintura.webp";
import olharNatural from "@/assets/fotos/olhar-natural.webp";
import sobrancelhaAntes from "@/assets/fotos/sobrancelha-antes.webp";
import sobrancelhaDepois from "@/assets/fotos/sobrancelha-depois.webp";
import ciliosAntes from "@/assets/fotos/cilios-antes.webp";
import ciliosDepois from "@/assets/fotos/cilios-depois.webp";

/** Fotos enviadas pelo usuário ou publicadas em @lila_espacobeauty (com `post`). O título segue a legenda da publicação. */
export type Photo = { src: StaticImageData; title: string; alt: string; post?: string };

export const gallery: Photo[] = [
  { src: olharNatural, title: "Sobrancelhas de fios aparentes", alt: "Rosto de perto, com sobrancelhas cheias e fios bem definidos." },
  { src: laminationTintura, title: "Brow lamination e tintura", alt: "Rosto de frente, com as sobrancelhas preenchidas e os fios penteados para cima.", post: "p/Da1NaEGjXm7" },
  { src: design, title: "Design de sobrancelhas", alt: "Cliente de cabelo cacheado, com sobrancelhas de desenho natural.", post: "reel/DesLtV6RXLS" },
  { src: laminationMicro, title: "Brow lamination com micropigmentação", alt: "Cliente de cabelo liso, com sobrancelhas definidas e fios alinhados.", post: "reel/DYlIBDqBpYP" },
  { src: lamination, title: "Brow lamination", alt: "Cliente de cabelo cacheado, com sobrancelhas cheias e penteadas.", post: "reel/Da6m0WftZhJ" },
];

export const cases = [
  { id: "sobrancelha", name: "Sobrancelha", before: sobrancelhaAntes, after: sobrancelhaDepois, alt: "sobrancelha vista de perto" },
  { id: "cilios", name: "Cílios, lash lifting", before: ciliosAntes, after: ciliosDepois, alt: "cílios vistos de perto" },
] as const;
