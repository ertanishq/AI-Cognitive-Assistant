import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { LoginRole } from "@/src/views/LoginPage"
import { PatientPortalView } from "@/src/views/PatientPortal/PatientPortalView"

type DashboardRouteProps = {
  params: Promise<{ role: string }>
}

const roleLabels: Record<LoginRole, string> = {
  user: "patient",
  caregiver: "caregiver",
  admin: "administrator",
}

function isLoginRole(role: string): role is LoginRole {
  return role === "user" || role === "caregiver" || role === "admin"
}

export const metadata: Metadata = {
  title: "MemoryCare Portal",
  robots: { index: false, follow: false },
}

export default async function DashboardRoute({ params }: DashboardRouteProps) {
  const { role } = await params

  if (!isLoginRole(role)) {
    notFound()
  }

  // If patient/user, show the dedicated Patient Portal
  if (role === "user") {
    return <PatientPortalView />
  }

  // Caregiver and Admin dashboards remain placeholder until their respective portals are built
  return (
    <main className="pending-access">
      <p className="eyebrow">Private portal</p>
      <h1>{roleLabels[role].charAt(0).toUpperCase() + roleLabels[role].slice(1)} Dashboard</h1>
      <p>Secure sign-in and role verification will be connected before dashboard features are enabled.</p>
      <Link className="button button--primary" href={`/login/${role}`}>
        Continue to {roleLabels[role]} sign in
      </Link>
      <Link className="text-link" href="/">Return to Daymark Care</Link>
    </main>
  )
}
