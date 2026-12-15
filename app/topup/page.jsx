"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Gamepad2,
  Shield,
  Clock,
  Users,
  Star,
  MessageCircle,
  Instagram,
  Send,
  Coins,
} from "lucide-react"

const RyvenStore = () => {
  const [selectedGame, setSelectedGame] = useState("mobile-legends")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const storeNavLinks = [
    { href: "#games", code: "01", label: "Games" },
    { href: "#why-us", code: "02", label: "Mengapa Kami" },
    { href: "#testimonials", code: "03", label: "Testimoni" },
    { href: "#contact", code: "04", label: "Kontak" },
  ]

  const games = {
    "mobile-legends": {
      name: "Mobile Legends",
      packages: [
        { diamonds: 86, price: "Rp 20.000", bonus: "+8 Bonus" },
        { diamonds: 172, price: "Rp 40.000", bonus: "+16 Bonus" },
        { diamonds: 257, price: "Rp 60.000", bonus: "+25 Bonus" },
        { diamonds: 344, price: "Rp 80.000", bonus: "+34 Bonus" },
        { diamonds: 429, price: "Rp 100.000", bonus: "+43 Bonus" },
        { diamonds: 514, price: "Rp 120.000", bonus: "+51 Bonus" },
        { diamonds: 706, price: "Rp 160.000", bonus: "+71 Bonus" },
        { diamonds: 1412, price: "Rp 320.000", bonus: "+141 Bonus" },
      ],
      currency: "Diamonds",
    },
    "free-fire": {
      name: "Free Fire",
      packages: [
        { diamonds: 70, price: "Rp 10.000", bonus: "+7 Bonus" },
        { diamonds: 140, price: "Rp 20.000", bonus: "+14 Bonus" },
        { diamonds: 355, price: "Rp 50.000", bonus: "+35 Bonus" },
        { diamonds: 720, price: "Rp 100.000", bonus: "+72 Bonus" },
        { diamonds: 1450, price: "Rp 200.000", bonus: "+145 Bonus" },
        { diamonds: 2180, price: "Rp 300.000", bonus: "+218 Bonus" },
        { diamonds: 3640, price: "Rp 500.000", bonus: "+364 Bonus" },
        { diamonds: 7290, price: "Rp 1.000.000", bonus: "+729 Bonus" },
      ],
      currency: "Diamonds",
    },
    pubg: {
      name: "PUBG Mobile",
      packages: [
        { diamonds: 60, price: "Rp 15.000", bonus: "+6 Bonus" },
        { diamonds: 325, price: "Rp 75.000", bonus: "+32 Bonus" },
        { diamonds: 660, price: "Rp 150.000", bonus: "+66 Bonus" },
        { diamonds: 1800, price: "Rp 400.000", bonus: "+180 Bonus" },
        { diamonds: 3850, price: "Rp 800.000", bonus: "+385 Bonus" },
        { diamonds: 8100, price: "Rp 1.600.000", bonus: "+810 Bonus" },
      ],
      currency: "UC",
    },
    "wuthering-waves": {
      name: "Wuthering Waves",
      packages: [
        { diamonds: 60, price: "Rp 15.000", bonus: "+6 Bonus" },
        { diamonds: 300, price: "Rp 75.000", bonus: "+30 Bonus" },
        { diamonds: 980, price: "Rp 250.000", bonus: "+98 Bonus" },
        { diamonds: 1980, price: "Rp 500.000", bonus: "+198 Bonus" },
        { diamonds: 3280, price: "Rp 800.000", bonus: "+328 Bonus" },
        { diamonds: 6480, price: "Rp 1.600.000", bonus: "+648 Bonus" },
      ],
      currency: "Lunite",
    },
  }

  const testimonials = [
    {
      name: "Ahmad R.",
      rating: 5,
      comment:
        "Proses cepat banget! Kurang dari 5 menit diamonds udah masuk. Recommended!",
      game: "Mobile Legends",
    },
    {
      name: "Sari W.",
      rating: 5,
      comment:
        "Harga murah, pelayanan ramah, dan terpercaya. Udah langganan di sini.",
      game: "Free Fire",
    },
    {
      name: "Doni P.",
      rating: 5,
      comment:
        "CS nya responsif banget, langsung diproses setelah pembayaran. Mantap!",
      game: "PUBG Mobile",
    },
    {
      name: "Lisa M.",
      rating: 5,
      comment:
        "Top up Wuthering Waves disini selalu aman dan cepat. Terima kasih Ryven Store!",
      game: "Wuthering Waves",
    },
  ]

  const whyChooseUs = [
    {
      icon: <Clock className="w-7 h-7" />,
      title: "Proses Cepat",
      description:
        "Top up diproses dalam waktu 1-5 menit setelah pembayaran berhasil",
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: "100% Aman",
      description:
        "Transaksi aman dengan sistem keamanan terpercaya dan terjamin",
    },
    {
      icon: <Coins className="w-7 h-7" />,
      title: "Harga Terbaik",
      description:
        "Harga kompetitif dengan bonus menarik untuk setiap pembelian",
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: "CS 24/7",
      description:
        "Customer service siap membantu Anda kapan saja selama 24 jam",
    },
  ]

  return (
    <div className="min-h-screen comic-page-bg text-white">
      {/* Header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 bg-black text-white"
        style={{
          borderBottom: "3px solid #ffffff",
          boxShadow: "0 4px 0 #ffffff",
        }}
      >
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-3">
            <motion.div
              className="flex items-center space-x-2.5 sm:space-x-3"
              whileHover={{ scale: 1.03 }}
            >
              <span
                className="bg-white text-black p-1 sm:p-1.5 inline-flex items-center justify-center"
                style={{
                  border: "2px solid #000000",
                  outline: "2px solid #ffffff",
                  boxShadow: "3px 3px 0px #ffffff",
                }}
              >
                <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
              <h1 className="comic-font-display text-xl sm:text-3xl text-white tracking-wider leading-none">
                RYVEN STORE
              </h1>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-2">
              {storeNavLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="comic-font-mono text-xs font-bold uppercase px-3 py-1.5 text-white hover:bg-white hover:text-black transition-colors"
                  style={{ border: "2px solid transparent" }}
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/"
                className="comic-font-mono text-xs font-bold uppercase px-3 py-1.5 bg-white text-black hover:bg-black hover:text-white transition-colors"
                style={{ border: "2px solid #ffffff" }}
              >
                ← Bio Link
              </Link>
            </nav>

            {/* Mobile Nav Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="/"
                className="comic-font-mono text-xs font-bold uppercase px-2.5 py-1.5 bg-white text-black"
                style={{ border: "2px solid #ffffff" }}
              >
                ← Bio
              </Link>
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Store Menu"
                aria-expanded={isMenuOpen}
                className="comic-btn-icon p-2"
              >
                <div className="flex flex-col gap-1.5 w-5">
                  <motion.span
                    animate={{
                      rotate: isMenuOpen ? 45 : 0,
                      y: isMenuOpen ? 8 : 0,
                    }}
                    className="block h-0.5 origin-center"
                    style={{ backgroundColor: "currentColor" }}
                  />
                  <motion.span
                    animate={{
                      opacity: isMenuOpen ? 0 : 1,
                    }}
                    className="block h-0.5"
                    style={{ backgroundColor: "currentColor" }}
                  />
                  <motion.span
                    animate={{
                      rotate: isMenuOpen ? -45 : 0,
                      y: isMenuOpen ? -8 : 0,
                    }}
                    className="block h-0.5 origin-center"
                    style={{ backgroundColor: "currentColor" }}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="md:hidden mt-3"
              >
                <div className="comic-panel p-3">
                  <div className="comic-font-mono text-xs font-bold uppercase px-2 pb-2 mb-2 border-b-2 border-white flex items-center justify-between text-white">
                    <span>STORE // MENU</span>
                    <span>★</span>
                  </div>
                  <div className="space-y-2">
                    {storeNavLinks.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center justify-between px-3 py-2 font-bold text-sm text-white bg-black hover:bg-white hover:text-black transition-colors"
                        style={{ border: "2px solid #ffffff" }}
                      >
                        <span className="flex items-center gap-2">
                          <span className="comic-font-mono text-xs">
                            [{item.code}]
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span className="comic-font-mono text-xs">▶</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-20 text-center px-4"
      >
        <div className="container mx-auto max-w-3xl">
          <span
            className="inline-block bg-white text-black comic-font-mono text-xs font-bold uppercase px-3 py-1 mb-5"
            style={{
              border: "2px solid #000000",
              outline: "2px solid #ffffff",
              boxShadow: "4px 4px 0px #ffffff",
            }}
          >
            ISSUE #STORE // TOP UP CENTER
          </span>

          <motion.h2
            className="comic-font-display text-4xl sm:text-5xl md:text-7xl text-white mb-5 tracking-wider leading-tight"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            TOP UP GAME
            <span className="block mt-1">TERCEPAT &amp; TERMURAH</span>
          </motion.h2>

          <div className="comic-speech-bubble inline-block px-4 sm:px-5 py-3 mb-8 max-w-xl">
            <p className="text-xs sm:text-base text-gray-200 font-medium">
              Dapatkan diamonds, UC, dan currency game favorit Anda dengan harga
              terbaik dan proses yang super cepat!
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <a
              href="#games"
              className="comic-btn-white inline-block px-6 sm:px-8 py-3 sm:py-3.5 comic-font-display text-lg sm:text-xl tracking-wider uppercase cursor-pointer"
            >
              Top Up Sekarang →
            </a>
          </motion.div>
        </div>
      </motion.section>

      {/* Games Section */}
      <section id="games" className="py-12 sm:py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-10">
            <span className="bg-white text-black comic-font-mono text-xs font-bold uppercase px-3 py-1 inline-block mb-3">
              PANEL 01 // CATALOG
            </span>
            <motion.h3
              className="comic-font-display text-3xl sm:text-4xl md:text-5xl text-white tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              PILIH GAME FAVORIT ANDA
            </motion.h3>
          </div>

          {/* Game Selector */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
            {Object.entries(games).map(([key, game]) => {
              const active = selectedGame === key
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => setSelectedGame(key)}
                  className={`px-3.5 sm:px-5 py-2 sm:py-2.5 comic-font-mono text-xs sm:text-sm font-bold uppercase transition-all cursor-pointer ${
                    active ? "comic-btn-white" : "comic-btn-icon"
                  }`}
                >
                  {game.name}
                </button>
              )
            })}
          </div>

          {/* Game Packages */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            key={selectedGame}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {games[selectedGame].packages.map((pkg, index) => (
              <div
                key={index}
                className="comic-card p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b-2 border-current">
                    <span className="comic-font-mono text-xs font-bold">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="comic-card-badge comic-font-mono text-xs px-2 py-0.5 font-bold uppercase">
                      {games[selectedGame].currency}
                    </span>
                  </div>

                  <div className="text-center py-2">
                    <div className="comic-font-display text-4xl tracking-wider mb-1">
                      {pkg.diamonds}
                    </div>
                    <div className="comic-card-desc text-xs font-bold uppercase tracking-wider mb-3">
                      {games[selectedGame].currency}
                    </div>
                    <span
                      className="inline-block comic-font-mono text-xs font-bold px-2.5 py-0.5 mb-4"
                      style={{ border: "1.5px solid currentColor" }}
                    >
                      {pkg.bonus}
                    </span>
                    <div className="text-2xl font-bold mb-5">{pkg.price}</div>
                  </div>
                </div>

                <button
                  type="button"
                  className="comic-card-icon w-full py-2.5 comic-font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Beli Sekarang →
                </button>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section
        id="why-us"
        className="py-16 px-4 bg-black"
        style={{
          borderTop: "3px solid #ffffff",
          borderBottom: "3px solid #ffffff",
        }}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <span className="bg-white text-black comic-font-mono text-xs font-bold uppercase px-3 py-1 inline-block mb-3">
              PANEL 02 // KEUNGGULAN
            </span>
            <motion.h3
              className="comic-font-display text-3xl sm:text-4xl md:text-5xl text-white tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              MENGAPA HARUS PILIH RYVEN STORE?
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="comic-panel p-6 text-center comic-halftone-panel"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div
                  className="w-14 h-14 bg-white text-black mx-auto mb-4 flex items-center justify-center"
                  style={{
                    border: "2px solid #000000",
                    outline: "2px solid #ffffff",
                    boxShadow: "4px 4px 0px #ffffff",
                  }}
                >
                  {item.icon}
                </div>
                <h4 className="comic-font-display text-2xl text-white tracking-wider mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "50,000+", label: "Top Up Mobile Legends" },
              { value: "30,000+", label: "Top Up Free Fire" },
              { value: "25,000+", label: "Top Up PUBG Mobile" },
              { value: "15,000+", label: "Top Up Wuthering Waves" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="comic-panel-sm p-5"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="comic-font-display text-4xl text-white tracking-wider mb-1">
                  {stat.value}
                </div>
                <div className="comic-font-mono text-xs uppercase font-bold text-gray-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-16 px-4 bg-black"
        style={{
          borderTop: "3px solid #ffffff",
          borderBottom: "3px solid #ffffff",
        }}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <span className="bg-white text-black comic-font-mono text-xs font-bold uppercase px-3 py-1 inline-block mb-3">
              PANEL 03 // REVIEWS
            </span>
            <motion.h3
              className="comic-font-display text-3xl sm:text-4xl md:text-5xl text-white tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              TESTIMONI PELANGGAN
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="comic-panel p-5 flex flex-col justify-between comic-halftone-panel"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-white fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-200 mb-4 text-sm leading-relaxed">
                    &ldquo;{testimonial.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-white flex items-center justify-between gap-2">
                  <span className="text-white font-bold text-sm">
                    {testimonial.name}
                  </span>
                  <span className="bg-white text-black comic-font-mono text-xs font-bold px-2 py-0.5">
                    {testimonial.game}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="bg-white text-black comic-font-mono text-xs font-bold uppercase px-3 py-1 inline-block mb-3">
            PANEL 04 // SUPPORT
          </span>
          <motion.h3
            className="comic-font-display text-3xl sm:text-4xl md:text-5xl text-white mb-8 sm:mb-10 tracking-wider"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            HUBUNGI KAMI
          </motion.h3>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <a
              href="https://wa.me/628991103457"
              target="_blank"
              rel="noopener noreferrer"
              className="comic-card flex items-center justify-center space-x-3 px-6 py-3 font-bold uppercase text-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://instagram.com/fikrinrirham"
              target="_blank"
              rel="noopener noreferrer"
              className="comic-card flex items-center justify-center space-x-3 px-6 py-3 font-bold uppercase text-sm"
            >
              <Instagram className="w-5 h-5" />
              <span>Instagram</span>
            </a>
            <a
              href="https://t.me/Ry_ven"
              target="_blank"
              rel="noopener noreferrer"
              className="comic-card flex items-center justify-center space-x-3 px-6 py-3 font-bold uppercase text-sm"
            >
              <Send className="w-5 h-5" />
              <span>Telegram</span>
            </a>
          </div>

          <div className="comic-speech-bubble inline-block px-6 py-3 mt-8">
            <p className="text-sm text-gray-200">
              Customer Service tersedia 24/7 untuk membantu Anda
            </p>
            <p className="comic-font-mono text-xs text-white font-bold uppercase mt-1">
              ★ Respon cepat dalam 1-2 menit!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="bg-black py-8 px-4 text-white"
        style={{ borderTop: "3px solid #ffffff" }}
      >
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="bg-white text-black p-1 inline-flex">
              <Gamepad2 className="w-5 h-5" />
            </span>
            <h4 className="comic-font-display text-2xl text-white tracking-wider">
              RYVEN STORE
            </h4>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Platform top up game terpercaya dengan harga terbaik dan layanan
            24/7
          </p>
          <p className="comic-font-mono text-xs text-gray-400 uppercase">
            © 2024 Ryven Store. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default RyvenStore
