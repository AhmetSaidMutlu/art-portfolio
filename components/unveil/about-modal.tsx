"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface AboutModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
      const timer = setTimeout(() => setIsVisible(false), 400)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      window.addEventListener("keydown", handleEscape)
      return () => window.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isVisible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        opacity: isOpen ? 1 : 0,
        transition: "opacity 0.4s ease",
      }}
    >
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(248, 248, 246, 0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className="relative w-full max-w-5xl mx-4 overflow-hidden"
        style={{
          background: "rgba(255, 255, 255, 0.5)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          borderRadius: "2px",
          border: "1px solid rgba(255, 255, 255, 0.6)",
          boxShadow: "0 32px 80px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255,255,255,0.7)",
          transform: isOpen ? "translateY(0) scale(1)" : "translateY(20px) scale(0.98)",
          opacity: isOpen ? 1 : 0,
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 text-[#666666] hover:text-[#1a1a1a] transition-colors duration-300"
          style={{
            background: "rgba(255, 255, 255, 0.5)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderRadius: "2px",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            padding: "12px",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'}`} style={{ padding: isMobile ? "32px 24px" : "56px" }}>
          {/* Left - Image */}
          <div
            className="flex-shrink-0"
            style={{
              width: isMobile ? "100%" : "320px",
              marginBottom: isMobile ? "32px" : "0",
              marginRight: isMobile ? "0" : "56px",
            }}
          >
            <div
              className="relative overflow-hidden"
              style={{
                width: "100%",
                aspectRatio: "4/5",
                borderRadius: "2px",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.15)",
              }}
            >
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  borderRadius: "2px",
                  border: "1px solid rgba(255,255,255,0.5)",
                }}
              />
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="John Doe"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="flex-1">
            <h2
              className="text-[#1a1a1a] font-semibold"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: isMobile ? "32px" : "48px",
                letterSpacing: "-0.03em",
                lineHeight: "1.1",
                marginBottom: "24px",
              }}
            >
              John Doe
            </h2>

            <div
              style={{
                display: "inline-flex",
                padding: isMobile ? "10px 16px" : "12px 20px",
                background: "rgba(255, 255, 255, 0.5)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: "2px",
                border: "1px solid rgba(255, 255, 255, 0.5)",
                marginBottom: "32px",
              }}
            >
              <p
                className="text-[#2a2a2a]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: isMobile ? "12px" : "14px",
                  letterSpacing: "0.01em",
                  fontWeight: 500,
                }}
              >
                Creative Director & Visual Designer
              </p>
            </div>

            <div
              className="text-[#444444]"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: isMobile ? "14px" : "16px",
                lineHeight: "1.8",
                letterSpacing: "0.01em",
              }}
            >
              <p style={{ marginBottom: "20px" }}>
                With over 15 years of experience in creative direction and visual design, 
                I specialize in crafting compelling brand identities and immersive digital experiences 
                that resonate with audiences worldwide.
              </p>
              <p style={{ marginBottom: "20px" }}>
                My approach combines strategic thinking with artistic vision, ensuring every project 
                not only looks exceptional but also achieves its business objectives. I believe in 
                the power of minimalism and thoughtful design to communicate complex ideas simply.
              </p>
              <p style={{ marginBottom: "32px" }}>
                Based in Istanbul, I work with clients globally, from innovative startups to 
                established brands seeking to evolve their visual language.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              {[
                { number: "15+", label: "Years Experience" },
                { number: "200+", label: "Projects Completed" },
                { number: "50+", label: "Awards Won" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-[#1a1a1a] font-semibold"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: isMobile ? "28px" : "36px",
                      letterSpacing: "-0.02em",
                      lineHeight: "1",
                    }}
                  >
                    {stat.number}
                  </div>
                  <div
                    className="text-[#666666]"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: isMobile ? "11px" : "12px",
                      letterSpacing: "0.05em",
                      marginTop: "8px",
                      textTransform: "uppercase",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="mailto:hello@johndoe.com"
              className="inline-flex items-center gap-3 text-[#1a1a1a] hover:text-[#444444] transition-colors duration-300"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: isMobile ? "13px" : "14px",
                letterSpacing: "0.1em",
                fontWeight: 500,
                textTransform: "uppercase",
                padding: isMobile ? "14px 24px" : "16px 32px",
                background: "rgba(255, 255, 255, 0.6)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: "2px",
                border: "1px solid rgba(255, 255, 255, 0.5)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
              }}
            >
              <span>Get in Touch</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
