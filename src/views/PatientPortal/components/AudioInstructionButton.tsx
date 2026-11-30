"use client"

import { useState } from "react"
import { Volume2 } from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"

interface AudioInstructionButtonProps {
  textToSpeak: string
  label?: string
  className?: string
}

export function AudioInstructionButton({
  textToSpeak,
  label = "Listen to instructions",
  className = "",
}: AudioInstructionButtonProps) {
  const { audioEnabled, speakText } = usePatientPortal()
  const [isPlaying, setIsPlaying] = useState(false)

  if (!audioEnabled) return null

  function handleClick() {
    setIsPlaying(true)
    speakText(textToSpeak)
    setTimeout(() => {
      setIsPlaying(false)
    }, 4000)
  }

  return (
    <button
      type="button"
      className={`audio-instruction-btn ${isPlaying ? "audio-instruction-btn--active" : ""} ${className}`}
      onClick={handleClick}
      aria-label={label}
      title={label}
    >
      <Volume2 size={20} className="audio-instruction-btn__icon" />
      <span className="audio-instruction-btn__text">{label}</span>
    </button>
  )
}
