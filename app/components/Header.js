"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Typing from "./Typing"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/", code: "01", label: "Home", mobileLabel: "Home" },
    {
      href: "/testimonial",
      code: "02",
      label: "Testimoni",
      mobileLabel: "Testimoni & Reputasi",
    },
    { href: "/donate", code: "03", label: "Donasi", mobileLabel: "Donasi" },
    { href: "/topup", code: "04", label: "Store", mobileLabel: "Ryven Store" },
  ]

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const menuVariants = {
    initial: { opacity: 0, y: -12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
  }

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <nav
        className="px-3.5 sm:px-6 py-3 bg-black text-white"
        style={{
          borderBottom: "3px solid #ffffff",
          boxShadow: "0 4px 0 #ffffff",
        }}
      >
        <div className="max-w-5xl mx-auto flex justify-between items-center gap-4">
          {/* Brand Title */}
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link href="/" className="inline-flex items-center">
              <span
                className="bg-white text-black px-2.5 sm:px-3 py-1 text-lg sm:text-xl leading-none inline-flex items-center"
                style={{
                  border: "2px solid #000000",
                  outline: "2px solid #ffffff",
                  boxShadow: "3px 3px 0px #ffffff",
                }}
              >
                <Typing />
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`comic-font-mono text-xs font-bold uppercase px-3 py-1.5 transition-all ${
                    isActive
                      ? "bg-white text-black"
                      : "bg-black text-white hover:bg-white hover:text-black"
                  }`}
                  style={
                    isActive
                      ? {
                          border: "2px solid #000000",
                          outline: "2px solid #ffffff",
                          boxShadow: "3px 3px 0px #ffffff",
                        }
                      : {
                          border: "2px solid #ffffff",
                        }
                  }
                >
                  <span className="opacity-70 mr-1.5">[{link.code}]</span>
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              className="comic-btn-icon p-2"
            >
              <div className="flex flex-col gap-1.5 w-5">
                <motion.span
                  animate={{
                    rotate: isOpen ? 45 : 0,
                    y: isOpen ? 8 : 0,
                  }}
                  className="block h-0.5 origin-center"
                  style={{ backgroundColor: "currentColor" }}
                />
                <motion.span
                  animate={{
                    opacity: isOpen ? 0 : 1,
                  }}
                  className="block h-0.5"
                  style={{ backgroundColor: "currentColor" }}
                />
                <motion.span
                  animate={{
                    rotate: isOpen ? -45 : 0,
                    y: isOpen ? -8 : 0,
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
          {isOpen && (
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={menuVariants}
              className="md:hidden max-w-5xl mx-auto mt-3"
            >
              <div className="comic-panel p-3">
                <div className="comic-font-mono text-xs font-bold uppercase px-2 pb-2 mb-2 border-b-2 border-white flex items-center justify-between text-white">
                  <span>CHAPTERS // MENU</span>
                  <span>★</span>
                </div>
                <div className="space-y-2">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 font-bold text-sm transition-colors ${
                          isActive
                            ? "bg-white text-black"
                            : "text-white bg-black hover:bg-white hover:text-black"
                        }`}
                        style={{ border: "2px solid #ffffff" }}
                      >
                        <span className="flex items-center gap-2">
                          <span className="comic-font-mono text-xs">
                            [{link.code}]
                          </span>
                          <span>{link.mobileLabel}</span>
                        </span>
                        <span className="comic-font-mono text-xs">
                          {isActive ? "★" : "▶"}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

export default Header
