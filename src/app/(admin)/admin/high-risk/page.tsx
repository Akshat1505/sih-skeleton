// src/app/(admin)/admin/high-risk/page.tsx
import { HighRiskTable } from "@/components/admin/HighRiskTable";

export default function AdminHighRiskPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">High-Risk Cases</h2>
            <p className="text-gray-600 mb-6">
                This is a prioritized list of students whose screening results are in the 'Severe' category.
                Immediate follow-up is recommended.
            </p>
            <HighRiskTable />
        </div>
    );
}