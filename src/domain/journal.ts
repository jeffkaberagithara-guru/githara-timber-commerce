export type JournalSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type JournalArticle = {
  slug: string;
  guideNumber: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  pullQuote: string;
  sections: JournalSection[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "understanding-timber-dimensions",
    guideNumber: "Guide 01",
    category: "Technical guide",
    readTime: "6 min read",
    title: "Understanding timber dimensions: nominal versus finished sizes.",
    excerpt:
      "Nominal and finished sizes are not the same thing. Reading thickness, width and length together with the selling unit prevents costly mis-specification.",
    image: "/images/demo/journal-dimensions.svg",
    imageAlt: "Illustrative study of timber board dimensions and grain",
    pullQuote:
      "A dimension is only meaningful when it is read together with the unit it is priced in.",
    sections: [
      {
        heading: "Nominal size is a starting point",
        paragraphs: [
          "Timber is often described by a nominal size, the rough section a mill plans around. Once a board is planed, profiled or sanded, the finished size is smaller. The difference is not a defect; it is the material removed to make the board straight, square and consistent.",
          "When a drawing specifies a finished dimension, the specification should say so explicitly. When a supplier lists a nominal size, the buyer should confirm the expected finished section before ordering.",
        ],
      },
      {
        heading: "Read thickness, width and length together",
        paragraphs: [
          "It is easy to compare two boards on price while overlooking that one is priced per linear metre and the other per piece, or that one is 100 mm wide and the other 150 mm. A useful comparison normalises the material to a common basis.",
          "For a quick sanity check, convert a section to volume or to a per-metre basis and compare like with like. This is exactly the kind of calculation the material-volume tool in this showcase demonstrates.",
        ],
        list: [
          "Confirm the selling unit: linear metre, square metre, sheet or item.",
          "Confirm whether the listed size is nominal or finished.",
          "Check that width and thickness suit the fixing, span and finish.",
          "Allow for wastage, machining and offcuts in the project quantity.",
        ],
      },
      {
        heading: "Why it matters on site",
        paragraphs: [
          "A small misread dimension multiplies across a project. A door frame that is 5 mm off, a shelf that does not clear a cabinet, or a floor run that misses its expansion allowance can each cost more than the timber itself.",
          "The safest habit is to write the unit and the basis beside every dimension. If a specification cannot answer “nominal or finished, and priced how?”, it is not yet ready to order.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-board-for-cabinetry",
    guideNumber: "Guide 02",
    category: "Materials",
    readTime: "5 min read",
    title: "Choosing the right board for cabinetry.",
    excerpt:
      "Plywood, MDF, blockboard and veneered panels solve different problems. The right choice depends on span, edges, moisture and finish.",
    image: "/images/demo/journal-cabinetry.svg",
    imageAlt: "Illustrative cabinetry panel with exposed plywood edges",
    pullQuote: "Choose the board for the job it has to do, not only for the face it shows.",
    sections: [
      {
        heading: "Start with structure, not surface",
        paragraphs: [
          "A cabinet is a small structure. Its carcass has to carry shelves, doors and the loads placed on them, and it has to stay stable as humidity changes. The surface veneer is the last decision, not the first.",
          "Plywood offers a strong, dimensionally stable core with a visible edge. MDF machines cleanly and takes paint well but needs support over long spans. Blockboard sits between the two, with a stripped core that behaves differently again.",
        ],
      },
      {
        heading: "Think about edges and moisture",
        paragraphs: [
          "Exposed edges are a design decision. A birch ply edge can be sanded and finished as a feature. MDF edges usually need banding or filling before paint. In moisture-aware areas, the adhesive class and edge sealing matter as much as the face.",
          "For any wet or humid application, confirm the board's intended use with the supplier. A decorative panel is not automatically a moisture-resistant one.",
        ],
        list: [
          "Span and load: shelves may need a thicker board or a support.",
          "Edge treatment: exposed, banded or painted?",
          "Moisture exposure: confirm the appropriate board class.",
          "Finish: some surfaces take paint or veneer better than others.",
        ],
      },
      {
        heading: "A practical selection habit",
        paragraphs: [
          "Write the requirement in plain language before opening a catalogue: “a painted carcass that spans 900 mm, with a clean exposed edge on the end panel.” That sentence narrows the options faster than any comparison table.",
          "Then confirm availability in your actual thickness and sheet size. A perfect board that only exists in the wrong thickness is not a solution.",
        ],
      },
    ],
  },
  {
    slug: "natural-wood-finishes-explained",
    guideNumber: "Guide 03",
    category: "Craftsmanship",
    readTime: "7 min read",
    title: "Natural wood finishes explained.",
    excerpt:
      "Penetrating oils, hardwax finishes and film coatings change how wood wears and how grain is perceived. Understanding the trade-offs is the first step.",
    image: "/images/demo/journal-finishes.svg",
    imageAlt: "Illustrative finish study showing warm wood tones",
    pullQuote: "A finish is not a coat on top of the material. It changes how the material ages.",
    sections: [
      {
        heading: "Three broad families",
        paragraphs: [
          "Penetrating oils soak into the surface and leave the wood looking and feeling close to its natural state. Hardwax finishes combine oils and waxes for a low-sheen, repairable surface. Film finishes such as lacquers and varnishes sit on top and build a protective layer.",
          "Each family has a different maintenance story. A penetrating oil can often be spot-repaired. A film finish may need to be sanded back and recoated across a larger area when it fails.",
        ],
      },
      {
        heading: "Grain, colour and sheen",
        paragraphs: [
          "Any finish changes the appearance of timber. Oils tend to deepen the grain and add warmth. Some waterborne finishes stay closer to the raw colour. Sheen level changes how light moves across the surface, which can matter more than the product name.",
          "Always test on the actual species and cut. The same finish on oak, mvule and walnut will read differently, and end-grain will absorb more than face grain.",
        ],
        list: [
          "Test on an offcut of the actual material.",
          "Apply the same number of coats you plan to use.",
          "Let the sample cure before judging colour.",
          "Check compatibility between finish and any prior treatment.",
        ],
      },
      {
        heading: "Maintenance is part of the specification",
        paragraphs: [
          "A finish is a commitment. A low-sheen oil on a dining table may need periodic refreshing; a harder film finish may resist wear longer but be harder to repair invisibly. Decide which trade-off suits the space.",
          "For high-use or exterior work, confirm the product's intended use and the manufacturer's guidance. This showcase offers general orientation, not a site-specific specification.",
        ],
      },
    ],
  },
  {
    slug: "timber-in-contemporary-architecture",
    guideNumber: "Guide 04",
    category: "Architecture",
    readTime: "10 min read",
    title: "Timber in contemporary architecture.",
    excerpt:
      "Structural hardwoods and engineered timber assemblies are shaping calmer, warmer interiors. The detail is where timber architecture succeeds or fails.",
    image: "/images/demo/journal-architecture.svg",
    imageAlt: "Illustrative contemporary timber interior with vertical fins",
    pullQuote: "Timber architecture is decided at the junctions, not in the render.",
    sections: [
      {
        heading: "Warmth with discipline",
        paragraphs: [
          "Timber brings warmth, texture and acoustic softness to interiors that glass and concrete cannot. Its appeal is immediate, but its performance depends on disciplined detailing: movement, moisture, fixing and finish.",
          "A contemporary timber interior often combines structural members, linings and joinery in one visual language. That coherence comes from choosing a small palette of species and finishes and repeating them with care.",
        ],
      },
      {
        heading: "Engineered assemblies",
        paragraphs: [
          "Engineered timber products such as glued laminated members, cross-laminated panels and veneered sheets allow larger spans and more predictable movement than solid sections alone. They are still timber, and they still move with humidity.",
          "For any structural use, the assembly must be designed and checked by qualified professionals for the specific project. Material selection in this showcase is illustrative and cannot substitute for engineering.",
        ],
        list: [
          "Coordinate movement joints and fixing tolerances early.",
          "Keep timber dry during construction and allow it to acclimatise.",
          "Separate timber from damp masonry and direct water.",
          "Specify finishes that can be maintained in the completed space.",
        ],
      },
      {
        heading: "The detail is the design",
        paragraphs: [
          "A shadow gap, an expressed edge, a consistent grain direction: these small decisions carry the experience of a timber interior. They are also where budgets and site conditions put pressure on the concept.",
          "The most convincing timber architecture resolves those pressures without losing the logic of the material. That is a design and engineering conversation, not a catalogue choice alone.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((article) => article.slug === slug);
}
