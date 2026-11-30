"use client"

import { useState } from "react"
import { Pill, Clock, CheckCircle2, ShieldAlert } from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"
import { AudioInstructionButton } from "../components/AudioInstructionButton"

export function MedicinesTab() {
  const { medicines, markMedicineTaken, snoozeMedicine } = usePatientPortal()
  const [filter, setFilter] = useState<"all" | "pending" | "taken">("all")

  const filteredMedicines = medicines.filter((med) => {
    if (filter === "pending") return med.status === "due" || med.status === "upcoming" || med.status === "snoozed"
    if (filter === "taken") return med.status === "taken"
    return true
  })

  return (
    <div className="portal-content-wrap">
      {/* Medical Safety Notice */}
      <div className="medical-gentle-notice">
        <ShieldAlert size={18} />
        <span>
          Your medicine schedule is configured by your doctor and caregiver. Dosages cannot be changed from this screen. If you have questions about your medicine, contact your caregiver.
        </span>
      </div>

      <section className="portal-card" aria-labelledby="meds-schedule-heading">
        <div className="portal-card__header-row">
          <div className="portal-card__icon-badge portal-card__icon-badge--sage">
            <Pill size={24} />
          </div>
          <div>
            <span className="portal-card__label">Daily Prescriptions</span>
            <h2 id="meds-schedule-heading">Today&apos;s Medicine Schedule</h2>
          </div>
          <AudioInstructionButton
            textToSpeak="Here is your medicine schedule for today. When you take a medicine with water or breakfast, tap the button that says I Have Taken This."
            label="Listen to instructions"
          />
        </div>

        <p className="section-instruction-hint">
          Keep your medication routine on track. Tap &ldquo;I Have Taken This&rdquo; after taking your dose.
        </p>

        {/* Filter Pills */}
        <div className="medicine-filters-row" role="tablist" aria-label="Medicine filters">
          <button
            type="button"
            className={`filter-pill ${filter === "all" ? "filter-pill--active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Medicines ({medicines.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === "pending" ? "filter-pill--active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Due / Upcoming ({medicines.filter((m) => m.status !== "taken").length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === "taken" ? "filter-pill--active" : ""}`}
            onClick={() => setFilter("taken")}
          >
            Taken Today ({medicines.filter((m) => m.status === "taken").length})
          </button>
        </div>

        {/* Medicines List */}
        <div className="medicines-schedule-list">
          {filteredMedicines.map((med) => {
            const isTaken = med.status === "taken"
            const isDue = med.status === "due"
            return (
              <article
                key={med.id}
                className={`medicine-card-item ${isTaken ? "medicine-card-item--taken" : isDue ? "medicine-card-item--due" : ""}`}
              >
                <div className="medicine-card-item__time-col">
                  <div className="med-time-badge">
                    <Clock size={16} />
                    <span>{med.scheduledTime}</span>
                  </div>
                  <span className="med-category-label">{med.timeCategory}</span>
                </div>

                <div className="medicine-card-item__info-col">
                  <div className="med-title-row">
                    <h3>{med.name}</h3>
                    <span className="med-dosage-tag">{med.dosage}</span>
                  </div>
                  <p className="med-instructions-text">{med.instructions}</p>

                  {isTaken && (
                    <div className="med-taken-stamp">
                      <CheckCircle2 size={16} /> Taken today at {med.takenAt || "08:00 AM"}
                    </div>
                  )}
                  {med.status === "snoozed" && (
                    <div className="med-snoozed-stamp">
                      <Clock size={16} /> Snoozed &bull; Reminder scheduled shortly
                    </div>
                  )}
                </div>

                <div className="medicine-card-item__actions-col">
                  {!isTaken ? (
                    <div className="med-action-btn-group">
                      <button
                        type="button"
                        className="button button--primary button--med-action"
                        onClick={() => markMedicineTaken(med.id)}
                      >
                        <CheckCircle2 size={18} /> I Have Taken This
                      </button>
                      <button
                        type="button"
                        className="button button--portal button--small"
                        onClick={() => snoozeMedicine(med.id)}
                      >
                        Remind Later
                      </button>
                    </div>
                  ) : (
                    <span className="med-completed-badge">
                      <CheckCircle2 size={20} /> Dose Complete
                    </span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
