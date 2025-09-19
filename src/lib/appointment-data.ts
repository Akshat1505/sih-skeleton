// src/lib/appointment-data.ts

export type AppointmentStatus = 'Pending' | 'Approved' | 'On Hold' | 'Completed';

export interface Appointment {
  id: string;
  anonymizedUserId: string;
  counselorName: string;
  date: string;
  time: string;
  status: AppointmentStatus;
}

// MOCK DATA: A list of appointments that have been booked by users from the screening list.
export const mockAppointments: Appointment[] = [
  {"id":"appt_001","anonymizedUserId":"usr_i9j0k1l2","counselorName":"Dr. Anya Sharma","date":"2025-09-15","time":"09:00 AM","status":"Pending"},
  {"id":"appt_002","anonymizedUserId":"usr_u1v2w3x4","counselorName":"Rohan Verma","date":"2025-09-15","time":"10:00 AM","status":"Pending"},
  {"id":"appt_003","anonymizedUserId":"usr_g3h4i5j6","counselorName":"Dr. Anya Sharma","date":"2025-09-15","time":"11:00 AM","status":"Approved"},
  {"id":"appt_004","anonymizedUserId":"usr_w9x0y1z2","counselorName":"Rohan Verma","date":"2025-09-16","time":"02:00 PM","status":"Pending"},
  {"id":"appt_005","anonymizedUserId":"usr_m5n6o7p8","counselorName":"Dr. Anya Sharma","date":"2025-09-16","time":"03:00 PM","status":"On Hold"},
  {"id":"appt_006","anonymizedUserId":"usr_g5h6i7j8","counselorName":"Rohan Verma","date":"2025-09-17","time":"09:00 AM","status":"Completed"},
  {"id":"appt_007","anonymizedUserId":"usr_w1x2y3z4","counselorName":"Dr. Anya Sharma","date":"2025-09-17","time":"10:00 AM","status":"Pending"},
  {"id":"appt_008","anonymizedUserId":"usr_i3j4k5l6","counselorName":"Rohan Verma","date":"2025-09-18","time":"11:00 AM","status":"Approved"},
  {"id":"appt_009","anonymizedUserId":"usr_y9z0a1b2","counselorName":"Dr. Anya Sharma","date":"2025-09-18","time":"02:00 PM","status":"Pending"},
  {"id":"appt_010","anonymizedUserId":"usr_o5p6q7r8","counselorName":"Rohan Verma","date":"2025-09-19","time":"01:00 PM","status":"On Hold"},
  {"id":"appt_011","anonymizedUserId":"usr_e1f2g3h4","counselorName":"Dr. Anya Sharma","date":"2025-09-19","time":"03:00 PM","status":"Completed"},
  {"id":"appt_012","anonymizedUserId":"usr_y1z2a3b4","counselorName":"Rohan Verma","date":"2025-09-22","time":"09:00 AM","status":"Pending"},
  {"id":"appt_013","anonymizedUserId":"usr_o7p8q9r0","counselorName":"Dr. Anya Sharma","date":"2025-09-22","time":"11:30 AM","status":"Approved"},
  {"id":"appt_014","anonymizedUserId":"usr_a9b0c1d2","counselorName":"Rohan Verma","date":"2025-09-23","time":"10:00 AM","status":"Pending"},
  {"id":"appt_015","anonymizedUserId":"usr_q5r6s7t8","counselorName":"Dr. Anya Sharma","date":"2025-09-23","time":"11:00 AM","status":"On Hold"},
  {"id":"appt_016","anonymizedUserId":"usr_g1h2i3j4","counselorName":"Rohan Verma","date":"2025-09-24","time":"02:00 PM","status":"Completed"},
  {"id":"appt_017","anonymizedUserId":"usr_w7x8y9z0","counselorName":"Dr. Anya Sharma","date":"2025-09-24","time":"03:00 PM","status":"Pending"},
  {"id":"appt_018","anonymizedUserId":"usr_q7r9s1t3","counselorName":"Rohan Verma","date":"2025-09-25","time":"09:00 AM","status":"Approved"},
  {"id":"appt_019","anonymizedUserId":"usr_c9d1e3f5","counselorName":"Dr. Anya Sharma","date":"2025-09-25","time":"10:00 AM","status":"Pending"},
  {"id":"appt_020","anonymizedUserId":"usr_s5t7u9v1","counselorName":"Rohan Verma","date":"2025-09-26","time":"11:00 AM","status":"On Hold"},
  {"id":"appt_021","anonymizedUserId":"usr_i1j3k5l7","counselorName":"Dr. Anya Sharma","date":"2025-09-26","time":"02:00 PM","status":"Completed"},
  {"id":"appt_022","anonymizedUserId":"usr_y7z9a1b3","counselorName":"Rohan Verma","date":"2025-09-29","time":"01:00 PM","status":"Pending"},
  {"id":"appt_023","anonymizedUserId":"usr_k9l1m3n5","counselorName":"Dr. Anya Sharma","date":"2025-09-29","time":"03:00 PM","status":"Approved"},
  {"id":"appt_024","anonymizedUserId":"usr_e9f1g3h5","counselorName":"Rohan Verma","date":"2025-09-30","time":"09:00 AM","status":"Pending"},
  {"id":"appt_025","anonymizedUserId":"usr_m7n9o1p3","counselorName":"Dr. Anya Sharma","date":"2025-09-30","time":"10:00 AM","status":"On Hold"},
  {"id":"appt_026","anonymizedUserId":"usr_e5f6g7h8","counselorName":"Rohan Verma","date":"2025-10-01","time":"11:00 AM","status":"Pending"},
  {"id":"appt_027","anonymizedUserId":"usr_q7r8s9t0","counselorName":"Dr. Anya Sharma","date":"2025-10-01","time":"02:00 PM","status":"Approved"},
  {"id":"appt_028","anonymizedUserId":"usr_s5t6u7v8","counselorName":"Rohan Verma","date":"2025-10-02","time":"01:00 PM","status":"Pending"},
  {"id":"appt_029","anonymizedUserId":"usr_e7f8g9h0","counselorName":"Dr. Anya Sharma","date":"2025-10-02","time":"03:00 PM","status":"Completed"},
  {"id":"appt_030","anonymizedUserId":"usr_q9r0s1t2","counselorName":"Rohan Verma","date":"2025-10-03","time":"09:00 AM","status":"Pending"}
];