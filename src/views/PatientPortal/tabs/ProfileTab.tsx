"use client";

import React, { useState } from "react";
import { usePatientPortal } from "@/src/context/PatientPortalContext";
import { AudioInstructionButton } from "../components/AudioInstructionButton";
import type { TextSizePreference } from "@/src/types/patientPortal";
import {
  User,
  Phone,
  Heart,
  Type,
  Volume2,
  Copy,
  Check,
  ShieldCheck,
  Stethoscope,
  Sparkles,
} from "lucide-react";

export const ProfileTab: React.FC = () => {
  const {
    profile,
    textSize,
    setTextSize,
    audioEnabled,
    setAudioEnabled,
    setIsCaregiverModalOpen,
  } = usePatientPortal();

  const [copiedId, setCopiedId] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard?.writeText(profile.patientId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2500);
  };

  const textSizeOptions: { value: TextSizePreference; label: string; desc: string; sample: string }[] = [
    {
      value: "standard",
      label: "Standard Text",
      desc: "Default balanced reading size",
      sample: "Aa (Normal)",
    },
    {
      value: "larger",
      label: "Larger Text",
      desc: "Comfortable enhanced visibility",
      sample: "Aa (Large)",
    },
    {
      value: "extra-large",
      label: "Extra Large Text",
      desc: "Maximum clarity and bold spacing",
      sample: "Aa (Maximum)",
    },
  ];

  return (
    <div className="portal-content-wrap">
      {/* Header Banner */}
      <section className="patient-welcome-card" aria-labelledby="profile-heading">
        <div className="patient-welcome-card__content">
          <span className="patient-welcome-card__eyebrow">
            <User size={18} /> My Personal Profile & Settings
          </span>
          <h2 id="profile-heading">
            Hello, {profile.preferredName || profile.fullName}
          </h2>
          <p className="patient-welcome-card__lead">
            Review your care details, emergency contacts, and personalize your display preferences.
          </p>

          <AudioInstructionButton
            textToSpeak={`This is your personal profile page, ${profile.preferredName}. Your Patient ID is ${profile.patientId}. You can review your emergency contact, your caregiver ${profile.caregiver.name}, and adjust the display text size.`}
            label="Listen to profile details"
          />
        </div>
      </section>

      <div className="patient-two-col-grid">
        {/* Left Column: Identity & Connected Team */}
        <div className="portal-content-wrap">
          {/* Identity & Health Details Card */}
          <section className="portal-card" aria-labelledby="identity-heading">
            <div className="portal-card__header-row">
              <div className="patient-avatar-letter" style={{ width: 50, height: 50 }}>
                {profile.fullName.charAt(0)}
              </div>
              <div>
                <span className="portal-card__label">Patient Identity</span>
                <h3 id="identity-heading">{profile.fullName}</h3>
              </div>
              <span className="status-pill status-pill--taken">
                <ShieldCheck size={14} /> Active Care
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f0f6f2", padding: "10px 16px", borderRadius: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#286b5d" }}>Patient ID:</span>
              <strong style={{ fontFamily: "monospace", fontSize: 15, color: "#20574c" }}>{profile.patientId}</strong>
              <button
                type="button"
                onClick={handleCopyId}
                style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#286b5d", display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 700 }}
                title="Copy Patient ID"
              >
                {copiedId ? <Check size={16} /> : <Copy size={16} />}
                {copiedId ? "Copied" : "Copy"}
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "#f7f9f7", padding: "12px 14px", borderRadius: 14 }}>
                <span style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "#66716a", display: "block" }}>Date of Birth</span>
                <strong style={{ fontSize: 15, color: "#20574c" }}>{profile.dateOfBirth} ({profile.age} yrs)</strong>
              </div>

              <div style={{ background: "#f7f9f7", padding: "12px 14px", borderRadius: 14 }}>
                <span style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "#66716a", display: "block" }}>Calling Name</span>
                <strong style={{ fontSize: 15, color: "#20574c" }}>{profile.preferredName}</strong>
              </div>

              <div style={{ background: "#f7f9f7", padding: "12px 14px", borderRadius: 14, gridColumn: "span 2" }}>
                <span style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "#66716a", display: "block" }}>Emergency Contact</span>
                <strong style={{ fontSize: 15, color: "#20574c", display: "block" }}>{profile.emergencyContactName} ({profile.emergencyRelationship})</strong>
                <span style={{ fontSize: 13, color: "#66716a" }}>{profile.emergencyContactPhone}</span>
              </div>
            </div>
          </section>

          {/* Connected Caregiver & Doctor */}
          <section className="portal-card" aria-labelledby="caregiver-heading">
            <div className="portal-card__header-row">
              <div className="portal-card__icon-badge portal-card__icon-badge--sage">
                <Heart size={22} />
              </div>
              <div>
                <span className="portal-card__label">Support Network</span>
                <h3 id="caregiver-heading">Connected Caregiver & Doctor</h3>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Caregiver box */}
              <div style={{ background: "#f7f9f7", border: "1px solid #dce9df", borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <span style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "#286b5d" }}>Primary Caregiver</span>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#20574c" }}>{profile.caregiver.name}</div>
                  <span style={{ fontSize: 13, color: "#66716a" }}>{profile.caregiver.relationship} • {profile.caregiver.phoneNumber}</span>
                </div>
                <button
                  type="button"
                  className="button button--portal button--small"
                  onClick={() => setIsCaregiverModalOpen(true)}
                  style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                >
                  <Phone size={15} /> Call
                </button>
              </div>

              {/* Doctor box */}
              <div style={{ background: "#f7f9f7", border: "1px solid #dce9df", borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: "#dce9df", color: "#20574c", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Stethoscope size={20} />
                </div>
                <div>
                  <span style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "#286b5d" }}>Treating Physician</span>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#20574c" }}>{profile.doctorName}</div>
                  <span style={{ fontSize: 12, color: "#66716a" }}>{profile.doctorClinic}</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Display & Accessibility Preferences */}
        <div className="portal-content-wrap">
          <section className="portal-card" aria-labelledby="settings-heading">
            <div className="portal-card__header-row">
              <div className="portal-card__icon-badge portal-card__icon-badge--primary">
                <Type size={22} />
              </div>
              <div>
                <span className="portal-card__label">Accessibility</span>
                <h3 id="settings-heading">Text Size Settings</h3>
              </div>
            </div>

            <p className="section-instruction-hint">
              Choose the reading size that feels most comfortable for your eyes.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {textSizeOptions.map((opt) => {
                const isSelected = textSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTextSize(opt.value)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "14px 18px",
                      borderRadius: 16,
                      border: isSelected ? "2px solid #286b5d" : "1px solid #e4e8e2",
                      backgroundColor: isSelected ? "#dce9df" : "#ffffff",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: 15, color: "#20574c", display: "block" }}>{opt.label}</strong>
                      <span style={{ fontSize: 12, color: "#66716a" }}>{opt.desc}</span>
                    </div>
                    <span style={{
                      padding: "4px 12px",
                      borderRadius: 10,
                      fontSize: 13,
                      fontWeight: 800,
                      backgroundColor: isSelected ? "#286b5d" : "#f0f4f1",
                      color: isSelected ? "#ffffff" : "#303a35",
                    }}>
                      {opt.sample}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Voice Prompts Toggle */}
            <div style={{ borderTop: "1px solid #f0f4f1", paddingTop: 18, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: audioEnabled ? "#dce9df" : "#f0f4f1", color: audioEnabled ? "#20574c" : "#66716a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Volume2 size={20} />
                </div>
                <div>
                  <strong style={{ fontSize: 15, color: "#20574c", display: "block" }}>Spoken Voice Help</strong>
                  <span style={{ fontSize: 12, color: "#66716a" }}>Listen to buttons and guides aloud</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAudioEnabled(!audioEnabled)}
                className={`patient-audio-toggle ${audioEnabled ? "patient-audio-toggle--on" : "patient-audio-toggle--off"}`}
              >
                {audioEnabled ? "Enabled (ON)" : "Disabled (OFF)"}
              </button>
            </div>
          </section>

          {/* Supportive Note */}
          <div className="medical-gentle-notice" style={{ background: "#f0f6f2", borderColor: "#286b5d" }}>
            <Sparkles size={20} style={{ color: "#286b5d", flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 13, color: "#4a5750", lineHeight: 1.5 }}>
              <strong>Need a hand?</strong> Your caregiver {profile.caregiver.name.split(" ")[0]} can also assist in configuring text size or preferences anytime from their portal.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
