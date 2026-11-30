"use client";

import React from "react";
import {
  PatientPortalProvider,
  usePatientPortal,
} from "@/src/context/PatientPortalContext";
import { PatientSidebar } from "./PatientSidebar";
import { PatientHeader } from "./PatientHeader";
import { CaregiverContactModal } from "./components/CaregiverContactModal";
import { HomeTab } from "./tabs/HomeTab";
import { BrainGamesTab } from "./tabs/BrainGamesTab";
import { MedicinesTab } from "./tabs/MedicinesTab";
import { DailyTasksTab } from "./tabs/DailyTasksTab";
import { MemoriesTab } from "./tabs/MemoriesTab";
import { ProgressTab } from "./tabs/ProgressTab";
import { ProfileTab } from "./tabs/ProfileTab";

const PatientPortalContent: React.FC = () => {
  const { activeTab, textSize } = usePatientPortal();

  const getTextSizeClass = () => {
    switch (textSize) {
      case "larger":
        return "text-size-larger";
      case "extra-large":
        return "text-size-extra-large";
      case "standard":
      default:
        return "text-size-standard";
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case "home":
        return <HomeTab />;
      case "games":
        return <BrainGamesTab />;
      case "medicines":
        return <MedicinesTab />;
      case "tasks":
        return <DailyTasksTab />;
      case "memories":
        return <MemoriesTab />;
      case "progress":
        return <ProgressTab />;
      case "profile":
        return <ProfileTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div
      className={`patient-portal-layout ${getTextSizeClass()}`}
    >
      {/* Vertical Navigation Sidebar */}
      <PatientSidebar />

      {/* Main Content Area */}
      <div className="patient-portal-main">
        {/* Top Header */}
        <PatientHeader />

        {/* Tab View Container */}
        <main className="patient-portal-content">
          {renderActiveTab()}
        </main>
      </div>

      {/* Caregiver Quick Contact Modal */}
      <CaregiverContactModal />
    </div>
  );
};

export const PatientPortalView: React.FC = () => {
  return (
    <PatientPortalProvider>
      <PatientPortalContent />
    </PatientPortalProvider>
  );
};
