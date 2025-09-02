import React, { useState } from "react";
import { CheckCircle, FileText, Users, AlertTriangle } from "lucide-react";

const ResourceMatchFound = () => {
  const [accepted, setAccepted] = useState(false);

  const matchDetails = {
    donor: "Green Future Foundation",
    ngo: "Hope Educational Trust",
    resourceType: "Educational Materials & Books",
    value: "₹25,000",
  };

  const handleAccept = () => {
    if (accepted) {
      alert("✅ Legally binding form accepted. Proceeding to agreement confirmation...");
    } else {
      alert("❌ Please accept the legally binding form to proceed.");
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-4xl border border-gray-200">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-green-700 mb-2">
            🎉 Resource Match Found!
          </h1>
          <p className="text-gray-600 text-lg">
            Shared resources have been successfully matched and{" "}
            <strong>{matchDetails.ngo}</strong> is ready to accept the legally
            binding form.
          </p>
        </div>

        {/* Match Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="text-gray-500 font-semibold">Donor</h3>
            <p className="text-xl font-bold text-gray-800">{matchDetails.donor}</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="text-gray-500 font-semibold">NGO</h3>
            <p className="text-xl font-bold text-gray-800">{matchDetails.ngo}</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="text-gray-500 font-semibold">Resource</h3>
            <p className="text-xl font-bold text-gray-800">{matchDetails.resourceType}</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="text-gray-500 font-semibold">Estimated Value</h3>
            <p className="text-xl font-bold text-gray-800">{matchDetails.value}</p>
          </div>
        </div>

        {/* Status Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="flex flex-col items-center bg-green-50 p-5 rounded-xl border border-green-100">
            <CheckCircle className="text-green-600 w-10 h-10 mb-2" />
            <p className="text-gray-700 font-medium">Resources Matched</p>
          </div>
          <div className="flex flex-col items-center bg-blue-50 p-5 rounded-xl border border-blue-100">
            <Users className="text-blue-600 w-10 h-10 mb-2" />
            <p className="text-gray-700 font-medium">NGO Ready</p>
          </div>
          <div className="flex flex-col items-center bg-yellow-50 p-5 rounded-xl border border-yellow-100">
            <FileText className="text-yellow-600 w-10 h-10 mb-2" />
            <p className="text-gray-700 font-medium">Legally Binding Form</p>
          </div>
        </div>

        {/* Agreement Checkbox */}
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="w-5 h-5 mt-1 text-green-600 focus:ring-green-500"
            />
            <span className="text-gray-700 text-lg leading-relaxed">
              I, on behalf of <strong>{matchDetails.ngo}</strong>, confirm that
              the above resources will be used exclusively for public welfare
              purposes and accept the{" "}
              <strong>legally binding agreement</strong>.
            </span>
          </label>
          <div className="flex items-center text-red-600 text-sm mt-4">
            <AlertTriangle className="w-5 h-5 mr-2" />
            By accepting, you agree that any misuse may result in legal action.
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={handleAccept}
            className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
              accepted
                ? "bg-green-600 text-white hover:bg-green-700 hover:scale-105"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Proceed to Agreement →
          </button>
          <button className="px-8 py-4 rounded-lg font-semibold text-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all duration-300">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceMatchFound;