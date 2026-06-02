"use client"

import { useRef, useState, useCallback, useEffect, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { AboutModal } from "./about-modal"

// ─── Constants ───────────────────────────────────────────────────────────────

const PROJECTS = [
  { id: 1, title: "AZURE RESIDENCE", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", year: "2024", location: "Istanbul, Turkey", isActive: true },
  { id: 2, title: "NOVA TOWER", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80", year: "2024", location: "Dubai, UAE", isActive: true },
  { id: 3, title: "HORIZON PAVILION", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", year: "2023", location: "Tokyo, Japan", isActive: true },
  { id: 4, title: "TERRA MUSEUM", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80", year: "2023", location: "Berlin, Germany", isActive: true },
  { id: 5, title: "PRISM OFFICES", image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80", year: "2022", location: "London, UK", isActive: false },
  { id: 6, title: "SOLACE RETREAT", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80", year: "2022", location: "Bali, Indonesia", isActive: false },
  { id: 7, title: "VERTEX CENTER", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", year: "2021", location: "Singapore", isActive: false },
  { id: 8, title: "ECHO GALLERY", image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80", year: "2021", location: "Paris, France", isActive: false },
  { id: 9, title: "LUNAR COMPLEX", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", year: "2020", location: "Seoul, Korea", isActive: false },
  { id: 10, title: "STONE VILLA", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", year: "2020", location: "Athens, Greece", isActive: false },
] as const

const CARD_SIZES = {
  desktop: [
    { width: 300, height: 390 }, { width: 310, height: 400 }, { width: 295, height: 385 },
    { width: 315, height: 405 }, { width: 302, height: 392 }, { width: 308, height: 398 },
    { width: 312, height: 402 }, { width: 298, height: 388 }, { width: 305, height: 395 },
    { width: 300, height: 390 },
  ],
  mobile: [
    { width: 140, height: 182 }, { width: 145, height: 188 }, { width: 138, height: 179 },
    { width: 147, height: 190 }, { width: 141, height: 183 }, { width: 144, height: 186 },
    { width: 146, height: 189 }, { width: 139, height: 181 }, { width: 143, height: 185 },
    { width: 140, height: 182 },
  ],
} as const

const SCROLL_PER_ITEM = 140
const MIN_SCROLL = 0
const MAX_SCROLL = (PROJECTS.length - 1) * SCROLL_PER_ITEM

const CARD_ROTATION = { x: -30, y: -30, z: 25 }

const SOCIAL_LINKS = [
  { name: "Instagram", href: "#", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", extra: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></> },
  { name: "LinkedIn", href: "#", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z", extra: <><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></> },
  { name: "Behance", href: "#", path: "", extra: <><path d="M1 12h6v6H1z" /><path d="M1 6h6v6H1z" /><path d="M11 6h7a4 4 0 0 1 0 8h-7z" /><path d="M11 14h7a4 4 0 0 1 0 8h-7z" /></> },
  { name: "Dribbble", href: "#", path: "", extra: <><circle cx="12" cy="12" r="10" /><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" /><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" /><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" /></> },
] as const

// ─── Shared Styles ───────────────────────────────────────────────────────────

const glassStyle = {
  background: "rgba(255, 255, 255, 0.45)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  borderRadius: "2px",
  border: "1px solid rgba(255, 255, 255, 0.5)",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
} as const

const cardBoxShadow = `
  0 0 0 0.5px rgba(0,0,0,0.08),
  0 20px 50px -12px rgba(0,0,0,0.25),
  0 6px 16px -6px rgba(0,0,0,0.15),
  inset 0 1px 0 rgba(255,255,255,0.8),
  inset 0 -1px 0 rgba(0,0,0,0.06)
`

// ─── Sub-components ──────────────────────────────────────────────────────────

interface ProjectCardProps {
  project: typeof PROJECTS[number]
  index: number
  isMobile: boolean
  scrollOffset: number
  hoveredIndex: number | null
  onHover: (index: number | null) => void
  spacing: { x: number; y: number; z: number }
  baseOffset: { x: number; y: number }
}

function ProjectCard({ project, index, isMobile, scrollOffset, hoveredIndex, onHover, spacing, baseOffset }: ProjectCardProps) {
  const cardSizes = isMobile ? CARD_SIZES.mobile : CARD_SIZES.desktop
  const size = cardSizes[index % cardSizes.length]
  const scrollIndex = scrollOffset / SCROLL_PER_ITEM
  const relativeIndex = index - scrollIndex

  const xPos = relativeIndex * spacing.x + baseOffset.x
  const yPos = -relativeIndex * spacing.y + baseOffset.y
  const zPos = -relativeIndex * spacing.z

  const isHovered = hoveredIndex === index
  const hoverOffsetX = isHovered ? 110 : 0
  const hoverOffsetZ = isHovered ? 40 : 0

  const baseOpacity = Math.max(0.55, 1 - Math.abs(relativeIndex) * 0.055)
  const cardOpacity = isHovered ? 1 : baseOpacity
  const zIndex = 100 - index

  const transform = `
    translate3d(${xPos + (project.isActive ? hoverOffsetX : 0)}px, ${yPos}px, ${zPos + (project.isActive ? hoverOffsetZ : 0)}px)
    rotateY(${CARD_ROTATION.y}deg)
    rotateX(${CARD_ROTATION.x}deg)
    rotateZ(${CARD_ROTATION.z}deg)
  `

  const cardContent = (
    <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
      {/* Main card face */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: "3px",
          border: "1.5px solid rgba(255,255,255,0.75)",
          boxShadow: cardBoxShadow,
          transform: "translateZ(8px)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: "2px" }}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 150px, 320px"
          />
        </div>
        {/* Edge shadows */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: "2px",
            background: `
              linear-gradient(to right, rgba(0,0,0,0.18) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.12) 100%),
              linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, transparent 18%, transparent 80%, rgba(0,0,0,0.16) 100%)
            `,
          }}
        />
        {/* Specular highlight */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: 0, left: 0, right: 0,
            height: "35%",
            background: "linear-gradient(155deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.06) 30%, transparent 55%)",
            borderRadius: "2px 2px 0 0",
          }}
        />
        {/* Hover title */}
        {project.isActive && (
          <div
            className="absolute inset-0 flex items-end justify-end p-[18px] transition-opacity duration-300"
            style={{ opacity: isHovered ? 1 : 0 }}
          >
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "10px",
                letterSpacing: "0.9px",
                fontWeight: 500,
                color: "#1a1a1a",
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(10px)",
                borderRadius: "4px",
                padding: "8px 14px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                whiteSpace: "nowrap",
              }}
            >
              {project.title}
            </div>
          </div>
        )}
      </div>
      {/* Right edge (3D depth) */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "3px", bottom: "3px", right: "-8px", width: "8px",
          borderRadius: "0 2px 2px 0",
          transform: "rotateY(90deg)",
          transformOrigin: "left center",
          background: "linear-gradient(to right, rgba(255,255,255,0.30), rgba(220,220,215,0.12))",
          borderTop: "1px solid rgba(255,255,255,0.4)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      />
      {/* Bottom edge (3D depth) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "3px", right: "3px", bottom: "-8px", height: "8px",
          borderRadius: "0 0 2px 2px",
          transform: "rotateX(-90deg)",
          transformOrigin: "top center",
          background: "linear-gradient(to bottom, rgba(200,200,195,0.22), rgba(180,180,175,0.08))",
          borderLeft: "1px solid rgba(255,255,255,0.3)",
          borderRight: "1px solid rgba(0,0,0,0.04)",
        }}
      />
    </div>
  )

  const commonStyle = {
    width: size.width,
    height: size.height,
    left: "50%",
    top: "50%",
    marginLeft: -size.width / 2,
    marginTop: -size.height / 2,
    transformStyle: "preserve-3d" as const,
    transform,
    transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease, filter 0.3s ease",
    zIndex: isHovered ? 200 : zIndex,
    opacity: cardOpacity,
  }

  if (project.isActive) {
    return (
      <Link
        href={`/project/${project.id}`}
        className="absolute cursor-pointer"
        style={{ ...commonStyle, filter: "none" }}
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
      >
        {cardContent}
      </Link>
    )
  }

  return (
    <div
      className="absolute"
      style={{ ...commonStyle, filter: "grayscale(100%)", pointerEvents: "none", cursor: "default" }}
    >
      {cardContent}
    </div>
  )
}

function SocialIcon({ name, href, path, extra, isMobile }: { name: string; href: string; path: string; extra: React.ReactNode; isMobile: boolean }) {
  const iconSize = isMobile ? 16 : 24
  const buttonSize = isMobile ? 38 : 60

  return (
    <a
      href={href}
      className="text-[#3a3a3a] hover:text-[#1a1a1a] transition-all duration-300 hover:scale-105"
      style={{ ...glassStyle, display: "flex", alignItems: "center", justifyContent: "center", width: buttonSize, height: buttonSize }}
      title={name}
    >
      <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {path && <path d={path} />}
        {extra}
      </svg>
    </a>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export function GlassCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartRef = useRef<{ y: number; scrollOffset: number } | null>(null)

  const [isMobile, setIsMobile] = useState(false)
  const [scrollOffset, setScrollOffset] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  // Check mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      setScrollOffset(mobile ? -100 : 120)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Memoized spacing values
  const spacing = useMemo(() => ({
    x: isMobile ? 80 : 140,
    y: isMobile ? 50 : 90,
    z: isMobile ? 15 : 20,
  }), [isMobile])

  const baseOffset = useMemo(() => ({
    x: isMobile ? -120 : -250,
    y: isMobile ? 80 : 220,
  }), [isMobile])

  // Scroll handlers
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setScrollOffset(prev => Math.max(MIN_SCROLL, Math.min(MAX_SCROLL, prev + e.deltaY * 0.5)))
  }, [])

  const handleTouchStart = useCallback((e: TouchEvent) => {
    touchStartRef.current = { y: e.touches[0].clientY, scrollOffset }
  }, [scrollOffset])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!touchStartRef.current) return
    e.preventDefault()
    const deltaY = touchStartRef.current.y - e.touches[0].clientY
    setScrollOffset(Math.max(MIN_SCROLL, Math.min(MAX_SCROLL, touchStartRef.current.scrollOffset + deltaY * 0.8)))
  }, [])

  const handleTouchEnd = useCallback(() => {
    touchStartRef.current = null
  }, [])

  // Attach scroll/touch listeners
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('wheel', handleWheel, { passive: false })
    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleWheel, handleTouchStart, handleTouchMove, handleTouchEnd])

  const scrollProgress = (scrollOffset / MAX_SCROLL) * 100 || 0

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        height: "100dvh",
        background: "linear-gradient(160deg, #f8f8f6 0%, #eeeeec 50%, #e4e4e2 100%)",
        perspective: "1600px",
        perspectiveOrigin: "50% 10%",
      }}
    >
      {/* Ambient light overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 15% 20%, rgba(255,255,255,0.6) 0%, transparent 50%)" }}
      />

      {/* 3D Stage */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: "preserve-3d", transform: "rotateX(30deg) rotateZ(-6deg)" }}
      >
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            isMobile={isMobile}
            scrollOffset={scrollOffset}
            hoveredIndex={hoveredIndex}
            onHover={setHoveredIndex}
            spacing={spacing}
            baseOffset={baseOffset}
          />
        ))}
      </div>

      {/* Diagonal fades */}
      <div className="absolute inset-0 pointer-events-none z-10" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 12%, transparent 30%)" }} />
      <div className="absolute inset-0 pointer-events-none z-10" style={{ background: "linear-gradient(315deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.45) 12%, transparent 30%)" }} />

      {/* Profile Section */}
      <div
        className="absolute z-20"
        style={{ left: isMobile ? 16 : 56, top: isMobile ? 16 : 56, right: isMobile ? 16 : "auto" }}
      >
        <div className={isMobile ? "flex flex-row items-center" : "flex items-start"} style={{ gap: isMobile ? 14 : 36 }}>
          {/* Profile image */}
          <div
            className="flex-shrink-0 overflow-hidden relative"
            style={{
              width: isMobile ? 70 : 180,
              height: isMobile ? 70 : 180,
              borderRadius: "2px",
              boxShadow: "0 28px 70px rgba(0, 0, 0, 0.2), 0 12px 28px rgba(0, 0, 0, 0.14)",
            }}
          >
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{ borderRadius: "2px", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7)" }}
            />
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
              alt="Profile"
              width={180}
              height={180}
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col" style={{ gap: isMobile ? 6 : 18 }}>
            <h1
              className="text-[#1a1a1a] font-semibold"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: isMobile ? 24 : 64,
                letterSpacing: "-0.03em",
                lineHeight: 1,
                textShadow: "0 2px 30px rgba(255,255,255,0.95)",
              }}
            >
              John Doe
            </h1>

            <div style={{ ...glassStyle, display: "inline-flex", alignSelf: "flex-start", padding: isMobile ? "8px 12px" : "14px 26px" }}>
              <p
                className="text-[#2a2a2a]"
                style={{ fontFamily: "var(--font-sans)", fontSize: isMobile ? 11 : 18, letterSpacing: "0.01em", fontWeight: 500 }}
              >
                Creative Director & Visual Designer
              </p>
            </div>

            <button
              onClick={() => setIsAboutOpen(true)}
              className="group self-start relative text-[#666666] hover:text-[#1a1a1a] transition-colors duration-400"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: isMobile ? 11 : 15,
                letterSpacing: "0.12em",
                fontWeight: 500,
                background: "transparent",
                border: "none",
                padding: 0,
                marginTop: isMobile ? 2 : 14,
                cursor: "pointer",
                textTransform: "uppercase",
              }}
            >
              <span className="flex items-center" style={{ gap: isMobile ? 8 : 12 }}>
                <span className="relative">
                  About Me
                  <span className="absolute bottom-[-3px] left-0 w-0 h-[1.5px] bg-[#1a1a1a] group-hover:w-full transition-all duration-400" />
                </span>
                <svg
                  className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400"
                  width={isMobile ? 14 : 20}
                  height={isMobile ? 14 : 20}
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
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div
        className="z-20"
        style={{
          position: "absolute",
          right: isMobile ? 0 : 56,
          bottom: 0,
          left: isMobile ? 0 : "auto",
          paddingBottom: isMobile ? 16 : 56,
          paddingLeft: isMobile ? 16 : undefined,
          paddingRight: isMobile ? 16 : undefined,
          paddingTop: isMobile ? 12 : undefined,
          background: isMobile ? "linear-gradient(to top, rgba(238,238,236,0.98) 70%, transparent 100%)" : undefined,
        }}
      >
        <div className={isMobile ? "flex flex-col items-center" : "flex flex-col items-end"} style={{ gap: isMobile ? 10 : 18 }}>
          {/* Contact pills */}
          <div className={isMobile ? "flex flex-wrap justify-center" : "flex items-center"} style={{ gap: isMobile ? 8 : 14 }}>
            {/* Location */}
            <div
              className="flex items-center text-[#2a2a2a]"
              style={{ ...glassStyle, gap: isMobile ? 5 : 10, padding: isMobile ? "8px 12px" : "14px 26px" }}
            >
              <svg width={isMobile ? 12 : 20} height={isMobile ? 12 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: isMobile ? 10 : 16, letterSpacing: "0.01em", fontWeight: 500 }}>
                Istanbul, Turkey
              </span>
            </div>

            {/* Email */}
            <a
              href="mailto:hello@johndoe.com"
              className="flex items-center text-[#2a2a2a] hover:text-[#1a1a1a] transition-colors duration-300"
              style={{ ...glassStyle, gap: isMobile ? 5 : 10, padding: isMobile ? "8px 12px" : "14px 26px" }}
            >
              <svg width={isMobile ? 12 : 20} height={isMobile ? 12 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: isMobile ? 10 : 16, letterSpacing: "0.01em", fontWeight: 500 }}>
                hello@johndoe.com
              </span>
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center" style={{ gap: isMobile ? 8 : 12 }}>
            {SOCIAL_LINKS.map((social) => (
              <SocialIcon key={social.name} {...social} isMobile={isMobile} />
            ))}
          </div>
        </div>
      </div>

      {/* Ambient blobs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ top: "-10%", right: "-5%", background: "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ bottom: "5%", left: "0%", background: "radial-gradient(circle, rgba(185,200,210,0.18) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      {/* Scroll indicator (desktop only) */}
      {!isMobile && (
        <div className="absolute bottom-4 left-4 z-50 flex items-center gap-3">
          <span className="text-[#999999]" style={{ fontFamily: "var(--font-sans)", fontSize: 10, letterSpacing: "0.2px" }}>
            SCROLL TO NAVIGATE
          </span>
          <div className="w-[60px] h-[2px] rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.1)" }}>
            <div className="h-full rounded-full transition-all duration-200" style={{ width: `${scrollProgress}%`, background: "#1a1a1a" }} />
          </div>
        </div>
      )}

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </section>
  )
}
