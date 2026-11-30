"use client";

import React from "react";
import { usePatientPortal } from "@/src/context/PatientPortalContext";
import { AudioInstructionButton } from "../components/AudioInstructionButton";
import {
  Sparkles,
  Trophy,
  CheckCircle2,
  Calendar,
  Flame,
  Gamepad2,
  Heart,
  Droplets,
  Smile,
} from "lucide-react";

export const ProgressTab: React.FC = () => {
  const { profile, tasks, gameResults, waterGlasses } = usePatientPortal();

  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const gamesPlayedCount = gameResults.length;

  // 7-day routine tracker mock (Mon - Sun)
  const daysOfWeek = [
    { day: "Mon", full: "Monday", status: "completed" },
    { day: "Tue", full: "Tuesday", status: "completed" },
    { day: "Wed", full: "Wednesday", status: "completed" },
    { day: "Thu", full: "Thursday", status: "completed" },
    { day: "Fri", full: "Friday", status: "completed" },
    { day: "Sat", full: "Saturday", status: "today" },
    { day: "Sun", full: "Sunday", status: "upcoming" },
  ];

  return (
    <div className="portal-content-wrap">
      {/* Tab Header Banner */}
      <section className="patient-welcome-card" aria-labelledby="progress-heading">
        <div className="patient-welcome-card__content">
          <span className="patient-welcome-card__eyebrow">
            <Sparkles size={18} /> Daily Wellbeing Summary
          </span>
          <h2 id="progress-heading">
            Wonderful work today, {profile.preferredName || profile.fullName}!
          </h2>
          <p className="patient-welcome-card__lead">
            Every gentle activity strengthens your routine. There are no tests here — only moments for your health and comfort.
          </p>

          <AudioInstructionButton
            textToSpeak={`Wonderful work today, ${profile.preferredName}. You have completed ${completedTasksCount} daily activities and played ${gamesPlayedCount} mind games. Your doctor and caregiver are proud of your daily routine.`}
            label="Listen to achievements"
          />
        </div>

        <div className="patient-welcome-card__progress">
          <div className="progress-circle-wrap">
            <div className="progress-circle" style={{ background: `conic-gradient(#286b5d 85%, #dce9df 0%)` }}>
              <div className="progress-circle__inner">
                <span className="progress-circle__number">6 Days</span>
                <span className="progress-circle__sub">Streak</span>
              </div>
            </div>
          </div>
          <p className="progress-summary-text">
            <strong>Active 6 days</strong> this week!
          </p>
        </div>
      </section>

      {/* Stats Cards Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <div style={{ background: "#ffffff", border: "1px solid #e4e8e2", borderRadius: 20, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "#dce9df", color: "#20574c", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#20574c" }}>{completedTasksCount} / {tasks.length}</div>
            <div style={{ fontSize: 13, color: "#66716a", fontWeight: 600 }}>Activities Done</div>
          </div>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #e4e8e2", borderRadius: 20, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "#fef3c7", color: "#b45309", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Gamepad2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#20574c" }}>{gamesPlayedCount}</div>
            <div style={{ fontSize: 13, color: "#66716a", fontWeight: 600 }}>Games Played</div>
          </div>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #e4e8e2", borderRadius: 20, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "#e0f2fe", color: "#0369a1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Droplets size={24} />
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#20574c" }}>{waterGlasses} / 8</div>
            <div style={{ fontSize: 13, color: "#66716a", fontWeight: 600 }}>Cups Drank</div>
          </div>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #e4e8e2", borderRadius: 20, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "#dcfce7", color: "#15803d", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Flame size={24} />
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#20574c" }}>6 Days</div>
            <div style={{ fontSize: 13, color: "#66716a", fontWeight: 600 }}>Routine Streak</div>
          </div>
        </div>
      </div>

      {/* Weekly Routine Streak Section */}
      <section className="portal-card" aria-labelledby="streak-heading">
        <div className="portal-card__header-row">
          <div className="portal-card__icon-badge portal-card__icon-badge--secondary">
            <Calendar size={22} />
          </div>
          <div>
            <span className="portal-card__label">Weekly Consistency</span>
            <h3 id="streak-heading">This Week&apos;s Routine Participation</h3>
          </div>
          <span className="status-pill status-pill--taken">
            <Trophy size={14} /> 6-Day Streak!
          </span>
        </div>

        <p className="section-instruction-hint">
          Every day you check in and follow your routine helps maintain calm and comfort.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10, marginTop: 10 }}>
          {daysOfWeek.map((dayItem) => {
            const isCompleted = dayItem.status === "completed";
            const isToday = dayItem.status === "today";

            return (
              <div
                key={dayItem.day}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "16px 8px",
                  borderRadius: 16,
                  border: isToday ? "2px solid #286b5d" : "1px solid #e4e8e2",
                  backgroundColor: isToday ? "#286b5d" : isCompleted ? "#dce9df" : "#f7f9f7",
                  color: isToday ? "#ffffff" : "#20574c",
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase" }}>{dayItem.day}</span>
                <div style={{ margin: "10px 0" }}>
                  {isCompleted ? (
                    <CheckCircle2 size={22} style={{ color: "#20574c" }} />
                  ) : isToday ? (
                    <Smile size={22} style={{ color: "#ffffff" }} />
                  ) : (
                    <div style={{ width: 22, height: 22, borderRadius: "50%", border: "2px dashed #b2c9bd" }} />
                  )}
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.9 }}>
                  {isCompleted ? "Done" : isToday ? "Today" : "Rest"}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comfort Note */}
      <div className="medical-gentle-notice">
        <Heart size={20} style={{ color: "#286b5d", flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong style={{ display: "block", color: "#20574c", marginBottom: 4 }}>Caregiver & Clinical Comfort Note</strong>
          Your daily activities and mind games are designed for engagement, pleasure, and cognitive stimulation.
          Progress records celebrate your daily presence and do not evaluate medical condition or memory diagnosis.
          Your care team and your caregiver {profile.caregiver.name} receive gentle updates so you are always supported.
        </div>
      </div>
    </div>
  );
};
