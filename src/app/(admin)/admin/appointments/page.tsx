// src/app/(admin)/admin/appointments/page.tsx
import { AppointmentManager } from "@/components/admin/AppointmentManager";

export default function AdminAppointmentsPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Manage Appointments</h2>
            <p className="text-gray-600 mb-6">
                Review, approve, or reschedule all pending student appointments from this dashboard.
            </p>
            <AppointmentManager />
        </div>
    );
}