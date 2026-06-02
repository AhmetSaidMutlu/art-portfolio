import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "AZURE RESIDENCE",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    year: "2024",
    location: "Istanbul, Turkey",
    isActive: true,
    category: "Residential",
    area: "450 m²",
    description: "A contemporary residential project that seamlessly blends modern architecture with the natural landscape. The design emphasizes open spaces, natural light, and sustainable materials to create a harmonious living environment.",
    details: "The Azure Residence features floor-to-ceiling windows, a cantilevered upper floor, and an integrated garden system. The interior spaces flow naturally into outdoor terraces, creating a continuous living experience that celebrates the Mediterranean climate.",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    ],
  },
  {
    id: 2,
    title: "NOVA TOWER",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    year: "2024",
    location: "Dubai, UAE",
    isActive: true,
    category: "Commercial",
    area: "12,000 m²",
    description: "A landmark commercial tower that redefines the Dubai skyline. The building features a dynamic facade system that responds to solar conditions while creating a distinctive visual identity.",
    details: "Nova Tower incorporates advanced sustainability features including solar panels, rainwater harvesting, and a double-skin facade that reduces cooling loads by 40%. The ground floor features a public plaza with retail and cultural spaces.",
    gallery: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    ],
  },
  {
    id: 3,
    title: "HORIZON PAVILION",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    year: "2023",
    location: "Tokyo, Japan",
    isActive: true,
    category: "Cultural",
    area: "2,800 m²",
    description: "An exhibition pavilion that explores the intersection of traditional Japanese architecture and contemporary design. The structure appears to float above a reflecting pool, creating a meditative atmosphere.",
    details: "The Horizon Pavilion uses a innovative timber construction system inspired by traditional Japanese joinery. The interior spaces can be reconfigured using sliding screens to accommodate various exhibition formats.",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
    ],
  },
  {
    id: 4,
    title: "TERRA MUSEUM",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    year: "2023",
    location: "Berlin, Germany",
    isActive: true,
    category: "Cultural",
    area: "8,500 m²",
    description: "A natural history museum that celebrates the relationship between architecture and earth. The building is partially embedded into the landscape, with green roofs that blend into the surrounding park.",
    details: "Terra Museum features a central atrium inspired by geological formations, with rammed earth walls that showcase local soil colors. The exhibition spaces are organized around a spiral circulation path that guides visitors through the narrative.",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
  },
  {
    id: 5,
    title: "PRISM OFFICES",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
    year: "2022",
    location: "London, UK",
    isActive: false,
    category: "Commercial",
    area: "6,200 m²",
    description: "A workplace designed for the future of work. The building features flexible floor plates, abundant natural light, and biophilic design elements that promote wellbeing and productivity.",
    details: "Prism Offices achieved BREEAM Outstanding certification through its innovative approach to energy efficiency and occupant wellness. The facade features a kinetic shading system that creates ever-changing patterns of light and shadow.",
    gallery: [
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    ],
  },
  {
    id: 6,
    title: "SOLACE RETREAT",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    year: "2022",
    location: "Bali, Indonesia",
    isActive: false,
    category: "Hospitality",
    area: "1,200 m²",
    description: "A luxury wellness retreat nestled in the Balinese jungle. The design draws from traditional Balinese architecture while incorporating contemporary comfort and sustainability.",
    details: "Solace Retreat features six private villas connected by elevated walkways through the forest canopy. Each villa includes an infinity pool, open-air living spaces, and views of the surrounding rice terraces.",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
  },
  {
    id: 7,
    title: "VERTEX CENTER",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    year: "2021",
    location: "Singapore",
    isActive: false,
    category: "Mixed Use",
    area: "15,000 m²",
    description: "A mixed-use development that creates a new urban node in Singapore. The project combines retail, office, and residential uses around a central public garden.",
    details: "Vertex Center features a dramatic canopy structure that provides shade and rain protection for the public spaces below. The residential towers are oriented to capture prevailing breezes and minimize solar gain.",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
    ],
  },
  {
    id: 8,
    title: "ECHO GALLERY",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
    year: "2021",
    location: "Paris, France",
    isActive: false,
    category: "Cultural",
    area: "3,400 m²",
    description: "A contemporary art gallery in the heart of Paris. The design creates a dialogue between historic and contemporary architecture while providing optimal conditions for displaying art.",
    details: "Echo Gallery features a series of interconnected volumes with varying ceiling heights and natural lighting conditions. The facade incorporates historic elements salvaged from the previous building on the site.",
    gallery: [
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    ],
  },
  {
    id: 9,
    title: "LUNAR COMPLEX",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    year: "2020",
    location: "Seoul, Korea",
    isActive: false,
    category: "Residential",
    area: "22,000 m²",
    description: "A residential complex that reimagines urban living in Seoul. The design prioritizes community spaces and connection to nature in a dense urban context.",
    details: "Lunar Complex features staggered building volumes that create private terraces and shared gardens at multiple levels. The ground floor is entirely dedicated to community facilities and retail.",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    ],
  },
  {
    id: 10,
    title: "STONE VILLA",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    year: "2020",
    location: "Athens, Greece",
    isActive: false,
    category: "Residential",
    area: "380 m²",
    description: "A private villa overlooking the Aegean Sea. The design draws from the local vernacular while creating contemporary living spaces that embrace the Mediterranean lifestyle.",
    details: "Stone Villa is built entirely from local limestone, with thick walls that provide natural insulation. The interior spaces open onto a series of terraces and a courtyard with an ancient olive tree.",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
  },
]

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = projects.find((p) => p.id === parseInt(id))

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f8f6]">
        <p className="text-[#666666]">Project not found</p>
      </div>
    )
  }

  return (
    <main
      className="min-h-screen"
      style={{
        background: "linear-gradient(160deg, #f8f8f6 0%, #eeeeec 50%, #e4e4e2 100%)",
      }}
    >
      {/* Back button - positioned at top left */}
      <Link
        href="/"
        className="fixed top-6 left-6 md:top-8 md:left-8 z-50 group flex items-center gap-3 transition-all duration-300"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "14px",
          letterSpacing: "0.8px",
          fontWeight: 500,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          padding: "14px 24px",
          borderRadius: "4px",
          border: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          color: "#1a1a1a",
        }}
      >
        <svg
          className="rotate-180 group-hover:-translate-x-1 transition-transform duration-300"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
        <span className="relative">
          BACK
          <span className="absolute bottom-[-3px] left-0 w-0 h-[1px] bg-[#1a1a1a] group-hover:w-full transition-all duration-300" />
        </span>
      </Link>

      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          style={{ filter: project.isActive ? "none" : "grayscale(100%)" }}
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, transparent 40%, rgba(248,248,246,0.8) 80%, #f8f8f6 100%)",
          }}
        />
        
        {/* Project Title Overlay */}
        <div className="absolute bottom-12 left-12 right-12">
          <div className="flex items-end justify-between">
            <div>
              <p
                className="text-[#666666] mb-2"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                  letterSpacing: "1px",
                }}
              >
                {project.category.toUpperCase()}
              </p>
              <h1
                className="text-[#1a1a1a]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(36px, 6vw, 72px)",
                  fontWeight: 600,
                  letterSpacing: "-1.5px",
                  lineHeight: "1",
                }}
              >
                {project.title}
              </h1>
            </div>
            
            {!project.isActive && (
              <div
                className="px-4 py-2 rounded"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(0,0,0,0.1)",
                }}
              >
                <span
                  className="text-[#888888]"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    letterSpacing: "1px",
                  }}
                >
                  ARCHIVED PROJECT
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="px-12 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Meta Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 pb-16 border-b border-[#ddd]">
            {[
              { label: "YEAR", value: project.year },
              { label: "LOCATION", value: project.location },
              { label: "CATEGORY", value: project.category },
              { label: "AREA", value: project.area },
            ].map((item) => (
              <div key={item.label}>
                <p
                  className="text-[#999999] mb-2"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "10px",
                    letterSpacing: "1.5px",
                  }}
                >
                  {item.label}
                </p>
                <p
                  className="text-[#1a1a1a]"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    letterSpacing: "0.2px",
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="grid md:grid-cols-2 gap-16 mb-20">
            <div>
              <h2
                className="text-[#1a1a1a] mb-6"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "24px",
                  fontWeight: 600,
                  letterSpacing: "-0.5px",
                }}
              >
                Overview
              </h2>
              <p
                className="text-[#555555]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "16px",
                  lineHeight: "1.8",
                  letterSpacing: "0.1px",
                }}
              >
                {project.description}
              </p>
            </div>
            <div>
              <h2
                className="text-[#1a1a1a] mb-6"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "24px",
                  fontWeight: 600,
                  letterSpacing: "-0.5px",
                }}
              >
                Details
              </h2>
              <p
                className="text-[#555555]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "16px",
                  lineHeight: "1.8",
                  letterSpacing: "0.1px",
                }}
              >
                {project.details}
              </p>
            </div>
          </div>

          {/* Gallery */}
          <div>
            <h2
              className="text-[#1a1a1a] mb-8"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "-0.5px",
              }}
            >
              Gallery
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {project.gallery.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] overflow-hidden group"
                  style={{
                    borderRadius: "4px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                  }}
                >
                  <Image
                    src={img}
                    alt={`${project.title} - Image ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ filter: project.isActive ? "none" : "grayscale(100%)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-12 py-8 border-t border-[#ddd]">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <p
            className="text-[#999999]"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              letterSpacing: "0.5px",
            }}
          >
            John Doe Architecture Studio
          </p>
          <Link
            href="/"
            className="group flex items-center gap-2 text-[#666666] hover:text-[#1a1a1a] transition-colors duration-300"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              letterSpacing: "0.8px",
            }}
          >
            VIEW ALL PROJECTS
            <svg
              className="group-hover:translate-x-1 transition-transform duration-300"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </footer>
    </main>
  )
}
