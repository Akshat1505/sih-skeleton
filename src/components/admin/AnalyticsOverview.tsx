// src/components/admin/AnalyticsOverview.tsx
"use client";

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// MOCK DATA: In a real app, this would be fetched from your database.
const riskDistributionData = [
  { name: 'Minimal', count: 85 },
  { name: 'Mild', count: 65 },
  { name: 'Moderate', count: 45 },
  { name: 'Severe', count: 15 },
];

const screeningsOverTimeData = [
  { date: 'Sep 08', count: 90 },
  { date: 'Sep 09', count: 110 },
  { date: 'Sep 10', count: 105 },
  { date: 'Sep 11', count: 130 },
  { date: 'Sep 12', count: 125 },
  { date: 'Sep 13', count: 145 },
  { date: 'Sep 14', count: 125 },
];

export function AnalyticsOverview() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            {/* Risk Distribution Chart */}
            <div className="bg-white p-6 rounded-lg border h-80">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={riskDistributionData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="name" width={80} />
                        <Tooltip cursor={{ fill: 'rgba(243, 244, 246, 0.5)' }} />
                        <Legend />
                        <Bar dataKey="count" fill="#111827" name="Number of Students" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Screenings Over Time Chart */}
            <div className="bg-white p-6 rounded-lg border h-80">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Screenings (Last 7 Days)</h3>
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={screeningsOverTimeData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="count" stroke="#111827" strokeWidth={2} name="Screenings Completed" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}