"use client"

import {
  Sun,
  Pill,
  Brain,
  CheckCircle2,
  Clock,
  ArrowRight,
  Droplet,
  Sparkles,
} from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"
import { AudioInstructionButton } from "../components/AudioInstructionButton"

export function HomeTab() {
  const {
    profile,
    tasks,
    toggleTask,
    completedTasksCount,
    nextDueMedicine,
    markMedicineTaken,
    snoozeMedicine,
    setActiveTab,
    waterGlasses,
  } = usePatientPortal()

  // Dynamic time-based greeting
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening"

  const todayDateFormatted = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date())

  const totalTasks = tasks.length
  const progressPercent = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0

  return (
    <div className="portal-content-wrap">
      {/* Friendly Welcome Banner */}
      <section className="patient-welcome-card" aria-labelledby="welcome-heading">
        <div className="patient-welcome-card__content">
          <span className="patient-welcome-card__eyebrow">
            <Sun size={18} className="icon-sun" /> {todayDateFormatted}
          </span>
          <h2 id="welcome-heading">
            {greeting}, {profile.preferredName}!
          </h2>
          <p className="patient-welcome-card__lead">
            &ldquo;Let&apos;s make today a calm and peaceful day.&rdquo;
          </p>

          <AudioInstructionButton
            textToSpeak={`${greeting}, ${profile.preferredName}. Today is ${todayDateFormatted}. Let's make today a calm and peaceful day. You have completed ${completedTasksCount} of your ${totalTasks} daily activities.`}
            label="Listen to today's summary"
            className="patient-welcome-card__audio-btn"
          />
        </div>

        {/* Daily Progress Widget */}
        <div className="patient-welcome-card__progress">
          <div className="progress-circle-wrap">
            <div className="progress-circle" style={{ background: `conic-gradient(#286b5d ${progressPercent}%, #dce9df 0%)` }}>
              <div className="progress-circle__inner">
                <span className="progress-circle__number">{completedTasksCount}/{totalTasks}</span>
                <span className="progress-circle__sub">Done</span>
              </div>
            </div>
          </div>
          <p className="progress-summary-text">
            <strong>{completedTasksCount} of {totalTasks} activities</strong> completed today.
          </p>
        </div>
      </section>

      {/* Grid: Next Medicine Reminder & Brain Game Shortcut */}
      <div className="patient-two-col-grid">
        {/* Next Medicine Card */}
        <section className="portal-card portal-card--highlight" aria-labelledby="med-reminder-heading">
          <div className="portal-card__header-row">
            <div className="portal-card__icon-badge portal-card__icon-badge--sage">
              <Pill size={22} />
            </div>
            <div>
              <span className="portal-card__label">Medicine Reminder</span>
              <h3 id="med-reminder-heading">Next Scheduled Dose</h3>
            </div>
            {nextDueMedicine && (
              <span className={`status-pill ${nextDueMedicine.status === "due" ? "status-pill--due" : nextDueMedicine.status === "taken" ? "status-pill--taken" : "status-pill--upcoming"}`}>
                <Clock size={13} /> {nextDueMedicine.status === "due" ? "Due Now" : nextDueMedicine.status === "taken" ? "Taken" : "Scheduled"}
              </span>
            )}
          </div>

          {nextDueMedicine ? (
            <div className="next-medicine-box">
              <div className="medicine-main-info">
                <strong className="medicine-name">{nextDueMedicine.name}</strong>
                <span className="medicine-dosage">{nextDueMedicine.dosage}</span>
                <span className="medicine-time">Scheduled for {nextDueMedicine.scheduledTime}</span>
              </div>

              <p className="medicine-instruction-text">
                &bull; {nextDueMedicine.instructions}
              </p>

              {nextDueMedicine.status === "taken" ? (
                <div className="medicine-taken-confirmation">
                  <CheckCircle2 size={20} />
                  <span>You took this dose today at {nextDueMedicine.takenAt || "08:00 AM"}. Great job!</span>
                </div>
              ) : (
                <div className="medicine-action-buttons">
                  <button
                    type="button"
                    className="button button--primary button--large-action"
                    onClick={() => markMedicineTaken(nextDueMedicine.id)}
                  >
                    <CheckCircle2 size={20} /> I Have Taken This
                  </button>
                  <button
                    type="button"
                    className="button button--portal"
                    onClick={() => snoozeMedicine(nextDueMedicine.id)}
                  >
                    Remind Me in 30 Mins
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="empty-message-box">
              <CheckCircle2 size={32} className="text-primary" />
              <p>All scheduled medicines for today are taken!</p>
            </div>
          )}

          <div className="portal-card__footer-link">
            <button type="button" className="text-button-link" onClick={() => setActiveTab("medicines")}>
              View full medicine schedule <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* Brain Game Shortcut Card */}
        <section className="portal-card" aria-labelledby="brain-game-shortcut-heading">
          <div className="portal-card__header-row">
            <div className="portal-card__icon-badge portal-card__icon-badge--primary">
              <Brain size={22} />
            </div>
            <div>
              <span className="portal-card__label">Cognitive Wellbeing</span>
              <h3 id="brain-game-shortcut-heading">Daily Brain Games</h3>
            </div>
          </div>

          <p className="brain-game-shortcut-desc">
            Gentle memory card matching and picture recognition to keep your mind refreshed and engaged today.
          </p>

          <div className="brain-game-callout">
            <Sparkles size={20} className="callout-sparkle" />
            <span>Ready for a quick 5-minute memory activity? No rush, play at your own comfortable pace.</span>
          </div>

          <button
            type="button"
            className="button button--primary button--huge-action"
            onClick={() => setActiveTab("games")}
          >
            <Brain size={22} /> Start Brain Game
          </button>

          <div className="portal-card__footer-link">
            <button type="button" className="text-button-link" onClick={() => setActiveTab("memories")}>
              Look through family memories instead <ArrowRight size={16} />
            </button>
          </div>
        </section>
      </div>

      {/* Today's Activities Section */}
      <section className="portal-card" aria-labelledby="today-activities-heading">
        <div className="portal-card__header-row">
          <div className="portal-card__icon-badge portal-card__icon-badge--secondary">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span className="portal-card__label">Daily Routine</span>
            <h3 id="today-activities-heading">Today&apos;s Planned Activities</h3>
          </div>
          <AudioInstructionButton
            textToSpeak="Here are your activities for today. Tap any circle when you finish an activity."
            label="Listen"
          />
        </div>

        <p className="section-instruction-hint">
          Tap any activity to mark it complete. Take your time—every small step is wonderful.
        </p>

        <ul className="activities-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`activity-item ${task.completed ? "activity-item--done" : "activity-item--pending"}`}
            >
              <button
                type="button"
                className="activity-checkbox-btn"
                onClick={() => toggleTask(task.id)}
                aria-label={task.completed ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`}
              >
                <div className={`checkbox-circle ${task.completed ? "checkbox-circle--checked" : ""}`}>
                  {task.completed && <CheckCircle2 size={22} className="check-icon" />}
                </div>
                <div className="activity-item__text-wrap">
                  <strong className="activity-item__title">{task.title}</strong>
                  <span className="activity-item__sub">
                    {task.timeCategory} &bull; {task.description}
                  </span>
                </div>
                <span className={`activity-status-tag ${task.completed ? "activity-status-tag--done" : ""}`}>
                  {task.completed ? "Completed" : "Tap when done"}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Hydration Quick Bar */}
        <div className="home-hydration-bar">
          <div className="hydration-icon-wrap">
            <Droplet size={20} />
          </div>
          <div className="hydration-info">
            <strong>Water Intake: {waterGlasses} glasses drank today</strong>
            <span>Drinking water keeps your mind refreshed.</span>
          </div>
          <button
            type="button"
            className="button button--portal button--small"
            onClick={() => setActiveTab("tasks")}
          >
            Track Water Intake
          </button>
        </div>
      </section>
    </div>
  )
}
