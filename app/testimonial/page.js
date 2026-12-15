"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaStar,
  FaStarHalfAlt,
  FaShieldAlt,
  FaBolt,
  FaHeart,
  FaGamepad,
  FaSearch,
  FaClock,
} from "react-icons/fa"
import Header from "../components/Header"
import Footer from "../components/Footer"

// ─── Image Preview Modal ────────────────────────────────────────────────────
const ImagePreviewModal = ({ isOpen, src, alt, onClose }) => {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen || !src) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 flex items-center justify-center p-4 pt-24"
        style={{
          zIndex: 9999,
          background: "rgba(0,0,0,0.92)",
          backdropFilter: "blur(8px)",
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            className="comic-btn-white absolute -top-3 -right-2 sm:-top-4 sm:-right-4 z-10 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-xl cursor-pointer"
            aria-label="Close"
          >
            ×
          </button>

          {/* Image */}
          <div className="comic-panel overflow-hidden">
            <div className="bg-white text-black px-4 py-1.5 flex items-center justify-between comic-font-mono text-xs font-bold uppercase">
              <span>PREVIEW // BUKTI TRANSAKSI</span>
              <span>★ VERIFIED</span>
            </div>
            <img
              src={src}
              alt={alt || "Preview"}
              className="w-full object-contain bg-black"
              style={{ maxHeight: "70vh" }}
              draggable="false"
            />
            <div className="px-4 py-3 text-center bg-black border-t-2 border-white">
              <p className="font-bold text-sm text-white uppercase tracking-wide">
                {alt}
              </p>
              <p className="comic-font-mono text-xs mt-1 text-gray-300">
                Tekan ESC atau klik luar untuk menutup
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Star Renderer ──────────────────────────────────────────────────────────
const StarRating = ({ rating }) => {
  const full = Math.floor(rating)
  const half = rating % 1 !== 0
  const empty = 5 - Math.ceil(rating)
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={i} className="text-white" style={{ fontSize: "13px" }} />
      ))}
      {half && (
        <FaStarHalfAlt className="text-white" style={{ fontSize: "13px" }} />
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <FaStar
          key={`e${i}`}
          className="text-gray-600"
          style={{ fontSize: "13px" }}
        />
      ))}
    </span>
  )
}

// ─── Stat Card ──────────────────────────────────────────────────────────────
const StatCard = ({ value, label, sub, icon: Icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    whileHover={{ y: -3 }}
    className="comic-panel comic-halftone-panel text-center p-6"
  >
    <div
      className="w-12 h-12 bg-white text-black flex items-center justify-center mx-auto mb-3"
      style={{
        border: "2px solid #000000",
        outline: "2px solid #ffffff",
        boxShadow: "3px 3px 0px #ffffff",
      }}
    >
      <Icon className="text-lg" />
    </div>
    <div className="comic-font-display text-4xl text-white tracking-wider mb-1">
      {value}
    </div>
    <div className="comic-font-mono text-xs font-bold uppercase text-gray-200">
      {label}
    </div>
    {sub && <div className="text-xs mt-1 text-gray-400">{sub}</div>}
  </motion.div>
)

// ─── Testimonial Card ───────────────────────────────────────────────────────
const TestimonialCard = ({ testimonial, index, onImageClick }) => {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="comic-panel flex flex-col overflow-hidden group"
    >
      {/* Top Comic Card Header */}
      <div className="bg-white text-black px-3 py-1 flex items-center justify-between comic-font-mono text-xs font-bold uppercase">
        <span>#{String(testimonial.id).padStart(2, "0")} // PROOF</span>
        <span>{testimonial.price}</span>
      </div>

      {/* Image */}
      <div
        className="relative overflow-hidden border-b-2 border-white bg-black"
        style={{ aspectRatio: "16/10" }}
      >
        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 comic-halftone-panel p-4 text-center">
            <FaGamepad className="text-3xl text-white" />
            <span className="comic-font-mono text-xs font-bold text-gray-200">
              {testimonial.productName}
            </span>
          </div>
        ) : (
          <div
            className="w-full h-full cursor-pointer"
            onClick={() =>
              onImageClick(testimonial.image, testimonial.productName)
            }
          >
            <img
              src={testimonial.image}
              alt={testimonial.productName}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ background: "rgba(0,0,0,0.6)" }}
            >
              <div
                className="flex items-center gap-2 px-4 py-2 bg-white text-black comic-font-mono text-xs font-bold uppercase"
                style={{
                  border: "2px solid #000000",
                  boxShadow: "3px 3px 0px #ffffff",
                }}
              >
                <FaSearch className="text-xs" />
                <span>Klik untuk Preview</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 comic-halftone-panel bg-black text-white">
        <h3 className="font-bold mb-2 text-base uppercase tracking-wide text-white leading-snug">
          {testimonial.productName}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={testimonial.rating} />
          <span className="comic-font-mono text-xs text-gray-300">
            ({testimonial.rating}.0)
          </span>
        </div>

        <p className="text-xs leading-relaxed flex-1 italic mb-4 text-gray-300">
          &ldquo;{testimonial.description}&rdquo;
        </p>

        <div className="flex items-center justify-between pt-3 border-t-2 border-white">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 bg-white text-black flex items-center justify-center text-xs font-bold"
              style={{ border: "1.5px solid #ffffff" }}
            >
              {testimonial.customerName.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs font-bold text-white">
              {testimonial.customerName}
            </span>
          </div>
          <span
            className="bg-white text-black comic-font-mono text-xs font-bold px-2 py-0.5 uppercase"
            style={{ border: "1.5px solid #ffffff" }}
          >
            ✓ Verified
          </span>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────
const TestimonialPage = () => {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)
  const [currentImageSrc, setCurrentImageSrc] = useState("")
  const [currentImageAlt, setCurrentImageAlt] = useState("")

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

  const handleImageClick = (src, alt) => {
    setCurrentImageSrc(src)
    setCurrentImageAlt(alt)
    setIsImageModalOpen(true)
  }
  const handleCloseModal = () => {
    setIsImageModalOpen(false)
    setCurrentImageSrc("")
    setCurrentImageAlt("")
  }

  const testimonials = [
    {
      id: 1,
      image: "https://j.top4top.io/p_388199a4k1.jpg",
      productName: "Jasa Claim Nitro Trial",
      price: "Rp 5.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Daztan",
    },
    {
      id: 2,
      image: "https://k.top4top.io/p_3881jipfn2.jpg",
      productName: "Jasa Claim Nitro Trial",
      price: "Rp 5.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Senna",
    },
    {
      id: 3,
      image: "https://e.top4top.io/p_3506l56gw3.jpg",
      productName: "Joki Quest Discord",
      price: "Rp 5.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Galih",
    },
    {
      id: 4,
      image: "https://f.top4top.io/p_3506vcfop4.jpg",
      productName: "Akun Telegram Old",
      price: "Rp 100.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Fawaz",
    },
    {
      id: 5,
      image: "https://g.top4top.io/p_35067ihh65.jpg",
      productName: "Joki Quest Discord",
      price: "Rp 5.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Vinzz",
    },
    {
      id: 6,
      image: "https://l.top4top.io/p_3881iqbj83.jpg",
      productName: "Xbox Gamepass 1 Month",
      price: "Rp 10.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Gamero",
    },
    {
      id: 7,
      image: "https://i.top4top.io/p_350631men7.jpg",
      productName: "YT Premium 1 Month Invite",
      price: "Rp 2.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Fawaz",
    },
    {
      id: 8,
      image: "https://c.top4top.io/p_3526prweb1.png",
      productName: "2x Akun Discord Old",
      price: "Rp 8.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Marcel",
    },
    {
      id: 9,
      image: "https://g.top4top.io/p_3526w28if1.png",
      productName: "1x Akun Discord Old",
      price: "Rp 3.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Furukawa Yudi",
    },
    {
      id: 10,
      image: "https://e.top4top.io/p_3526x1cl31.png",
      productName: "8x Akun Discord Old",
      price: "Rp 28.000",
      rating: 5,
      description: "No Caption.",
      customerName: "Furukawa Yudi",
    },
  ]

  const avgRating =
    Math.round(
      (testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length) *
        10
    ) / 10
  const satisfaction = Math.round(
    (testimonials.filter((t) => t.rating >= 4).length / testimonials.length) *
      100
  )

  return (
    <div className="min-h-screen comic-page-bg text-white flex flex-col justify-between">
      <Header />

      <div>
        {/* Hero Section */}
        <section className="relative pt-24 sm:pt-28 pb-8 sm:pb-10 px-3.5 sm:px-4">
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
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
              <FaStar className="text-xs" />
              <span>Testimoni &amp; Reputasi</span>
              <FaStar className="text-xs" />
            </motion.div>

            <h1 className="comic-font-display text-4xl sm:text-5xl md:text-7xl text-white mb-2 tracking-wider leading-none">
              RYVEN STORE
            </h1>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="px-4 pb-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <StatCard
              value={`${testimonials.length}+`}
              label="Testimoni Positif"
              icon={FaHeart}
              delay={0.1}
            />
            <StatCard
              value={avgRating}
              label="Rating Rata-rata"
              icon={FaStar}
              delay={0.18}
            />
            <StatCard
              value={`${satisfaction}%`}
              label="Kepuasan Pelanggan"
              icon={FaShieldAlt}
              delay={0.26}
            />
          </div>

          {/* Speech bubble tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="comic-speech-bubble mt-6 px-5 py-3 text-center text-xs sm:text-sm font-medium text-gray-200 max-w-2xl mx-auto"
          >
            Kami tidak pernah meragukan pelanggan meskipun permintaan aneh-aneh
          </motion.div>
        </section>

        {/* Grid */}
        <section className="px-3.5 sm:px-4 pb-16 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 max-w-7xl mx-auto">
            <span className="bg-white text-black comic-font-mono text-xs font-bold uppercase px-3 py-1">
              PANEL 01 // TESTIMONIALS
            </span>
            <span className="comic-font-display text-base sm:text-lg text-white tracking-wider">
              TAP IMAGE TO ZOOM!
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {testimonials.map((t, i) => (
              <TestimonialCard
                key={t.id}
                testimonial={t}
                index={i}
                onImageClick={handleImageClick}
              />
            ))}
          </motion.div>
        </section>

        {/* Contact Section */}
        <section className="px-4 pb-16 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="comic-panel overflow-hidden text-center"
          >
            <div className="bg-white text-black px-4 py-1.5 flex items-center justify-between comic-font-mono text-xs font-bold uppercase">
              <span>PANEL 02 // CONTACT US</span>
              <span>★ 24/7 SUPPORT</span>
            </div>

            <div className="p-6 sm:p-8 comic-halftone-panel bg-black text-white">
              <div
                className="w-14 h-14 bg-white text-black flex items-center justify-center mx-auto mb-4"
                style={{
                  border: "2px solid #000000",
                  outline: "2px solid #ffffff",
                  boxShadow: "4px 4px 0px #ffffff",
                }}
              >
                <FaBolt className="text-xl" />
              </div>

              <h3 className="comic-font-display text-3xl text-white tracking-wider mb-2">
                CONTACT US
              </h3>
              <p className="text-sm mb-6 text-gray-300">
                Produk lainnya silahkan hubungi kontak dibawah ini
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href="https://wa.me/628991103457"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card flex items-center justify-center gap-2.5 px-4 py-3 font-bold text-sm uppercase"
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <a
                  href="https://discord.com/users/755606790166675518"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card flex items-center justify-center gap-2.5 px-4 py-3 font-bold text-sm uppercase"
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z" />
                  </svg>
                  <span>Discord</span>
                </a>

                <a
                  href="mailto:ryven2929@gmail.com"
                  className="comic-card flex items-center justify-center gap-2.5 px-4 py-3 font-bold text-sm uppercase"
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.819L12 10.183l9.545-6.362h.819c.904 0 1.636.732 1.636 1.636z" />
                  </svg>
                  <span>Email</span>
                </a>
              </div>

              <div
                className="mt-6 px-4 py-3 bg-black text-xs text-gray-300 space-y-1.5"
                style={{
                  border: "2px solid #ffffff",
                  boxShadow: "3px 3px 0px #ffffff",
                }}
              >
                <p className="flex items-center justify-center gap-1.5 flex-wrap">
                  <FaClock className="text-white" />
                  <span className="text-white font-bold">Jam Operasional:</span>
                  <span>Setiap hari, Menyesuaikan Ketersediaan Waktu</span>
                </p>
                <p className="flex items-center justify-center gap-1.5 flex-wrap">
                  <FaBolt className="text-white" />
                  <span className="text-white font-bold">Respon Cepat:</span>
                  <span>Saat Waktu Luang</span>
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <Footer />

      <ImagePreviewModal
        isOpen={isImageModalOpen}
        src={currentImageSrc}
        alt={currentImageAlt}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default TestimonialPage
