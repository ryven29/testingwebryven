"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaHeart,
  FaHandHoldingHeart,
  FaShieldAlt,
  FaChartLine,
  FaUsers,
  FaGlobeAsia,
  FaHospital,
  FaBoxOpen,
  FaCalendarAlt,
  FaUserTie,
} from "react-icons/fa"
import Header from "../components/Header"
import Footer from "../components/Footer"

// ─── Kitabisa Stats Data ─────────────────────────────────────────────────────
const stats = [
  { icon: <FaChartLine />, label: "Total Donasi", value: ">Rp500M" },
  { icon: <FaUsers />, label: "Pengguna", value: ">7 Juta" },
  { icon: <FaGlobeAsia />, label: "34 Provinsi", value: "170K+" },
  { icon: <FaHospital />, label: "Mitra RS", value: "150+" },
  { icon: <FaBoxOpen />, label: "Donasi/Hari", value: "63.000" },
  { icon: <FaCalendarAlt />, label: "Berdiri", value: "2013" },
]

// ─── Info Row ────────────────────────────────────────────────────────────────
const InfoRow = ({ icon, label, value, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.35, delay }}
    className="flex items-center gap-3.5 py-3 px-4 bg-black text-white"
    style={{
      border: "2px solid #ffffff",
      boxShadow: "3px 3px 0px #ffffff",
    }}
  >
    <span className="w-9 h-9 bg-white text-black flex items-center justify-center text-base flex-shrink-0">
      {icon}
    </span>
    <div className="flex-1 min-w-0">
      <p className="comic-font-mono text-xs uppercase text-gray-300 mb-0.5">
        {label}
      </p>
      <p className="text-sm font-bold text-white truncate">{value}</p>
    </div>
  </motion.div>
)

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function DonatePage() {
  const [showInfo, setShowInfo] = useState(false)
  const [redirectCount, setRedirectCount] = useState(null)
  const [glitchText, setGlitchText] = useState("DONASI")

  // Glitch title effect
  useEffect(() => {
    const chars = "!<>-_\\/[]{}—=+*^?#________"
    const orig = "DONASI"
    const id = setInterval(() => {
      if (Math.random() > 0.95) {
        const g = orig
          .split("")
          .map((c) =>
            Math.random() > 0.8
              ? chars[Math.floor(Math.random() * chars.length)]
              : c
          )
          .join("")
        setGlitchText(g)
        setTimeout(() => setGlitchText(orig), 120)
      }
    }, 120)
    return () => clearInterval(id)
  }, [])

  // ── No Inspect Protection ──
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault()
      alert("inspect this page is not allowed :)\nRyven")
    }
    const handleKeyDown = (e) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key)) ||
        (e.ctrlKey && e.key === "U")
      ) {
        e.preventDefault()
        alert("inspect this page is not allowed :)\nRyven")
      }
    }
    document.addEventListener("contextmenu", handleContextMenu)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const handleRedirect = () => {
    let count = 3
    setRedirectCount(count)
    const t = setInterval(() => {
      count -= 1
      setRedirectCount(count)
      if (count === 0) {
        clearInterval(t)
        window.open("https://kitabisa.com", "_blank")
        setTimeout(() => setRedirectCount(null), 600)
      }
    }, 1000)
  }

  const infoRows = [
    { icon: <FaCalendarAlt />, label: "Berdiri", value: "2013 — Jakarta" },
    { icon: <FaHospital />, label: "Mitra RS", value: "150+ Rumah Sakit" },
    { icon: <FaBoxOpen />, label: "Donasi/Hari", value: "63.000 Disalurkan" },
    {
      icon: <FaUserTie />,
      label: "Founder",
      value: "M. Alfatih Timur & Vikra Ijas",
    },
  ]

  return (
    <>
      <style>{`
        @keyframes pulse-ring-bw {
          0%   { transform: scale(1);   opacity: 0.85; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        .pulse-ring-box {
          position: absolute;
          inset: -4px;
          border: 2px solid #ffffff;
          animation: pulse-ring-bw 1.8s ease-out infinite;
          z-index: 0;
          pointer-events: none;
        }

        .stats-ticker-wrapper {
          overflow: hidden;
          width: 100%;
          position: relative;
          padding: 10px 0;
        }
        .stats-ticker-wrapper::before,
        .stats-ticker-wrapper::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          width: 48px;
          z-index: 2;
          pointer-events: none;
        }
        .stats-ticker-wrapper::before {
          left: 0;
          background: linear-gradient(to right, #000000, transparent);
        }
        .stats-ticker-wrapper::after {
          right: 0;
          background: linear-gradient(to left, #000000, transparent);
        }

        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .stats-ticker-track {
          display: flex;
          width: max-content;
          animation: marquee 22s linear infinite;
        }
        .stats-ticker-track:hover {
          animation-play-state: paused;
        }

        .stat-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          margin: 0 8px;
          background: #000000;
          color: #ffffff;
          border: 2px solid #ffffff;
          box-shadow: 3px 3px 0px #ffffff;
          white-space: nowrap;
          transition: transform 0.14s ease, background-color 0.14s ease, color 0.14s ease;
          cursor: default;
        }
        .stat-pill:hover {
          background: #ffffff;
          color: #000000;
          transform: translate(-1px, -1px);
        }
        .stat-pill:hover .stat-pill-label {
          color: #27272a;
        }
        .stat-pill:hover .stat-pill-divider {
          background: #000000;
        }
        .stat-pill-icon {
          font-size: 13px;
          display: inline-flex;
          align-items: center;
        }
        .stat-pill-value {
          font-weight: 700;
          font-size: 13px;
        }
        .stat-pill-label {
          font-size: 11px;
          color: #d4d4d8;
          transition: color 0.14s ease;
        }
        .stat-pill-divider {
          width: 1.5px;
          height: 14px;
          background: #ffffff;
          margin: 0 2px;
          transition: background 0.14s ease;
        }
      `}</style>

      <div className="min-h-screen comic-page-bg text-white flex flex-col justify-between">
        <Header />

        <div>
          {/* ── Hero Section ── */}
          <section className="relative pt-24 sm:pt-28 pb-6 px-3.5 sm:px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 comic-font-mono text-xs font-bold uppercase mb-5 bg-white text-black"
                style={{
                  border: "2px solid #000000",
                  outline: "2px solid #ffffff",
                  boxShadow: "4px 4px 0px #ffffff",
                }}
              >
                <FaHeart className="text-xs" />
                <span>Berbagi untuk Sesama</span>
                <FaHeart className="text-xs" />
              </motion.div>

              {/* Title */}
              <h1 className="comic-font-display text-5xl sm:text-6xl md:text-7xl text-white mb-3 tracking-wider leading-none">
                {glitchText}
              </h1>

              <div className="comic-speech-bubble inline-block px-5 py-2.5 mt-3 max-w-md">
                <p className="text-sm md:text-base font-bold text-white">
                  Bersama kita bisa berbuat lebih
                </p>
                <p className="text-xs text-gray-300 mt-1">
                  Yuk salurkan donasi ke platform terpercaya yang sudah membantu
                  jutaan orang di seluruh Indonesia.
                </p>
              </div>
            </motion.div>
          </section>

          {/* ── Main Content ── */}
          <section className="px-3.5 sm:px-4 pb-12 max-w-2xl md:max-w-3xl mx-auto">
            {/* Video Player Comic Panel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full mb-5 comic-panel overflow-hidden"
            >
              <div className="bg-white text-black px-4 py-1.5 flex items-center justify-between comic-font-mono text-xs font-bold uppercase">
                <span>PANEL 01 // KITABISA.COM</span>
                <span>▶ VIDEO</span>
              </div>

              {/* 16:9 YouTube embed */}
              <div
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  width: "100%",
                  height: 0,
                  background: "#000000",
                }}
              >
                <iframe
                  src="https://www.youtube.com/embed/UUe7hqH6C0c?autoplay=1&loop=1&playlist=UUe7hqH6C0c&mute=1&rel=0&modestbranding=1"
                  title="Kitabisa – Mari Berdonasi"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                    display: "block",
                  }}
                />
              </div>
            </motion.div>

            {/* ── Running Stats Ticker ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="stats-ticker-wrapper mb-6"
            >
              <div className="stats-ticker-track">
                {[...stats, ...stats].map((s, i) => (
                  <div key={i} className="stat-pill">
                    <span className="stat-pill-icon">{s.icon}</span>
                    <div className="stat-pill-divider" />
                    <span className="stat-pill-value comic-font-mono">
                      {s.value}
                    </span>
                    <span className="stat-pill-label comic-font-mono uppercase">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Teaser / Full Card ── */}
            <AnimatePresence mode="wait">
              {!showInfo ? (
                <motion.div
                  key="teaser"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    type="button"
                    onClick={() => setShowInfo(true)}
                    className="comic-card w-full p-4 sm:p-5 flex items-center gap-4 text-left cursor-pointer"
                  >
                    <div
                      style={{
                        position: "relative",
                        flexShrink: 0,
                        width: "52px",
                        height: "52px",
                      }}
                    >
                      <div className="pulse-ring-box" />
                      <div
                        className="comic-card-icon w-full h-full flex items-center justify-center text-2xl relative z-10"
                      >
                        <FaHandHoldingHeart />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-base uppercase tracking-wide">
                          Donasi via Kitabisa.com
                        </p>
                        <span className="comic-card-badge comic-font-mono text-xs px-1.5 py-0.5 font-bold">
                          OPEN
                        </span>
                      </div>
                      <p className="comic-card-desc text-xs mt-1 font-medium">
                        Tap untuk lihat pesan & info sebelum donasi →
                      </p>
                    </div>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="fullcard"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="w-full comic-panel overflow-hidden"
                >
                  {/* Top Comic Caption Bar */}
                  <div className="bg-white text-black px-4 py-1.5 flex items-center justify-between comic-font-mono text-xs font-bold uppercase">
                    <span>PANEL 02 // PESAN UNTUK KAMU</span>
                    <span>★ RYVEN</span>
                  </div>

                  {/* Card Header */}
                  <div className="p-5 border-b-2 border-white flex items-center gap-3 comic-halftone-panel">
                    <div
                      className="w-11 h-11 bg-white text-black flex items-center justify-center flex-shrink-0"
                      style={{ border: "2px solid #ffffff" }}
                    >
                      <FaHandHoldingHeart className="text-lg" />
                    </div>
                    <div>
                      <p className="font-bold text-base uppercase tracking-wide text-white">
                        Pesan untuk Kamu
                      </p>
                      <p className="comic-font-mono text-xs text-gray-300">
                        Dari Ryven, dengan sepenuh hati
                      </p>
                    </div>
                  </div>

                  {/* Personal Message */}
                  <div className="p-5 border-b-2 border-white">
                    <div
                      className="p-4 bg-black"
                      style={{
                        border: "2px solid #ffffff",
                        boxShadow: "3px 3px 0px #ffffff",
                      }}
                    >
                      <p className="text-sm leading-relaxed text-gray-200 italic">
                        &ldquo;Halo! Jika kamu ingin berdonasi lebih — di luar
                        premium bot atau sewa bot — mending salurkan lewat{" "}
                        <span className="text-white font-bold not-italic underline">
                          Kitabisa.com
                        </span>{" "}
                        aja. Donasimu akan jauh lebih berdampak karena turut
                        membantu saudara-saudara kita yang lebih membutuhkan di
                        seluruh Indonesia. Selain itu, donasi kamu juga membantu
                        keberlangsungan pengembangan{" "}
                        <span className="text-white font-bold not-italic underline">
                          Glyphic Bot
                        </span>{" "}
                        dan web ini. Sekecil apapun, pasti berarti besar bagi
                        mereka. Terima kasih!&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* About Kitabisa */}
                  <div className="p-5 border-b-2 border-white comic-halftone-panel">
                    <div className="flex items-center gap-2 mb-4">
                      <FaShieldAlt className="text-white text-xs" />
                      <p className="comic-font-mono text-xs text-white uppercase font-bold tracking-wider">
                        Tentang Kitabisa.com
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      {infoRows.map((row, i) => (
                        <InfoRow key={i} {...row} delay={0.05 * i} />
                      ))}
                    </div>
                  </div>

                  {/* Founders note */}
                  <div className="px-5 py-4 border-b-2 border-white">
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Dewan pembina termasuk{" "}
                      <span className="text-white font-semibold">
                        Prof. Rhenald Kasali
                      </span>{" "}
                      (Guru Besar FEB-UI) dan{" "}
                      <span className="text-white font-semibold">
                        Aldi Haryopratomo
                      </span>{" "}
                      (founding CEO GoPay). Beroperasi di{" "}
                      <span className="text-white font-bold underline">
                        34 provinsi
                      </span>{" "}
                      Indonesia.
                    </p>
                  </div>

                  {/* CTA Buttons */}
                  <div className="p-5 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={handleRedirect}
                      disabled={redirectCount !== null}
                      className="comic-btn-white w-full py-3.5 px-4 font-bold text-sm uppercase tracking-wider cursor-pointer"
                    >
                      {redirectCount !== null
                        ? `Menuju Kitabisa dalam ${redirectCount} detik...`
                        : "Donasi ke Kitabisa.com →"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowInfo(false)}
                      className="w-full py-2.5 px-4 bg-black text-white hover:bg-white hover:text-black comic-font-mono text-xs font-bold uppercase transition-colors cursor-pointer"
                      style={{ border: "2px solid #ffffff" }}
                    >
                      ← Tutup
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        <Footer />
      </div>
    </>
  )
}
