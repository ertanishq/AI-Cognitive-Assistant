"use client"

import { Menu, Phone, Volume2, VolumeX } from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"

export function PatientHeader() {
  const {
    activeTab,
    profile,
    audioEnabled,
    setAudioEnabled,
    setIsCaregiverModalOpen,
    setIsMobileMenuOpen,
  } = usePatientPortal()

  const todayStr = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date())

  const titles: Record<string, string> = {
    home: "My Day",
    games: "Brain Games",
    medicines: "Medicine Schedule",
    tasks: "Daily Routine Tasks",
    memories: "My Family Memories",
    progress: "My Daily Progress",
    profile: "My Profile & Settings",
  }

  return (
    <header className="patient-header">
      <div className="patient-header__inner">
        {/* Mobile menu hamburger toggle */}
        <button
          type="button"
          className="patient-header__menu-btn"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
          <span className="patient-header__menu-btn-text">Menu</span>
        </button>

        {/* Page Title & Date Banner */}
        <div className="patient-header__title-wrap">
          <h1 className="patient-header__page-title">{titles[activeTab] || "My Day"}</h1>
          <p className="patient-header__date-text">{todayStr}</p>
        </div>

        {/* Top Header Accessibility & Caregiver Actions */}
        <div className="patient-header__actions">
          {/* Audio Instructions Toggle */}
          <button
            type="button"
            className={`patient-audio-toggle ${audioEnabled ? "patient-audio-toggle--on" : "patient-audio-toggle--off"}`}
            onClick={() => setAudioEnabled(!audioEnabled)}
            aria-label={audioEnabled ? "Voice guidance is enabled. Click to disable." : "Voice guidance is disabled. Click to enable."}
            title={audioEnabled ? "Voice guidance is ON" : "Voice guidance is OFF"}
          >
            {audioEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            <span className="patient-audio-toggle__text">
              Voice Help: <strong>{audioEnabled ? "ON" : "OFF"}</strong>
            </span>
          </button>

          {/* Quick Contact Caregiver Button */}
          <button
            type="button"
            className="button button--portal patient-header__caregiver-btn"
            onClick={() => setIsCaregiverModalOpen(true)}
          >
            <Phone size={17} />
            <span className="caregiver-btn-text">Call {profile.caregiver.name.split(" ")[0]}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
