"use client";

import { useState, useTransition } from "react";
import { updateInstitutionSettings } from "../actions/settingsActions";
import { Loader2, CheckCircle, AlertTriangle } from "lucide-react";

// This component receives the full institution object.
export default function SettingsTab({ institution }: { institution: any }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Initialize form state with the data passed from the server
  const [formData, setFormData] = useState({
    name: institution.name || "",
    email: institution.email || "",
    hodName: institution.hodName || "",
    hodEmail: institution.hodEmail || "",
    hodPhone: institution.hodPhone || "",
    website: institution.website || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    startTransition(async () => {
      const result = await updateInstitutionSettings({
        ...formData,
        institutionId: institution.id,
      });

      if (result.success) {
        setMessage({ type: 'success', text: result.message });
      } else {
        setMessage({ type: 'error', text: result.message || "An error occurred." });
      }
    });
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <div className="max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Institution Settings</h2>
          <p className="text-gray-500 mt-1">Update your institution's contact and general information.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Institution Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-6">
              Institution Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Institution Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Institution Website</label>
                <input 
                  type="url" 
                  name="website" 
                  value={formData.website} 
                  onChange={handleChange} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  placeholder="https://..." 
                />
              </div>
            </div>
          </div>

          {/* Section 2: Administrator Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-6">
              Administrator Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Name *</label>
                <input 
                  type="text" 
                  name="hodName" 
                  value={formData.hodName} 
                  onChange={handleChange} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Phone *</label>
                <input 
                  type="tel" 
                  name="hodPhone" 
                  value={formData.hodPhone} 
                  onChange={handleChange} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  required 
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Contact Email *</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  required 
                />
              </div>
            </div>
          </div>
          
          {/* Form Message (Success or Error) */}
          {message && (
            <div className={`flex items-center space-x-3 p-4 rounded-lg text-sm font-medium ${
                message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
            }`}>
              {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              <span>{message.text}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end pt-2">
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
      </div>
    </div>
  );
}
