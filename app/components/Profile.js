"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  FaInstagram,
  FaTiktok,
  FaGithub,
  FaWhatsapp,
  FaDiscord,
  FaMusic,
} from "react-icons/fa"
import { RiVerifiedBadgeFill } from "react-icons/ri"
import { getActiveLyricLine } from "../data/unethicalLyrics"

const tags = ["#Coding", "#Gaming", "#Story", "#Music"]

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

const Profile = ({
  musicState = { isLoaded: false, isPlaying: false, currentTime: 0 },
}) => {
  const [imgSrc, setImgSrc] = useState("https://files.catbox.moe/tmobkc.png")
  const [hasShownLyrics, setHasShownLyrics] = useState(false)

  const isMusicActive = Boolean(musicState?.isLoaded && musicState?.isPlaying)
  const currentTime = musicState?.currentTime || 0
  const activeLine = isMusicActive ? getActiveLyricLine(currentTime) : null

  useEffect(() => {
    if (isMusicActive && activeLine && !hasShownLyrics) {
      setHasShownLyrics(true)
    }
  }, [isMusicActive, activeLine, hasShownLyrics])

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
              alt="Ryven"
              className="w-full h-full object-cover comic-avatar-img"
              onError={() => setImgSrc("https://files.catbox.moe/zkhaik.jpg")}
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
            INFJ
          </span>
        </div>

        {/* Name + Monochrome Verified */}
        <h1 className="comic-font-display text-2xl sm:text-3xl text-white mt-4 flex items-center justify-center tracking-wider">
          <span>Ryven</span>
          <RiVerifiedBadgeFill
            className="inline text-white ml-1.5 text-lg"
            aria-label="Verified"
          />
        </h1>

        {/* Comic Speech Bubble Bio / Synced Music Lyrics */}
        <div className="comic-speech-bubble mt-4 px-3.5 sm:px-4 py-2.5 mx-auto max-w-sm">
          {!isMusicActive ? (
            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
              Life as Kadang kiding
            </p>
          ) : activeLine ? (
            <div>
              <p className="text-xs sm:text-sm leading-relaxed">
                {activeLine.words.map((word, idx) => {
                  const isReached = currentTime >= word.time
                  const nextWord = activeLine.words[idx + 1]
                  const isCurrent =
                    isReached && (!nextWord || currentTime < nextWord.time)

                  return (
                    <React.Fragment key={`${activeLine.start}-${idx}`}>
                      <span
                        className={
                          isCurrent
                            ? "font-bold text-white underline"
                            : isReached
                            ? "font-bold text-gray-200"
                            : "font-normal text-gray-400"
                        }
                      >
                        {word.text}
                      </span>
                      {idx < activeLine.words.length - 1 ? " " : ""}
                    </React.Fragment>
                  )
                })}
              </p>
              <p className="comic-font-mono text-xs text-gray-400 mt-1.5 flex items-center justify-center gap-1.5">
                <FaMusic className="text-white" style={{ fontSize: "10px" }} />
                <span>Unethical - Faouzia</span>
              </p>
            </div>
          ) : !hasShownLyrics ? (
            <p className="text-xs sm:text-sm font-bold text-white leading-snug inline-flex items-center justify-center gap-2 flex-wrap">
              <FaMusic className="text-white flex-shrink-0" style={{ fontSize: "11px" }} />
              <span>Started Playing - Unethical - Faouzia</span>
            </p>
          ) : (
            <div>
              <p className="comic-font-mono text-sm font-bold tracking-widest text-white">
                • • •
              </p>
              <p className="comic-font-mono text-xs text-gray-400 mt-1 flex items-center justify-center gap-1.5">
                <FaMusic className="text-white" style={{ fontSize: "10px" }} />
                <span>Unethical - Faouzia</span>
              </p>
            </div>
          )}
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
