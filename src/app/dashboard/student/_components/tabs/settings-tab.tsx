// "use client";
// import { useState } from "react";
// import { User, School, Save } from "lucide-react";
//
// interface SettingsTabProps {
//   user: any;
// }
//
// export default function SettingsTab({ user }: SettingsTabProps) {
//   const [isLoading, setIsLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     name: user.name || '',
//     email: user.email || '',
//     studentId: user.studentId || '',
//     dateOfBirth: user.dateOfBirth ? user.dateOfBirth.toString().split('-')[0] : '',
//     gender: user.gender || '',
//     phoneNumber: user.phoneNumber || '',
//     emergencyContact: user.emergencyContact || '',
//     emergencyPhone: user.emergencyPhone || '',
//     institutionId: user.institutionId || '',
//   });
//
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };
//
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     
//     try {
//       const response = await fetch('/api/user/update', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });
//       
//       if (response.ok) {
//         alert('Profile updated successfully!');
//       } else {
//         alert('Error updating profile. Please try again.');
//       }
//     } catch {
//       alert('Error updating profile. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };
//
//   return (
//     <div className="max-w-4xl mx-auto">
//       <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
//         <div className="flex items-center space-x-3 mb-8">
//           <User className="w-8 h-8 text-blue-600" />
//           <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>
//         </div>
//
//         <form onSubmit={handleSubmit} className="space-y-8">
//           {/* Personal Information */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//               
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   disabled
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-gray-500"
//                 />
//               </div>
//
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Student ID</label>
//                 <input
//                   type="text"
//                   name="studentId"
//                   value={formData.studentId}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
//                 <input
//                   type="date"
//                   name="dateOfBirth"
//                   value={formData.dateOfBirth}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
//                 <select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="">Select gender</option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                   <option value="Other">Other</option>
//                   <option value="Prefer not to say">Prefer not to say</option>
//                 </select>
//               </div>
//
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
//                 <input
//                   type="tel"
//                   name="phoneNumber"
//                   value={formData.phoneNumber}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//             </div>
//           </div>
//
//           {/* Emergency Contact */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Contact Name</label>
//                 <input
//                   type="text"
//                   name="emergencyContact"
//                   value={formData.emergencyContact}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//               
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone</label>
//                 <input
//                   type="tel"
//                   name="emergencyPhone"
//                   value={formData.emergencyPhone}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//             </div>
//           </div>
//
//           {/* Institution */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">Institution</h3>
//             <div className="bg-blue-50 p-6 rounded-xl">
//               <div className="flex items-center space-x-3 mb-3">
//                 <School className="w-6 h-6 text-blue-600" />
//                 <h4 className="font-medium text-gray-900">
//                   {user.institution?.name || 'No institution selected'}
//                 </h4>
//               </div>
//               {user.institution ? (
//                 <div className="space-y-2">
//                   <p className="text-sm text-gray-600">
//                     <strong>Type:</strong> {user.institution.institutionType}
//                   </p>
//                   <p className="text-sm text-gray-600">
//                     <strong>Location:</strong> {user.institution.city}, {user.institution.state}
//                   </p>
//                   <p className="text-sm text-gray-600">
//                     <strong>Total Students:</strong> {user.institution.totalStudents}
//                   </p>
//                 </div>
//               ) : (
//                 <p className="text-sm text-gray-600">
//                 {"Contact your institution admin to get added to your university's Calmly platform."}
//                 </p>
//               )}
//             </div>
//           </div>
//
//           <div className="flex justify-end">
//             <button
//               type="submit"
//               disabled={isLoading}
//               className={`flex items-center space-x-2 px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
//                 isLoading
//                   ? "bg-gray-400 cursor-not-allowed text-white"
//                   : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl"
//               }`}
//             >
//               <Save className="w-5 h-5" />
//               <span>{isLoading ? "Saving..." : "Save Changes"}</span>
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect, useTransition } from "react";
import { User as UserIcon, Home, Loader2, CheckCircle, AlertTriangle } from "lucide-react";
import { User } from "next-auth";

// Define a type for the institution data we will fetch
interface Institution {
    id: string;
    name: string;
}

export default function SettingsTab({ user }: { user: any }) {
    const [isPending, startTransition] = useTransition();
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    // State for fetching and storing the list of institutions
    const [institutions, setInstitutions] = useState<Institution[]>([]);
    const [isLoadingInstitutions, setIsLoadingInstitutions] = useState(true);

    // Initialize form state with the data passed from the server
    const [formData, setFormData] = useState({
        name: user.name || "",
        email: user.email || "",
        studentId: user.studentId || "",
        dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : "",
        gender: user.gender || "",
        phoneNumber: user.phoneNumber || "",
        emergencyContact: user.emergencyContact || "",
        emergencyPhone: user.emergencyPhone || "",
        institutionId: user.institutionId || "", // This will be the user's current institution
    });

    // Fetch the list of all institutions when the component mounts
    useEffect(() => {
        // Only fetch if the user doesn't already have an institution
        if (!user.institution) {
            async function fetchInstitutions() {
                try {
                    const response = await fetch("/api/institutions");
                    if (!response.ok) throw new Error("Failed to fetch");
                    const data = await response.json();
                    setInstitutions(data);
                } catch (err) {
                    setMessage({ type: 'error', text: "Could not load institutions list." });
                } finally {
                    setIsLoadingInstitutions(false);
                }
            }
            fetchInstitutions();
        } else {
            setIsLoadingInstitutions(false);
        }
    }, [user.institution]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);
        startTransition(async () => {
            try {
                const response = await fetch('/api/user/update', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();
                if (!response.ok) throw new Error(result.error || "An unknown error occurred.");

                setMessage({ type: 'success', text: "Your profile has been updated successfully." });
            } catch (err: any) {
                setMessage({ type: 'error', text: err.message });
            }
        });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-8">
            {/* Header */}
            <div className="flex items-center space-x-3">
                <UserIcon className="w-6 h-6 text-gray-500" />
                <h2 className="text-2xl font-bold text-gray-800">Account Settings</h2>
            </div>
            {/* Personal Information Section */}
            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full input-style" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full input-style" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Student ID</label>
                        <input type="text" name="studentId" value={formData.studentId} onChange={handleChange} className="w-full input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Date of Birth</label>
                        <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="w-full input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Gender</label>
                        <select name="gender" value={formData.gender} onChange={handleChange} className="w-full input-style">
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
                        <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full input-style" />
                    </div>
                </div>
            </div>

            {/* Emergency Contact Section */}
            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Emergency Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Contact Name</label>
                        <input type="text" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} className="w-full input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Contact Phone</label>
                        <input type="tel" name="emergencyPhone" value={formData.emergencyPhone} onChange={handleChange} className="w-full input-style" />
                    </div>
                </div>
            </div>

            {/* Institution Section */}
            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Institution</h3>
                {user.institution ? (
                    // If user HAS an institution, show a disabled info box
                    <div className="bg-blue-50 p-4 rounded-lg flex items-center space-x-3">
                        <Home className="w-5 h-5 text-blue-600" />
                        <p className="text-sm text-blue-800">You are registered under: <span className="font-semibold">{user.institution.name}</span></p>
                    </div>
                ) : (
                    // If user DOES NOT have an institution, show the dropdown
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Select Your Institution *</label>
                        <select
                            name="institutionId"
                            value={formData.institutionId}
                            onChange={handleChange}
                            className="w-full input-style disabled:bg-gray-100"
                            required
                            disabled={isLoadingInstitutions}
                        >
                            <option value="" disabled>{isLoadingInstitutions ? "Loading..." : "Select your institution"}</option>
                            {institutions.map(inst => (
                                <option key={inst.id} value={inst.id}>{inst.name}</option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-2">Contact your institution admin to get added to your university's Calmly platform if you don't see it here.</p>
                    </div>
                )}
            </div>

            {/* Form Message (Success or Error) */}
            {message && (
                <div className={`flex items-center space-x-3 p-3 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                    }`}>
                    {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    <span>{message.text}</span>
                </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end pt-2 border-t border-gray-200">
                <button
                    type="submit"
                    disabled={isPending}
                    className="flex items-center justify-center bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isPending ? <Loader2 className="animate-spin w-5 h-5 mr-2" /> : null}
                    {isPending ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </form>
    );
}
