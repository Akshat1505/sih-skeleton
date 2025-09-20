"use client";

import { useState, useTransition } from "react";
import { UserPlus, Trash2, X, Loader2, Stethoscope } from "lucide-react";
import { addTherapist, deleteTherapist } from "../actions/therapistActions";

// This component receives the full institution object, which includes the therapists list.
export default function TherapistsTab({ institution }: { institution: any }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", specialty: "" });

  const handleAddTherapist = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const specialties = formData.specialty.split(',').map(s => s.trim()).filter(Boolean);
      
      const result = await addTherapist({
        name: formData.name,
        email: formData.email,
        specialty: specialties,
        institutionId: institution.id,
      });

      if (result.success) {
        setIsModalOpen(false);
        setFormData({ name: "", email: "", specialty: "" }); // Reset form
      } else {
        setError(result.message || "An error occurred.");
      }
    });
  };

  const handleDelete = (therapistId: string) => {
    if (confirm("Are you sure you want to delete this therapist? This action cannot be undone.")) {
        startTransition(async () => {
            await deleteTherapist(therapistId, institution.id);
        });
    }
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Manage Therapists</h2>
          <p className="text-gray-500">Add, view, or remove therapists from your institution.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          <UserPlus className="w-5 h-5" />
          <span>Add Therapist</span>
        </button>
      </div>

      {/* Therapists List */}
      <div className="space-y-4">
        {institution.therapists.length > 0 ? (
          institution.therapists.map((therapist: any) => (
            <div key={therapist.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Stethoscope className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{therapist.name}</p>
                  <p className="text-sm text-gray-500">{therapist.email}</p>
                  <p className="text-xs text-gray-400 mt-1">{therapist.specialty.join(', ')}</p>
                </div>
              </div>
              <button
                onClick={() => handleDelete(therapist.id)}
                disabled={isPending}
                className="text-gray-400 hover:text-red-500 p-2 rounded-full transition disabled:opacity-50"
                aria-label="Delete therapist"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-500">No therapists have been added yet.</p>
          </div>
        )}
      </div>

      {/* Add Therapist Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md m-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Add New Therapist</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddTherapist} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Specialties</label>
                <input
                  type="text"
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., CBT, Anxiety, Trauma"
                />
                 <p className="text-xs text-gray-400 mt-1">Separate specialties with a comma.</p>
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={isPending}
                  className="flex items-center justify-center bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
                >
                  {isPending ? <Loader2 className="animate-spin w-5 h-5 mr-2" /> : null}
                  {isPending ? "Adding..." : "Add Therapist"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
