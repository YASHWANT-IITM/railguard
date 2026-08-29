import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  Calendar,
  MessageSquare,
  User,
  Phone,
  RefreshCw,
  X,
  Download,
} from "lucide-react";

/**
 * Complaint Status Page
 * Show status of registered overcharge complaints with:
 * - Timeline of complaint processing
 * - Current status (Submitted, Under Review, Resolved, etc.)
 * - Progress tracking
 * - Option to update or withdraw complaint
 * - Download PDF report
 */
function ComplaintStatus() {
  const navigate = useNavigate();

  // Mock complaint data - in real app, this would come from API
  const [complaint] = useState({
    id: "RG-COMPLAINT-250829",
    name: "Kumar Subash",
    phone: "+91 98765 43210",
    email: "kumar.subash@email.com",
    trainNumber: "12951",
    trainName: "Rajdhani Express",
    pnr: "PNR-4527819364",
    date: "2024-08-29",
    time: "14:30",
    fromStation: "New Delhi",
    toStation: "Mumbai Central",
    issueType: "Overcharge",
    amount: 1250,
    officialAmount: 950,
    overcharge: 300,
    overchargePercentage: 31,
    submittedAt: "2024-08-29 15:45",
    lastUpdated: "2024-08-30 09:20",
    status: "Under Review", // Status: "Under Review", "In Progress", "Resolved", "Rejected"
    description: "Pantry staff charged ₹1250 for Veg Thali (official rate ₹950) at New Delhi station.",
    billPhoto: "veg-thali-bill.jpg",
    staffName: "A.K. Singh",
    assignedOfficer: "R. Sharma",
    estimatedResolution: "2024-09-01",
    timeline: [
      { time: "2024-08-29 15:45", event: "Complaint submitted", status: "completed" },
      { time: "2024-08-29 16:30", event: "Verification initiated", status: "completed" },
      { time: "2024-08-30 09:20", event: "Under review by IRCTC", status: "active" },
      { time: "2024-09-01 18:00", event: "Expected resolution", status: "pending" },
    ],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved": return "text-green-800 bg-green-50 border-green-200";
      case "Under Review": return "text-orange-800 bg-orange-50 border-orange-200";
      case "In Progress": return "text-blue-800 bg-blue-50 border-blue-200";
      case "Rejected": return "text-red-800 bg-red-50 border-red-200";
      default: return "text-slate-800 bg-slate-50 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Resolved": return CheckCircle2;
      case "Under Review": return AlertTriangle;
      case "Rejected": return X;
      case "In Progress": return Clock;
      default: return FileText;
    }
  };

  const StatusIcon = getStatusIcon(complaint.status);

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <section className="mx-auto max-w-4xl px-5 py-10 md:px-6">
        {/* Header */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
              <FileText className="h-4 w-4" />
              <span>Complaint #{complaint.id}</span>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <X className="h-3 w-3" />
              Close
            </button>
          </div>

          {/* Status Banner */}
          <div className={`rounded-xl border p-4 ${getStatusColor(complaint.status)} mb-4` }>
            <div className="flex items-center gap-3">
              <StatusIcon className="h-5 w-5" />
              <div>
                <h2 className="font-bold text-sm">Current Status: {complaint.status}</h2>
                <p className="text-xs mt-0.5">
                  Last updated: {complaint.lastUpdated}
                </p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-xs text-slate-600">Expected resolution</p>
                <p className="text-sm font-bold text-slate-900">
                  {complaint.estimatedResolution}
                </p>
              </div>
            </div>
          </div>

          {/* Complaint Details Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Journey Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrainIcon className="h-4 w-4 text-orange-600" />
                Journey Details
              </h3>

              <div className="rounded-lg bg-[#f7f3ea] p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Train:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.trainNumber} - {complaint.trainName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">PNR:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.pnr}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Route:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.fromStation} → {complaint.toStation}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Date:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.date}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Time:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.time}
                  </span>
                </div>
              </div>

              {/* Complaint Info */}
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                Complaint Information
              </h3>

              <div className="rounded-lg bg-[#f7f3ea] p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Staff Name:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.staffName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Assigned Officer:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.assignedOfficer}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Overcharge:</span>
                  <span className="font-bold text-orange-700">
                    ₹{complaint.overcharge} ({complaint.overchargePercentage}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Contact & Timeline */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <User className="h-4 w-4 text-orange-600" />
                Contact Information
              </h3>

              <div className="rounded-lg bg-[#f7f3ea] p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Name:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Phone:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.phone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Email:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.email}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Submitted:</span>
                  <span className="font-medium text-slate-900">
                    {complaint.submittedAt}
                  </span>
                </div>
              </div>

              {/* Timeline */}
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-orange-600" />
                Complaint Timeline
              </h3>

              <div className="relative pl-6">
                {complaint.timeline.map((item, index) => {
                  const Status = getStatusIcon(item.status);
                  return (
                    <div key={index} className="relative mb-4">
                      <div className="absolute -left-6 top-1">
                        <div className={`w-3 h-3 rounded-full border-2 ${item.status === "completed" || item.status === "active" ? "bg-orange-500 border-orange-600" : "bg-slate-300 border-slate-400"}` } />
                      </div>
                      <div className={`text-xs ${item.status === "active" ? "text-orange-800 font-bold" : "text-slate-600"}` }>
                        {item.time}
                      </div>
                      <div className="text-xs font-medium text-slate-900 mt-0.5">
                        {item.event}
                      </div>
                      <div className={`text-[10px] mt-0.5 ${item.status === "completed" || item.status === "active" ? "text-orange-700" : "text-slate-500"}` }>
                        Status: {item.status}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 justify-end">
            <button
              onClick={() => toast("Update functionality coming soon!")}
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Update Complaint</span>
            </button>

            <button
              onClick={() => toast("Download functionality coming soon!")}
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF Report</span>
            </button>

            <button
              onClick={() => toast("Withdraw functionality coming soon!")}
              className="inline-flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 transition-colors"
            >
              <X className="h-4 w-4" />
              <span>Withdraw Complaint</span>
            </button>
          </div>
        </div>

        {/* Share/Share */}
        <div className="text-center mt-8">
          <p className="text-xs text-slate-500">
            Complaint ID {complaint.id} - Keep this for reference and updates
          </p>
        </div>
      </section>
    </main>
  );
}

export default ComplaintStatus;