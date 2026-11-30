"use client"

import { useState } from "react"
import { ListChecks, CheckCircle2, Droplet, Plus, RotateCcw } from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"
import { AudioInstructionButton } from "../components/AudioInstructionButton"

export function DailyTasksTab() {
  const {
    tasks,
    toggleTask,
    completedTasksCount,
    waterGlasses,
    addWaterGlass,
    resetWaterGlasses,
  } = usePatientPortal()

  const [activeFilter, setActiveFilter] = useState<"all" | "pending" | "completed">("all")

  const filteredTasks = tasks.filter((t) => {
    if (activeFilter === "pending") return !t.completed
    if (activeFilter === "completed") return t.completed
    return true
  })

  const waterGoal = 6

  return (
    <div className="portal-content-wrap">
      {/* Daily Tasks Section */}
      <section className="portal-card" aria-labelledby="daily-tasks-heading">
        <div className="portal-card__header-row">
          <div className="portal-card__icon-badge portal-card__icon-badge--secondary">
            <ListChecks size={24} />
          </div>
          <div>
            <span className="portal-card__label">Everyday Wellbeing</span>
            <h2 id="daily-tasks-heading">Daily Routine Checklist</h2>
          </div>
          <AudioInstructionButton
            textToSpeak="Here are your daily routine tasks. When you finish a task, tap its circle to mark it completed."
            label="Listen to tasks"
          />
        </div>

        <p className="section-instruction-hint">
          Follow your everyday routine one step at a time. Tap any task to check it off.
        </p>

        {/* Filter Buttons */}
        <div className="medicine-filters-row" role="tablist" aria-label="Task filters">
          <button
            type="button"
            className={`filter-pill ${activeFilter === "all" ? "filter-pill--active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            All Tasks ({tasks.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === "pending" ? "filter-pill--active" : ""}`}
            onClick={() => setActiveFilter("pending")}
          >
            To Do ({tasks.filter((t) => !t.completed).length})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === "completed" ? "filter-pill--active" : ""}`}
            onClick={() => setActiveFilter("completed")}
          >
            Completed ({completedTasksCount})
          </button>
        </div>

        {/* Tasks List */}
        <ul className="activities-list activities-list--expanded">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className={`activity-item ${task.completed ? "activity-item--done" : "activity-item--pending"}`}
            >
              <button
                type="button"
                className="activity-checkbox-btn"
                onClick={() => toggleTask(task.id)}
                aria-label={task.completed ? `Mark ${task.title} as incomplete` : `Mark ${task.title} as completed`}
              >
                <div className={`checkbox-circle ${task.completed ? "checkbox-circle--checked" : ""}`}>
                  {task.completed && <CheckCircle2 size={24} className="check-icon" />}
                </div>
                <div className="activity-item__text-wrap">
                  <strong className="activity-item__title">{task.title}</strong>
                  <span className="activity-item__sub">
                    {task.timeCategory} &bull; {task.description}
                  </span>
                </div>
                <span className={`activity-status-tag ${task.completed ? "activity-status-tag--done" : ""}`}>
                  {task.completed ? "Done" : "Tap when done"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Hydration Tracker Card */}
      <section className="portal-card" aria-labelledby="water-tracker-heading">
        <div className="portal-card__header-row">
          <div className="portal-card__icon-badge portal-card__icon-badge--sage">
            <Droplet size={24} />
          </div>
          <div>
            <span className="portal-card__label">Healthy Hydration</span>
            <h3 id="water-tracker-heading">Daily Water Tracker</h3>
          </div>
          <AudioInstructionButton
            textToSpeak={`You have had ${waterGlasses} glasses of water today out of your goal of ${waterGoal}. Tap the button to log a glass of water.`}
            label="Listen"
          />
        </div>

        <p className="section-instruction-hint">
          Drinking enough water keeps you alert, refreshed, and energized throughout the day.
        </p>

        <div className="hydration-interactive-wrap">
          <div className="hydration-glasses-row">
            {Array.from({ length: waterGoal }).map((_, index) => {
              const isFilled = index < waterGlasses
              return (
                <div
                  key={index}
                  className={`water-glass-item ${isFilled ? "water-glass-item--filled" : "water-glass-item--empty"}`}
                >
                  <Droplet size={32} />
                  <span>Glass {index + 1}</span>
                </div>
              )
            })}
          </div>

          <div className="hydration-status-row">
            <div className="hydration-count-display">
              <strong>{waterGlasses} of {waterGoal} glasses</strong>
              <span>drank today</span>
            </div>

            <div className="hydration-action-buttons">
              <button
                type="button"
                className="button button--primary button--large-action"
                onClick={addWaterGlass}
                disabled={waterGlasses >= 8}
              >
                <Plus size={20} /> Drink a Glass of Water
              </button>
              {waterGlasses > 0 && (
                <button
                  type="button"
                  className="button button--portal button--small"
                  onClick={resetWaterGlasses}
                  title="Reset for tomorrow"
                >
                  <RotateCcw size={16} /> Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
