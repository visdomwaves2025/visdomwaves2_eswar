import { MainLayout } from "@/components/layout/main-layout"
import { StudentDashboard } from "@/components/dashboard/student-dashboard"

export default function UserPanelHomePage() {
  return (
    <MainLayout>
      <StudentDashboard />
    </MainLayout>
  )
}
