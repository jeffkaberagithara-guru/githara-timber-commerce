export type Photo = {
  src: string;
  alt: string;
  credit: { label: string; href: string };
};

const unsplashCredit = (path: string) => ({
  label: "Unsplash",
  href: `https://unsplash.com/photos/${path}`,
});

/**
 * Real editorial/material photography served locally (downloaded from Unsplash;
 * see docs/design/ASSET-CREDITS.md). Local hosting keeps the showcase reliable
 * and fast while preserving clear source credit.
 */
export const photos = {
  hero: {
    src: "/images/photos/hero-interior.jpg",
    alt: "Warm timber-lined living space with natural light",
    credit: unsplashCredit("9M66C_w_ToM"),
  },
  timber: {
    src: "/images/photos/timber-stack.jpg",
    alt: "Sawn timber stacked in a workshop yard",
    credit: unsplashCredit("4zqvu9dyvSk"),
  },
  grain: {
    src: "/images/photos/wood-grain.jpg",
    alt: "Close-up of natural wood grain texture",
    credit: unsplashCredit("2LJ4rqK2qfU"),
  },
  cabinetry: {
    src: "/images/photos/cabinetry.jpg",
    alt: "Refined wooden cabinetry in a calm interior",
    credit: unsplashCredit("RqO6kwm4tZY"),
  },
  doors: {
    src: "/images/photos/joinery-door.jpg",
    alt: "Solid wood door detail in a bright interior",
    credit: unsplashCredit("eyEy5YZhSvU"),
  },
  flooring: {
    src: "/images/photos/flooring.jpg",
    alt: "Timber flooring in a light-filled room",
    credit: unsplashCredit("2gDwlIim3Uw"),
  },
  workshop: {
    src: "/images/photos/workshop.jpg",
    alt: "Woodworking tools on a solid workbench",
    credit: unsplashCredit("t5YUoHW6zRo"),
  },
  joinery: {
    src: "/images/photos/joinery-craft.jpg",
    alt: "Craftsman measuring timber for precise joinery",
    credit: unsplashCredit("IH7wPsjwomc"),
  },
  interior: {
    src: "/images/photos/living-room.jpg",
    alt: "Calm living room with warm wood furniture",
    credit: unsplashCredit("TRCJ-87Yoh0"),
  },
  texture: {
    src: "/images/photos/wood-texture.jpg",
    alt: "Natural timber surface texture",
    credit: unsplashCredit("adK3Vu70DEQ"),
  },
  boards: {
    src: "/images/photos/board-panels.jpg",
    alt: "Stacked timber boards and panels",
    credit: unsplashCredit("Sj0nhVIb4eY"),
  },
  showroom: {
    src: "/images/photos/calm-interior.jpg",
    alt: "Minimal interior with warm wooden tones",
    credit: unsplashCredit("RUvW1KGD9a4"),
  },
} as const satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const craftVideo = {
  src: "/videos/woodworking-craft.mp4",
  poster: photos.workshop.src,
  credit: {
    label: "Video: Pexels (cottonbro studio)",
    href: "https://www.pexels.com/video/a-man-sanding-a-wood-plank-3195394/",
  },
} as const;
