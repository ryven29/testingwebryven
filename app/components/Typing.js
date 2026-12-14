"use client"

import React, { useEffect, useState } from "react"

const TITLE_WORDS = ["Ryven", "Bio Link"]

export function useTypewriterWords(
  words = TITLE_WORDS,
  { typeSpeed = 95, deleteSpeed = 55, pauseMs = 1700, betweenMs = 300 } = {}
) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(true)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false)
        if (text === currentWord) {
          setIsDeleting(true)
        }
      }, text === currentWord ? pauseMs : betweenMs)
      return () => clearTimeout(pauseTimer)
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentWord.slice(0, text.length + 1)
        setText(nextText)
        if (nextText === currentWord) {
          setIsPaused(true)
        }
      } else {
        const nextText = currentWord.slice(0, Math.max(0, text.length - 1))
        setText(nextText)
        if (nextText === "") {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
          setIsPaused(true)
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed)

    return () => clearTimeout(timer)
  }, [text, isDeleting, isPaused, wordIndex, words, typeSpeed, deleteSpeed, pauseMs, betweenMs])

  return { text, isPaused }
}

export function DocumentTitleTyper() {
  const { text, isPaused } = useTypewriterWords(TITLE_WORDS, {
    typeSpeed: 120,
    deleteSpeed: 70,
    pauseMs: 1800,
    betweenMs: 300,
  })

  useEffect(() => {
    const cursor = isPaused && text.length > 0 ? "" : "_"
    document.title = text ? `${text}${cursor}` : "_"
  }, [text, isPaused])

  return null
}

export default function Typing() {
  const { text } = useTypewriterWords(TITLE_WORDS)

  return (
    <span className="inline-flex items-center comic-font-display tracking-wider">
      <span>{text || "\u00A0"}</span>
      <span className="comic-cursor font-bold" aria-hidden="true">
        _
      </span>
    </span>
  )
}
