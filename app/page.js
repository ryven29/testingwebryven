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
  const [musicState, setMusicState] = useState({
    isLoaded: false,
    isPlaying: false,
    currentTime: 0,
  })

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
        <div className="min-h-screen flex flex-col justify-between px-3.5 sm:px-6 pt-24 sm:pt-28 pb-6">
          <Header />
          <div className="w-full max-w-md md:max-w-4xl mx-auto my-auto py-2 md:grid md:grid-cols-12 md:gap-6 lg:gap-8 md:items-start">
            <div className="md:col-span-5">
              <Profile musicState={musicState} />
            </div>
            <div className="md:col-span-7">
              <Links />
            </div>
          </div>
          <Footer />
          <MusicPlayer onStateChange={setMusicState} />
        </div>
      )}
    </main>
  )
}
