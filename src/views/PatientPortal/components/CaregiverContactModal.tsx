"use client"

import { useState } from "react"
import { Phone, X, Heart, Shield, CheckCircle2, MessageCircle } from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"

export function CaregiverContactModal() {
  const { profile, isCaregiverModalOpen, setIsCaregiverModalOpen } = usePatientPortal()
  const [sentNote, setSentNote] = useState<string | null>(null)
  const caregiver = profile.caregiver

  if (!isCaregiverModalOpen) return null

  function handleSendQuickNote(note: string) {
    setSentNote(note)
    setTimeout(() => {
      setSentNote(null)
    }, 4500)
  }

  return (
    <div className="patient-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="caregiver-modal-title">
      <div className="patient-modal-card">
        <div className="patient-modal-card__header">
          <div className="patient-modal-card__icon-badge">
            <Heart size={24} />
          </div>
          <div>
            <h2 id="caregiver-modal-title">Contact Your Caregiver</h2>
            <p>Your loved one is here to help you anytime.</p>
          </div>
          <button
            type="button"
            className="patient-modal-close-btn"
            onClick={() => setIsCaregiverModalOpen(false)}
            aria-label="Close dialog"
          >
            <X size={22} />
          </button>
        </div>

        {caregiver && caregiver.phoneNumber ? (
          <div className="caregiver-contact-body">
            <div className="caregiver-info-banner">
              <div className="caregiver-avatar">
                <span>{caregiver.name.charAt(0)}</span>
              </div>
              <div className="caregiver-details">
                <h3>{caregiver.name}</h3>
                <span className="caregiver-relationship">{caregiver.relationship}</span>
                <span className="caregiver-phone">{caregiver.phoneNumber}</span>
              </div>
            </div>

            {/* Direct Call Action */}
            <div className="caregiver-primary-call">
              <a
                href={`tel:${caregiver.phoneNumber.replace(/[^0-9+]/g, "")}`}
                className="button button--primary caregiver-call-btn"
              >
                <Phone size={22} /> Call {caregiver.name.split(" ")[0]} Now
              </a>
              <p className="call-reassurance">Tapping this button will open your phone to call {caregiver.name.split(" ")[0]}.</p>
            </div>

            {/* Quick Note Options */}
            <div className="quick-notes-section">
              <h4>Or send a quick one-tap message:</h4>
              <div className="quick-notes-grid">
                {[
                  "Please give me a call when you can.",
                  "I took my medicine today.",
                  "I am feeling happy and well today.",
                  "Can you help me with a routine?",
                ].map((note) => (
                  <button
                    key={note}
                    type="button"
                    className="quick-note-pill"
                    onClick={() => handleSendQuickNote(note)}
                  >
                    <MessageCircle size={16} /> &ldquo;{note}&rdquo;
                  </button>
                ))}
              </div>

              {sentNote && (
                <div className="quick-note-feedback" role="status">
                  <CheckCircle2 size={18} />
                  <span>Message sent to {caregiver.name.split(" ")[0]}: &ldquo;{sentNote}&rdquo;</span>
                </div>
              )}
            </div>

            <div className="modal-emergency-note">
              <Shield size={16} />
              <p>
                <strong>Important:</strong> If you are feeling unwell or have an emergency, please press your home emergency button or dial 911 immediately.
              </p>
            </div>
          </div>
        ) : (
          <div className="no-caregiver-state">
            <p>No caregiver is currently connected to your account.</p>
            <p className="subtext">
              Share your Patient ID (<strong>{profile.patientId}</strong>) with your family member or caregiver so they can request connection from their portal.
            </p>
          </div>
        )}

        <div className="patient-modal-footer">
          <button
            type="button"
            className="button button--portal button--full"
            onClick={() => setIsCaregiverModalOpen(false)}
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  )
}
