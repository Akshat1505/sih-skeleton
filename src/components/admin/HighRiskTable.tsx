// src/components/admin/HighRiskTable.tsx
"use client";

// This table uses the same comprehensive mock data as the main results table.
const mockResults = [
  {"id":"usr_a1b2c3d4","phq9":5,"gad7":4,"risk":"Mild","date":"2025-09-14"},
  {"id":"usr_e5f6g7h8","phq9":12,"gad7":9,"risk":"Moderate","date":"2025-09-14"},
  {"id":"usr_i9j0k1l2","phq9":22,"gad7":18,"risk":"Severe","date":"2025-09-14"},
  {"id":"usr_m3n4o5p6","phq9":2,"gad7":1,"risk":"Minimal","date":"2025-09-14"},
  {"id":"usr_q7r8s9t0","phq9":8,"gad7":11,"risk":"Moderate","date":"2025-09-14"},
  {"id":"usr_u1v2w3x4","phq9":16,"gad7":14,"risk":"Severe","date":"2025-09-14"},
  {"id":"usr_y5z6a7b8","phq9":4,"gad7":6,"risk":"Mild","date":"2025-09-14"},
  {"id":"usr_c9d0e1f2","phq9":10,"gad7":8,"risk":"Moderate","date":"2025-09-14"},
  {"id":"usr_g3h4i5j6","phq9":19,"gad7":16,"risk":"Severe","date":"2025-09-14"},
  {"id":"usr_k7l8m9n0","phq9":6,"gad7":3,"risk":"Mild","date":"2025-09-14"},
  {"id":"usr_o1p2q3r4","phq9":1,"gad7":0,"risk":"Minimal","date":"2025-09-13"},
  {"id":"usr_s5t6u7v8","phq9":14,"gad7":13,"risk":"Moderate","date":"2025-09-13"},
  {"id":"usr_w9x0y1z2","phq9":25,"gad7":20,"risk":"Severe","date":"2025-09-13"},
  {"id":"usr_a3b4c5d6","phq9":7,"gad7":5,"risk":"Mild","date":"2025-09-13"},
  {"id":"usr_e7f8g9h0","phq9":11,"gad7":10,"risk":"Moderate","date":"2025-09-13"},
  {"id":"usr_i1j2k3l4","phq9":3,"gad7":2,"risk":"Minimal","date":"2025-09-13"},
  {"id":"usr_m5n6o7p8","phq9":20,"gad7":17,"risk":"Severe","date":"2025-09-13"},
  {"id":"usr_q9r0s1t2","phq9":9,"gad7":7,"risk":"Moderate","date":"2025-09-13"},
  {"id":"usr_u3v4w5x6","phq9":5,"gad7":4,"risk":"Mild","date":"2025-09-13"},
  {"id":"usr_y7z8a9b0","phq9":13,"gad7":12,"risk":"Moderate","date":"2025-09-13"},
  {"id":"usr_c1d2e3f4","phq9":2,"gad7":1,"risk":"Minimal","date":"2025-09-12"},
  {"id":"usr_g5h6i7j8","phq9":18,"gad7":15,"risk":"Severe","date":"2025-09-12"},
  {"id":"usr_k9l0m1n2","phq9":8,"gad7":6,"risk":"Moderate","date":"2025-09-12"},
  {"id":"usr_o3p4q5r6","phq9":4,"gad7":3,"risk":"Minimal","date":"2025-09-12"},
  {"id":"usr_s7t8u9v0","phq9":11,"gad7":9,"risk":"Moderate","date":"2025-09-12"},
  {"id":"usr_w1x2y3z4","phq9":23,"gad7":19,"risk":"Severe","date":"2025-09-12"},
  {"id":"usr_a5b6c7d8","phq9":6,"gad7":5,"risk":"Mild","date":"2025-09-12"},
  {"id":"usr_e9f0g1h2","phq9":1,"gad7":2,"risk":"Minimal","date":"2025-09-12"},
  {"id":"usr_i3j4k5l6","phq9":15,"gad7":14,"risk":"Severe","date":"2025-09-12"},
  {"id":"usr_m7n8o9p0","phq9":10,"gad7":7,"risk":"Moderate","date":"2025-09-12"},
  {"id":"usr_q1r2s3t4","phq9":3,"gad7":4,"risk":"Minimal","date":"2025-09-11"},
  {"id":"usr_u5v6w7x8","phq9":12,"gad7":11,"risk":"Moderate","date":"2025-09-11"},
  {"id":"usr_y9z0a1b2","phq9":21,"gad7":18,"risk":"Severe","date":"2025-09-11"},
  {"id":"usr_c3d4e5f6","phq9":5,"gad7":6,"risk":"Mild","date":"2025-09-11"},
  {"id":"usr_g7h8i9j0","phq9":9,"gad7":8,"risk":"Moderate","date":"2025-09-11"},
  {"id":"usr_k1l2m3n4","phq9":2,"gad7":0,"risk":"Minimal","date":"2025-09-11"},
  {"id":"usr_o5p6q7r8","phq9":17,"gad7":15,"risk":"Severe","date":"2025-09-11"},
  {"id":"usr_s9t0u1v2","phq9":7,"gad7":4,"risk":"Mild","date":"2025-09-11"},
  {"id":"usr_w3x4y5z6","phq9":13,"gad7":10,"risk":"Moderate","date":"2025-09-11"},
  {"id":"usr_a7b8c9d0","phq9":4,"gad7":2,"risk":"Minimal","date":"2025-09-11"},
  {"id":"usr_e1f2g3h4","phq9":24,"gad7":21,"risk":"Severe","date":"2025-09-10"},
  {"id":"usr_i5j6k7l8","phq9":8,"gad7":7,"risk":"Moderate","date":"2025-09-10"},
  {"id":"usr_m9n0o1p2","phq9":6,"gad7":5,"risk":"Mild","date":"2025-09-10"},
  {"id":"usr_q3r4s5t6","phq9":1,"gad7":1,"risk":"Minimal","date":"2025-09-10"},
  {"id":"usr_u7v8w9x0","phq9":11,"gad7":12,"risk":"Moderate","date":"2025-09-10"},
  {"id":"usr_y1z2a3b4","phq9":20,"gad7":16,"risk":"Severe","date":"2025-09-10"},
  {"id":"usr_c5d6e7f8","phq9":4,"gad7":3,"risk":"Minimal","date":"2025-09-10"},
  {"id":"usr_g9h0i1j2","phq9":14,"gad7":11,"risk":"Moderate","date":"2025-09-10"},
  {"id":"usr_k3l4m5n6","phq9":7,"gad7":6,"risk":"Mild","date":"2025-09-10"},
  {"id":"usr_o7p8q9r0","phq9":16,"gad7":13,"risk":"Severe","date":"2025-09-10"},
  {"id":"usr_s1t2u3v4","phq9":3,"gad7":2,"risk":"Minimal","date":"2025-09-09"},
  {"id":"usr_w5x6y7z8","phq9":10,"gad7":9,"risk":"Moderate","date":"2025-09-09"},
  {"id":"usr_a9b0c1d2","phq9":22,"gad7":19,"risk":"Severe","date":"2025-09-09"},
  {"id":"usr_e3f4g5h6","phq9":5,"gad7":4,"risk":"Mild","date":"2025-09-09"},
  {"id":"usr_i7j8k9l0","phq9":9,"gad7":11,"risk":"Moderate","date":"2025-09-09"},
  {"id":"usr_m1n2o3p4","phq9":2,"gad7":1,"risk":"Minimal","date":"2025-09-09"},
  {"id":"usr_q5r6s7t8","phq9":18,"gad7":16,"risk":"Severe","date":"2025-09-09"},
  {"id":"usr_u9v0w1x2","phq9":6,"gad7":5,"risk":"Mild","date":"2025-09-09"},
  {"id":"usr_y3z4a5b6","phq9":12,"gad7":8,"risk":"Moderate","date":"2025-09-09"},
  {"id":"usr_c7d8e9f0","phq9":4,"gad7":3,"risk":"Minimal","date":"2025-09-09"},
  {"id":"usr_g1h2i3j4","phq9":21,"gad7":17,"risk":"Severe","date":"2025-09-08"},
  {"id":"usr_k5l6m7n8","phq9":7,"gad7":6,"risk":"Mild","date":"2025-09-08"},
  {"id":"usr_o9p0q1r2","phq9":11,"gad7":10,"risk":"Moderate","date":"2025-09-08"},
  {"id":"usr_s3t4u5v6","phq9":3,"gad7":2,"risk":"Minimal","date":"2025-09-08"},
  {"id":"usr_w7x8y9z0","phq9":15,"gad7":13,"risk":"Severe","date":"2025-09-08"},
  {"id":"usr_a1b3c5d7","phq9":9,"gad7":7,"risk":"Moderate","date":"2025-09-08"},
  {"id":"usr_e5f7g9h1","phq9":5,"gad7":4,"risk":"Mild","date":"2025-09-08"},
  {"id":"usr_i9j1k3l5","phq9":1,"gad7":0,"risk":"Minimal","date":"2025-09-08"},
  {"id":"usr_m3n5o7p9","phq9":14,"gad7":12,"risk":"Moderate","date":"2025-09-08"},
  {"id":"usr_q7r9s1t3","phq9":23,"gad7":20,"risk":"Severe","date":"2025-09-08"},
  {"id":"usr_u1v3w5x7","phq9":8,"gad7":5,"risk":"Moderate","date":"2025-09-07"},
  {"id":"usr_y5z7a9b1","phq9":4,"gad7":3,"risk":"Minimal","date":"2025-09-07"},
  {"id":"usr_c9d1e3f5","phq9":19,"gad7":16,"risk":"Severe","date":"2025-09-07"},
  {"id":"usr_g3h5i7j9","phq9":6,"gad7":6,"risk":"Mild","date":"2025-09-07"},
  {"id":"usr_k7l9m1n3","phq9":10,"gad7":8,"risk":"Moderate","date":"2025-09-07"},
  {"id":"usr_o1p3q5r7","phq9":2,"gad7":1,"risk":"Minimal","date":"2025-09-07"},
  {"id":"usr_s5t7u9v1","phq9":16,"gad7":14,"risk":"Severe","date":"2025-09-07"},
  {"id":"usr_w9x1y3z5","phq9":7,"gad7":5,"risk":"Mild","date":"2025-09-07"},
  {"id":"usr_a3b5c7d9","phq9":12,"gad7":11,"risk":"Moderate","date":"2025-09-07"},
  {"id":"usr_e7f9g1h3","phq9":3,"gad7":2,"risk":"Minimal","date":"2025-09-07"},
  {"id":"usr_i1j3k5l7","phq9":21,"gad7":18,"risk":"Severe","date":"2025-09-06"},
  {"id":"usr_m5n7o9p1","phq9":8,"gad7":7,"risk":"Moderate","date":"2025-09-06"},
  {"id":"usr_q9r1s3t5","phq9":4,"gad7":4,"risk":"Minimal","date":"2025-09-06"},
  {"id":"usr_u3v5w7x9","phq9":11,"gad7":9,"risk":"Moderate","date":"2025-09-06"},
  {"id":"usr_y7z9a1b3","phq9":24,"gad7":20,"risk":"Severe","date":"2025-09-06"},
  {"id":"usr_c1d3e5f7","phq9":6,"gad7":5,"risk":"Mild","date":"2025-09-06"},
  {"id":"usr_g5h7i9j1","phq9":1,"gad7":0,"risk":"Minimal","date":"2025-09-06"},
  {"id":"usr_k9l1m3n5","phq9":15,"gad7":13,"risk":"Severe","date":"2025-09-06"},
  {"id":"usr_o3p5q7r9","phq9":10,"gad7":8,"risk":"Moderate","date":"2025-09-06"},
  {"id":"usr_s7t9u1v3","phq9":5,"gad7":3,"risk":"Mild","date":"2025-09-06"},
  {"id":"usr_w1x3y5z7","phq9":13,"gad7":12,"risk":"Moderate","date":"2025-09-06"},
  {"id":"usr_a5b7c9d1","phq9":2,"gad7":1,"risk":"Minimal","date":"2025-09-06"},
  {"id":"usr_e9f1g3h5","phq9":17,"gad7":15,"risk":"Severe","date":"2025-09-06"},
  {"id":"usr_i3j5k7l9","phq9":9,"gad7":6,"risk":"Moderate","date":"2025-09-06"},
  {"id":"usr_m7n9o1p3","phq9":20,"gad7":17,"risk":"Severe","date":"2025-09-06"}
];

// The actual component logic remains the same.
// Filter for only high-risk students
const highRiskStudents = mockResults.filter(student => student.risk === 'Severe');

export function HighRiskTable() {
    
    const handleUrgentBooking = (userId: string) => {
        alert(`Initiating urgent appointment booking for user: ${userId}.\nThis would open a priority booking interface.`);
    };

    return (
        <div className="bg-white rounded-lg border overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anonymized User ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PHQ-9</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">GAD-7</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Taken</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {highRiskStudents.map(student => (
                        <tr key={student.id} className="bg-red-50 hover:bg-red-100">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">{student.id}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-red-800">{student.phq9}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-red-800">{student.gad7}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                  onClick={() => handleUrgentBooking(student.id)}
                                  className="bg-red-600 text-white text-xs font-semibold py-1 px-3 rounded-full hover:bg-red-700"
                                >
                                    Book Urgent Appointment
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}