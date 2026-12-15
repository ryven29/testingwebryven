"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { FaInstagram, FaTiktok, FaGithub, FaWhatsapp, FaDiscord } from "react-icons/fa"
import { RiVerifiedBadgeFill } from "react-icons/ri"

const tags = ["#Coding", "#Gaming", "#Alone", "#Music"]

const socials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/6285166621749",
    icon: <FaWhatsapp className="h-5 w-5" />,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/fikrinrirham_",
    icon: <FaInstagram className="h-5 w-5" />,
  },
  {
    name: "Discord",
    href: "https://discord.com/users/755606790166675518",
    icon: <FaDiscord className="h-5 w-5" />,
  },
  {
    name: "GitHub",
    href: "https://github.com/",
    icon: <FaGithub className="h-5 w-5" />,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@ry_venz",
    icon: <FaTiktok className="h-5 w-5" />,
  },
]

const Profile = () => {
  const [imgSrc, setImgSrc] = useState("https://files.catbox.moe/tmobkc.png")

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full comic-panel overflow-hidden"
    >
      {/* Top Comic Caption Bar */}
      <div className="bg-white text-black px-3 sm:px-4 py-1.5 flex items-center justify-between comic-font-mono text-xs font-bold uppercase tracking-wider">
        <span>PANEL 01 // PROFILE</span>
        <span>★ ISSUE #01</span>
      </div>

      {/* Main Profile Panel */}
      <div className="p-4 sm:p-6 comic-halftone-panel bg-black text-white text-center">
        {/* Comic Portrait */}
        <div className="relative inline-block">
          <div className="comic-avatar-frame w-20 h-20 sm:w-24 sm:h-24 overflow-hidden mx-auto">
            <img
              src={imgSrc}
              alt="Fikri Profile"
              className="w-full h-full object-cover comic-avatar-img"
              onError={() => setImgSrc("https://files.catbox.moe/tmobkc.png")}
            />
          </div>
          <span
            className="absolute -bottom-2 -right-3 bg-white text-black comic-font-display text-xs px-2 py-0.5 tracking-wider"
            style={{
              border: "2px solid #000000",
              outline: "1.5px solid #ffffff",
              transform: "rotate(-6deg)",
            }}
          >
            INK!
          </span>
        </div>

        {/* Name + Monochrome Verified */}
        <h1 className="comic-font-display text-2xl sm:text-3xl text-white mt-4 flex items-center justify-center tracking-wider">
          <span>Fikri</span>
          <RiVerifiedBadgeFill
            className="inline text-white ml-1.5 text-lg"
            aria-label="Verified"
          />
        </h1>

        {/* Comic Speech Bubble Bio */}
        <div className="comic-speech-bubble mt-4 px-3.5 sm:px-4 py-2.5 mx-auto max-w-xs">
          <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
            Hi! Thanks for visiting my personal website.
          </p>
        </div>

        {/* Comic Tag Stickers */}
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="comic-tag comic-font-mono px-2.5 py-1 text-xs font-bold cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Social Icon Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mt-5">
          {socials.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              title={item.name}
              className="comic-btn-icon w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Profile
