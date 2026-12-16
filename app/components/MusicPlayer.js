"use client"

import { useEffect, useRef } from "react"

export default function MusicPlayer({ onStateChange }) {
  const audioRef = useRef(null)
  const callbackRef = useRef(onStateChange)

  useEffect(() => {
    callbackRef.current = onStateChange
  }, [onStateChange])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.4
    audio.loop = true

    let isLoaded = audio.readyState >= 2
    let isPlaying = !audio.paused && !audio.ended && isLoaded
    let rafId = null
    let isUnmounted = false
    let unlockBound = false

    const emitState = () => {
      if (isUnmounted || !callbackRef.current) return
      callbackRef.current({
        isLoaded,
        isPlaying,
        currentTime: audio.currentTime || 0,
      })
    }

    const tick = () => {
      if (isUnmounted || !isPlaying) return
      emitState()
      rafId = window.requestAnimationFrame(tick)
    }

    const startTick = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(tick)
    }

    const stopTick = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const handleLoaded = () => {
      if (audio.readyState >= 2) {
        isLoaded = true
        emitState()
      }
    }

    const handlePlaying = () => {
      if (audio.readyState >= 2) {
        isLoaded = true
      }
      isPlaying = true
      emitState()
      startTick()
    }

    const handlePause = () => {
      isPlaying = false
      stopTick()
      emitState()
    }

    const handleTimeUpdate = () => {
      emitState()
    }

    const removeUnlockListeners = () => {
      if (!unlockBound) return
      unlockBound = false
      document.removeEventListener("click", unlock)
      document.removeEventListener("touchstart", unlock)
      document.removeEventListener("keydown", unlock)
    }

    const unlock = () => {
      removeUnlockListeners()
      audio.play().catch(() => {})
    }

    audio.addEventListener("loadeddata", handleLoaded)
    audio.addEventListener("canplay", handleLoaded)
    audio.addEventListener("canplaythrough", handleLoaded)
    audio.addEventListener("playing", handlePlaying)
    audio.addEventListener("pause", handlePause)
    audio.addEventListener("ended", handlePause)
    audio.addEventListener("timeupdate", handleTimeUpdate)

    emitState()

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          removeUnlockListeners()
        })
        .catch(() => {
          // Autoplay blocked — try again on first user interaction
          if (!unlockBound && !isUnmounted) {
            unlockBound = true
            document.addEventListener("click", unlock, { once: true })
            document.addEventListener("touchstart", unlock, { once: true })
            document.addEventListener("keydown", unlock, { once: true })
          }
        })
    }

    tryPlay()

    return () => {
      isUnmounted = true
      stopTick()
      removeUnlockListeners()
      audio.removeEventListener("loadeddata", handleLoaded)
      audio.removeEventListener("canplay", handleLoaded)
      audio.removeEventListener("canplaythrough", handleLoaded)
      audio.removeEventListener("playing", handlePlaying)
      audio.removeEventListener("pause", handlePause)
      audio.removeEventListener("ended", handlePause)
      audio.removeEventListener("timeupdate", handleTimeUpdate)
    }
  }, [])

  return (
    <audio
      ref={audioRef}
      src="/music.mp3"
      preload="auto"
      style={{ display: "none" }}
    />
  )
}
