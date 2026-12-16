import React from "react"
import { PiStarFourFill } from "react-icons/pi"

const Footer = () => {
  return (
    <footer className="w-full max-w-md md:max-w-5xl mx-auto text-center mt-8 mb-4 px-2 text-white">
      <div
        className="w-full mb-4 opacity-50"
        style={{ borderTop: "2.5px dashed #ffffff" }}
      />
      <div className="comic-panel-sm inline-flex items-center justify-center gap-2 px-4 py-2">
        <PiStarFourFill className="text-white text-xs" />
        <p className="comic-font-mono text-xs font-bold uppercase tracking-wider text-white">
          Ryven • © 2025.
        </p>
        <PiStarFourFill className="text-white text-xs" />
      </div>
      <p className="comic-font-mono text-xs mt-3 text-white opacity-75">
        — Thank you for visiting —
      </p>
    </footer>
  )
}

export default Footer
