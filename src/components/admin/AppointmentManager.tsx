// src/components/admin/AppointmentManager.tsx
"use client";

import { useState } from 'react';
import { mockAppointments, Appointment, AppointmentStatus } from '@/lib/appointment-data';
import { cn } from '@/lib/utils';

const statusStyles: Record<AppointmentStatus, string> = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Approved: 'bg-green-100 text-green-800',
  'On Hold': 'bg-blue-100 text-blue-800',
  Completed: 'bg-gray-200 text-gray-800',
};

export function AppointmentManager() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  const handleUpdateStatus = (id: string, newStatus: AppointmentStatus) => {
    setAppointments(currentAppointments =>
      currentAppointments.map(appt =>
        appt.id === id ? { ...appt, status: newStatus } : appt
      )
    );
  };

  const handleReschedule = (id: string) => {
    alert(`Reschedule requested for appointment ID: ${id}. This would open a calendar modal.`);
  };

  return (
    <div className="bg-white rounded-lg border overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Counselor</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {appointments.map((appt) => (
            <tr key={appt.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">{appt.anonymizedUserId}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{appt.counselorName}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{appt.date} at {appt.time}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[appt.status]}`}>
                  {appt.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                {/* --- THIS LOGIC BLOCK HAS BEEN UPDATED --- */}

                {/* Actions for 'Pending' status */}
                {appt.status === 'Pending' && (
                  <>
                    <button onClick={() => handleUpdateStatus(appt.id, 'Approved')} className="text-green-600 hover:text-green-900">Approve</button>
                    <button onClick={() => handleUpdateStatus(appt.id, 'On Hold')} className="text-blue-600 hover:text-blue-900">Hold</button>
                    <button onClick={() => handleReschedule(appt.id)} className="text-yellow-600 hover:text-yellow-900">Reschedule</button>
                  </>
                )}

                {/* Actions for 'On Hold' status */}
                {appt.status === 'On Hold' && (
                  <>
                    <button onClick={() => handleUpdateStatus(appt.id, 'Approved')} className="text-green-600 hover:text-green-900">Approve</button>
                    <button onClick={() => handleReschedule(appt.id)} className="text-yellow-600 hover:text-yellow-900">Reschedule</button>
                  </>
                )}

                {/* NEW: Actions for 'Approved' status */}
                {appt.status === 'Approved' && (
                  <>
                    <button onClick={() => handleUpdateStatus(appt.id, 'On Hold')} className="text-blue-600 hover:text-blue-900">Hold</button>
                    <button onClick={() => handleReschedule(appt.id)} className="text-yellow-600 hover:text-yellow-900">Reschedule</button>
                    <button onClick={() => handleUpdateStatus(appt.id, 'Completed')} className="text-gray-500 hover:text-gray-800">Complete</button>
                  </>
                )}
                {/* No actions are shown for 'Completed' appointments */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}