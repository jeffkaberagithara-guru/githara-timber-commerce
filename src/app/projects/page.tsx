import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects",
  description:
    "Explore showcase materials by project type — structure, furniture, cabinetry, doors, flooring and woodcraft.",
};

const projects = [
  {
    name: "Roofing & structure",
    note: "Framing, battens and milled lengths for structural work.",
    href: "/categories/timber",
    image: photos.timber.src,
    alt: photos.timber.alt,
  },
  {
    name: "Furniture making",
    note: "Hardwoods and boards selected for craft and grain.",
    href: "/categories/hardwood",
    image: photos.joinery.src,
    alt: photos.joinery.alt,
  },
  {
    name: "Cabinetry & fit-out",
    note: "Ply, veneer and engineered sheets for interior joinery.",
    href: "/categories/boards-panels",
    image: photos.cabinetry.src,
    alt: photos.cabinetry.alt,
  },
  {
    name: "Doors & interiors",
    note: "Architectural doors, frames and interior components.",
    href: "/categories/doors-frames",
    image: photos.doors.src,
    alt: photos.doors.alt,
  },
  {
    name: "Flooring",
    note: "Engineered and solid planks with wear-layer context.",
    href: "/categories/flooring",
    image: photos.flooring.src,
    alt: photos.flooring.alt,
  },
  {
    name: "Woodcraft & objects",
    note: "Small-format pieces, samples and finishing accessories.",
    href: "/categories/woodcraft",
    image: photos.workshop.src,
    alt: photos.workshop.alt,
  },
];

export default function ProjectsPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Projects"
        title="Start with what you're building."
        description="A practical way into the catalogue. Choose the kind of work, then narrow by material, size and finish. All records are illustrative showcase data."
      />
      <section className="container-editorial py-12 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.name}
              href={project.href}
              className="group border-border hover:border-forest/30 border bg-white transition-colors"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e2d7]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h2 className="font-display text-forest text-2xl tracking-[-0.02em]">
                  {project.name}
                </h2>
                <p className="text-muted mt-2 text-sm leading-6">{project.note}</p>
                <span className="text-forest mt-5 inline-flex items-center gap-2 text-[13px] font-semibold">
                  Browse materials{" "}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </StorefrontShell>
  );
}
