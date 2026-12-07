import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Projects",
  description: "Shop timber and wood materials by project type — roofing, furniture, cabinetry, flooring and more.",
};

const projects = [
  { name: "Roofing & structure", note: "Framing timber, battens and treated lengths for structural work.", image: "/images/demo/timber-length.svg" },
  { name: "Furniture making", note: "Hardwoods, boards and finishes for crafted pieces.", image: "/images/demo/veneer-panel.svg" },
  { name: "Cabinetry & fit-out", note: "Panels, MDF, edging and hardware for interior joinery.", image: "/images/demo/plywood-sheet.svg" },
  { name: "Doors & interiors", note: "Skirting, mouldings and interior wood components.", image: "/images/demo/veneer-panel.svg" },
  { name: "Decking & exterior", note: "Exterior profiles and treatment-aware material choices.", image: "/images/demo/decking-board.svg" },
  { name: "DIY & woodworking", note: "Accessible materials and essentials for smaller builds.", image: "/images/demo/hardware.svg" },
];

export default function ProjectsPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Projects"
        title="Start with what you're building."
        description="A practical way into the catalogue. Choose the kind of work, then narrow by material, size and finish."
      />
      <section className="container-editorial py-12 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.name} href="/shop" className="group border border-border bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e2d7]">
                <Image src={project.image} alt="" fill className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-6">
                <h2 className="font-display text-2xl tracking-[-0.02em] text-forest">{project.name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{project.note}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-forest">
                  Browse materials <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </StorefrontShell>
  );
}
