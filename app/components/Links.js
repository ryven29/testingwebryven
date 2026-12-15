"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { HiArrowRight, HiOutlineChat } from "react-icons/hi"
import { LuBotMessageSquare } from "react-icons/lu"
import { BiSolidDonateHeart } from "react-icons/bi"
import { IoLogoDiscord } from "react-icons/io5"

const links = [
  {
    code: "01",
    badge: "BOT",
    title: "Glyphic",
    description: "The Bot currently inactive.",
    url: "/404",
    icon: <LuBotMessageSquare className="w-5 h-5" />,
  },
  {
    code: "02",
    badge: "SOON",
    title: "WhatsApp Channels",
    description: "Coming Soon!",
    url: "/404",
    icon: <HiOutlineChat className="w-5 h-5" />,
  },
  {
    code: "03",
    badge: "SOON",
    title: "Discord Server",
    description: "Coming Soon!",
    url: "/404",
    icon: <IoLogoDiscord className="w-5 h-5" />,
  },
  {
    code: "04",
    badge: "OPEN",
    title: "Donate",
    description: "Support us Development.",
    url: "/donate",
    icon: <BiSolidDonateHeart className="w-5 h-5" />,
  },
]

const Links = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="w-full mt-6 md:mt-0"
    >
      {/* Comic Section Header */}
      <div className="flex items-center justify-between gap-2 mb-3 px-0.5">
        <span
          className="bg-white text-black px-2.5 py-1 comic-font-mono text-xs font-bold uppercase tracking-wider"
          style={{ border: "2px solid #ffffff" }}
        >
          PANEL 02 // LINKS
        </span>
        <span className="comic-font-display text-sm sm:text-base text-white tracking-wider">
          SELECT ACTION!
        </span>
      </div>

      {/* Comic Link Cards */}
      <div className="space-y-3">
        {links.map((link) => (
          <Link
            key={link.code}
            href={link.url}
            className="comic-card flex items-center justify-between p-3 sm:p-3.5 cursor-pointer"
          >
            <div className="flex items-center space-x-3 w-full min-w-0">
              <div className="comic-card-icon w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center flex-shrink-0">
                {link.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold uppercase tracking-wide truncate">
                    {link.title}
                  </h3>
                  <span className="comic-card-badge comic-font-mono text-xs px-1.5 py-0.5 font-bold leading-none">
                    {link.badge}
                  </span>
                </div>
                <p className="comic-card-desc text-xs font-medium mt-0.5 truncate">
                  {link.description}
                </p>
              </div>

              <HiArrowRight className="comic-arrow w-5 h-5 flex-shrink-0 ml-2" />
            </div>
          </Link>
        ))}
      </div>
    </motion.section>
  )
}

export default Links
