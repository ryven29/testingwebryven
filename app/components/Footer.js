import React from "react"
import { PiStarFourFill } from "react-icons/pi"

const Footer = () => {
  return (
    <footer className="w-full max-w-md mx-auto text-center mt-8 mb-4 px-2">
      <div
        className="w-full mb-4 opacity-40"
        style={{ borderTop: "2.5px dashed currentColor" }}
      />
      <div className="comic-panel-sm inline-flex items-center justify-center gap-2 px-4 py-2">
        <PiStarFourFill className="text-black text-xs" />
        <p className="comic-font-mono text-xs font-bold uppercase tracking-wider text-black">
          Ryven • © 2025.
        </p>
        <PiStarFourFill className="text-black text-xs" />
      </div>
      <p className="comic-font-mono text-xs mt-3 opacity-75">
        — TO BE CONTINUED —
      </p>
    </footer>
  )
}

export default Footer
