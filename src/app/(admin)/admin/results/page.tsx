// src/app/(admin)/admin/results/page.tsx
import { StudentResultsTable } from "@/components/admin/StudentResultsTable";

export default function AdminResultsPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Individual Screening Results</h2>
            <p className="text-gray-600 mb-6">
                This table shows results from all users. All user data is anonymized to protect privacy.
            </p>
            <StudentResultsTable />
        </div>
    )
}