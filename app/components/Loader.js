"use client"

import { useEffect, useState } from "react"

const Loading = ({ onLoadComplete }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let isMounted = true

    const loadData = async () => {
      let currentProgress = 0

      const interval = setInterval(() => {
        if (currentProgress < 90) {
          currentProgress += Math.random() * 14 + 4
          if (isMounted) {
            setProgress(Math.min(90, currentProgress))
          }
        }
      }, 150)

      try {
        await fetch("/")
      } catch {
        // Ignore network errors during initial preload
      }

      clearInterval(interval)
      if (isMounted) {
        setProgress(100)
      }

      setTimeout(() => {
        if (isMounted) {
          onLoadComplete()
        }
      }, 400)
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [onLoadComplete])

  const displayProgress = Math.min(100, Math.round(progress))

  return (
    <div className="fixed inset-0 z-50 comic-page-bg flex items-center justify-center px-4">
      <div className="comic-panel w-full max-w-xs p-5">
        <div className="bg-black text-white px-2.5 py-1 comic-font-mono text-xs font-bold flex items-center justify-between">
          <span>ISSUE #01</span>
          <span>LOADING...</span>
        </div>

        <div className="text-center my-5">
          <p className="comic-font-display text-4xl text-black tracking-wider">
            RYVEN
          </p>
          <p className="comic-font-mono text-xs text-black uppercase mt-1">
            Bio Link Edition
          </p>
        </div>

        <div
          className="w-full h-5 bg-white p-0.5"
          style={{ border: "2.5px solid #000000" }}
        >
          <div
            className="h-full comic-striped-fill"
            style={{ width: `${displayProgress}%` }}
          />
        </div>

        <div className="flex items-center justify-between comic-font-mono text-xs font-bold text-black mt-2">
          <span>INKING PANELS...</span>
          <span>{displayProgress}%</span>
        </div>
      </div>
    </div>
  )
}

export default Loading
