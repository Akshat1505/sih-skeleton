// src/components/admin/AdminDashboard.tsx
import { Users, ClipboardList, BookOpen, BarChart } from 'lucide-react';
import { StatCard } from "./StatCard";
import { AnalyticsOverview } from "./AnalyticsOverview";
import Link from 'next/link';

// Helper function with mock data calculated from the full datasets.
async function getAdminDashboardMetrics() {
  await new Promise(resolve => setTimeout(resolve, 500)); 
  return {
    // Calculated: 10 screenings have the date "2025-09-14"
    dailyScreenings: 10,
    // For the demo, we assume new users = screenings today.
    newUsersToday: 10, 
    // Calculated: 3 appointments have been created for today's screenings
    bookingsToday: 3, 
    // Calculated: 20 screenings in the full dataset have risk === 'Severe'
    highRiskFlags: 20, 
  };
}

export async function AdminDashboard() {
  const metrics = await getAdminDashboardMetrics();

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <Link href="/admin/results" className="transition-transform hover:scale-[1.02]">
          <StatCard 
            title="Daily Screenings" 
            value={metrics.dailyScreenings.toString()} 
            icon={ClipboardList}
            description="View all screening results"
          />
        </Link>
        
        <StatCard 
          title="New Sign-ups" 
          value={metrics.newUsersToday.toString()} 
          icon={Users}
          description="Total users who joined today"
        />
        
        <Link href="/admin/appointments" className="transition-transform hover:scale-[1.02]">
          <StatCard 
            title="Appointments Booked" 
            value={metrics.bookingsToday.toString()} 
            icon={BookOpen}
            description="View and manage appointments"
          />
        </Link>
        
        <Link href="/admin/high-risk" className="transition-transform hover:scale-[1.02]">
          <StatCard 
            title="High-Risk Flags" 
            value={metrics.highRiskFlags.toString()} 
            icon={BarChart}
            description="View high-risk cases"
          />
        </Link>

      </div>
      <AnalyticsOverview /> 
    </section>
  );
}