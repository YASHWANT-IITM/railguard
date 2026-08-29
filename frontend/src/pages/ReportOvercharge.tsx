import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FileText,
  Send,
  Train as TrainIcon,
  MapPin,
  Receipt,
  AlertTriangle,
  CheckCircle2,
  IndianRupee,
  Calendar,
  User,
  Phone,
  Camera,
  Upload,
} from "lucide-react";

/**
 * Report Overcharge Page
 * Passengers can file a complaint against overcharging with:
 * - Train details (number, name, PNR)
 * - Bill details (what was charged vs official rate)
 * - Photo upload of the bill
 * - Personal info (name, phone, email)
 */
function ReportOvercharge() {
  const navigate = useNavigate();
  const [trainNumber, setTrainNumber] = useState("12951");
  const [trainName, setTrainName] = useState("Rajdhani Express");
  const [pnr, setPnr] = useState("");
  const [fromStation, setFromStation] = useState("");
  const [toStation, setToStation] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [pantryStaffName, setPantryStaffName] = useState("");
  const [chargedAmount, setChargedAmount] = useState("");
  const [officialAmount, setOfficialAmount] = useState("");
  const [description, setDescription] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [billPhoto, setBillPhoto] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const overchargeAmount = chargedAmount && officialAmount
    ? Number(chargedAmount) - Number(officialAmount)
    : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pnr || !chargedAmount || !description) {
      toast.error("Please fill in required fields (PNR, charged amount, description)");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success("Complaint registered! Reference: RG-COMPLAINT-" + Date.now().toString().slice(-6));
    navigate("/complaint-status");
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBillPhoto(file);
      toast.success("Bill photo uploaded");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <section className="mx-auto max-w-4xl px-5 py-10 md:px-6">
        {/* Header */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm mb-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-700 mb-3">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <span>Report Overcharge</span>
          </div>
          <h1 className="text-3xl font-bold md:text-4xl text-slate-950 mb-2">
            File a Complaint Against Overcharging
          </h1>
          <p className="text-slate-600 text-sm leading-6 max-w-2xl">
            Report when pantry staff or station vendor charged you more than the official IRCTC rate.
            Upload your bill photo and we'll help you file a complaint.
          </p>
        </div>

        {/* Overcharge Summary */}
        {overchargeAmount > 0 && (
          <motion.div
            className="rounded-xl border border-red-200 bg-red-50 p-4 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 text-red-800 font-bold mb-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Overcharge Detected: ₹{overchargeAmount}</span>
            </div>
            <p className="text-sm text-red-700">
              You were charged ₹{chargedAmount} but official rate is ₹{officialAmount}.
            </p>
          </motion.div>
        )}

        {/* Complaint Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Train Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <TrainIcon className="h-5 w-5 text-orange-600" />
              Train Journey Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Train Number
                </label>
                <input
                  type="text"
                  value={trainNumber}
                  onChange={(e) => setTrainNumber(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="e.g. 12951"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Train Name
                </label>
                <input
                  type="text"
                  value={trainName}
                  onChange={(e) => setTrainName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="e.g. Rajdhani Express"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  PNR Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={pnr}
                  onChange={(e) => setPnr(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="10-digit PNR"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Travel Date
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  From Station
                </label>
                <input
                  type="text"
                  value={fromStation}
                  onChange={(e) => setFromStation(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="e.g. New Delhi"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  To Station
                </label>
                <input
                  type="text"
                  value={toStation}
                  onChange={(e) => setToStation(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="e.g. Mumbai Central"
                />
              </div>
            </div>
          </div>

          {/* Bill Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Receipt className="h-5 w-5 text-orange-600" />
              Bill Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Amount Charged (₹) <span className="text-red-600">*</span>
                </label>
                <input
                  type="number"
                  value={chargedAmount}
                  onChange={(e) => setChargedAmount(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium text-orange-700 outline-none focus:border-orange-500"
                  placeholder="What you were charged"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Official Rate (₹)
                </label>
                <input
                  type="number"
                  value={officialAmount}
                  onChange={(e) => setOfficialAmount(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium text-emerald-700 outline-none focus:border-orange-500"
                  placeholder="IRCTC approved rate"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Pantry Staff / Vendor Name
                </label>
                <input
                  type="text"
                  value={pantryStaffName}
                  onChange={(e) => setPantryStaffName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="If you know it"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500 resize-y"
                  placeholder="Describe the overcharge incident..."
                />
              </div>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5">
            <h2 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Upload Bill Photo (Optional)
            </h2>
            <label className="flex flex-col items-center justify-center py-6 cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <Upload className="h-8 w-8 text-slate-400 mb-2" />
              <span className="text-sm font-medium text-slate-600">
                {billPhoto ? billPhoto.name : "Click to upload bill photo"}
              </span>
              <p className="text-[10px] text-slate-500 mt-1">
                JPG, PNG up to 5MB
              </p>
            </label>
            {billPhoto && (
              <p className="text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                ✓ Photo attached: {billPhoto.name}
              </p>
            )}
          </div>

          {/* Customer Contact */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-orange-600" />
              Your Contact Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="10-digit mobile number"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
                  placeholder="you@example.com"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-[#113f67] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0d3150] shadow-xs transition-colors flex items-center gap-2 disabled:opacity-50"
              whileTap={{ scale: 0.97 }}
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 text-orange-400" />
                  <span>Submit Complaint</span>
                </>
              )}
            </motion.button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default ReportOvercharge;