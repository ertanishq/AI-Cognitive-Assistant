"use client"

import {
  Home,
  Brain,
  Pill,
  ListChecks,
  Heart,
  BarChart2,
  User,
  Phone,
  Leaf,
  X,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { usePatientPortal } from "@/src/context/PatientPortalContext"
import type { PatientPortalTab } from "@/src/types/patientPortal"

interface NavItem {
  id: PatientPortalTab
  label: string
  icon: typeof Home
  badgeCount?: number
}

export function PatientSidebar() {
  const {
    activeTab,
    setActiveTab,
    profile,
    tasks,
    medicines,
    setIsCaregiverModalOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = usePatientPortal()

  const pendingTasksCount = tasks.filter((t) => !t.completed).length
  const dueMedsCount = medicines.filter((m) => m.status === "due").length

  const navItems: NavItem[] = [
    { id: "home", label: "Home (My Day)", icon: Home },
    { id: "games", label: "Brain Games", icon: Brain },
    {
      id: "medicines",
      label: "Medicines",
      icon: Pill,
      badgeCount: dueMedsCount > 0 ? dueMedsCount : undefined,
    },
    {
      id: "tasks",
      label: "Daily Tasks",
      icon: ListChecks,
      badgeCount: pendingTasksCount > 0 ? pendingTasksCount : undefined,
    },
    { id: "memories", label: "My Memories", icon: Heart },
    { id: "progress", label: "My Progress", icon: BarChart2 },
    { id: "profile", label: "My Profile", icon: User },
  ]

  function handleSelectTab(tab: PatientPortalTab) {
    setActiveTab(tab)
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          className="patient-sidebar-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`patient-sidebar ${isMobileMenuOpen ? "patient-sidebar--open" : ""}`} aria-label="Patient Portal Navigation">
        <div className="patient-sidebar__top">
          <Link href="/" className="patient-sidebar__brand" aria-label="Daymark Care Home">
            <span className="patient-sidebar__logo-mark">
              <Leaf size={20} strokeWidth={2.4} />
            </span>
            <span className="patient-sidebar__brand-name">
              daymark<span>care</span>
            </span>
          </Link>

          {/* Close drawer button on mobile */}
          <button
            type="button"
            className="patient-sidebar__close-btn"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Patient Welcome Chip */}
        <div className="patient-sidebar__user-badge">
          <span className="patient-avatar-letter">{profile.preferredName.charAt(0)}</span>
          <div className="patient-user-info">
            <span className="patient-welcome-sub">Welcome back,</span>
            <strong className="patient-user-name">{profile.preferredName}</strong>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="patient-sidebar__nav">
          <ul className="patient-sidebar__menu">
            {navItems.map((item) => {
              const IconComp = item.icon
              const isActive = activeTab === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`patient-nav-item ${isActive ? "patient-nav-item--active" : ""}`}
                    onClick={() => handleSelectTab(item.id)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className="patient-nav-item__icon">
                      <IconComp size={22} strokeWidth={isActive ? 2.3 : 1.9} />
                    </span>
                    <span className="patient-nav-item__label">{item.label}</span>
                    {item.badgeCount !== undefined && (
                      <span className="patient-nav-item__badge" aria-label={`${item.badgeCount} items`}>
                        {item.badgeCount}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Contact Caregiver Action Box at Bottom of Sidebar */}
        <div className="patient-sidebar__footer">
          <div className="patient-caregiver-widget">
            <div className="caregiver-widget-header">
              <span className="caregiver-widget-label">Your Caregiver</span>
              <strong className="caregiver-widget-name">{profile.caregiver.name.split(" ")[0]}</strong>
            </div>
            <button
              type="button"
              className="button button--caregiver-call"
              onClick={() => {
                setIsCaregiverModalOpen(true)
                setIsMobileMenuOpen(false)
              }}
            >
              <Phone size={18} /> Contact Caregiver
            </button>
          </div>

          <Link href="/" className="patient-sidebar__exit-link">
            <LogOut size={16} /> Exit to Homepage
          </Link>
        </div>
      </aside>
    </>
  )
}
