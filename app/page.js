"use client"

import "./globals.css"
import { useState, useEffect } from "react"
import Profile from "./components/Profile"
import Links from "./components/Links"
import Loading from "./components/Loader"
import Header from "./components/Header"
import Footer from "./components/Footer"
import MusicPlayer from "./components/MusicPlayer"
import { DocumentTitleTyper } from "./components/Typing"

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false)

  useEffect(() => {
    const handleContextMenu = (event) => {
      event.preventDefault()
      alert("inspect this bio is not allowed :)\nRyven")
    }
    document.addEventListener("contextmenu", handleContextMenu)
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu)
    }
  }, [])

  return (
    <main className="min-h-screen comic-page-bg text-white">
      <DocumentTitleTyper />
      {!loadingComplete ? (
        <Loading onLoadComplete={() => setLoadingComplete(true)} />
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-between px-4 pt-24 pb-8">
          <Header />
          <div className="w-full max-w-md flex flex-col items-center">
            <Profile />
            <Links />
          </div>
          <Footer />
          <MusicPlayer />
        </div>
      )}
    </main>
  )
}
