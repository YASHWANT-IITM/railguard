import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Receipt,
  ArrowLeft,
} from "lucide-react";

/**
 * Upload Bill Page
 * Passengers can upload their food bill photo to:
 * - Verify pricing against official menu
 * - Check for overcharging automatically
 * - Generate a shareable report for complaints
 */
function UploadBill() {
  const navigate = useNavigate();
  const [selectedTrain, setSelectedTrain] = useState("");
  const [billPhoto, setBillPhoto] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (JPG, PNG)");
      return;
    }

    setBillPhoto(file);

    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    toast.success("Bill photo uploaded!");
  };

  const handleAnalyze = async () => {
    if (!billPhoto) {
      toast.error("Please upload a bill photo first");
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success("Bill analyzed successfully!");
    navigate("/bill-check");
  };

  const handleSkip = () => {
    // Navigate to manual bill check
    navigate("/bill-check");
  };

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <section className="mx-auto max-w-2xl px-5 py-10 md:px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            Back
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-700 mb-3">
            <Receipt className="h-4 w-4 text-orange-600" />
            <span>Upload Bill</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-950 mb-2">
            Upload Your Food Bill
          </h1>
          <p className="text-slate-600 text-sm leading-6">
            Upload a photo of your food bill and we'll automatically check if you were overcharged.
          </p>

          {/* Train Selection */}
          <div className="mt-6">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 block">
              Train Service (Optional)
            </label>
            <select
              value={selectedTrain}
              onChange={(e) => setSelectedTrain(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm font-medium outline-none focus:border-orange-500"
            >
              <option value="">Select a train</option>
              <option value="12951">12951 - Rajdhani Express</option>
              <option value="12002">12002 - Shatabdi Express</option>
              <option value="12260">Duronto Express</option>
            </select>
          </div>

          {/* Photo Upload Area */}
          <div className="mt-6">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
              Bill Photo
            </label>
            <label className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors ${
              billPhoto ? "border-emerald-300 bg-emerald-50" : "border-slate-300 hover:border-orange-400"
            }`}>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              {previewUrl ? (
                <div className="w-full text-center">
                  <img
                    src={previewUrl}
                    alt="Bill preview"
                    className="max-h-64 max-w-full rounded-lg object-contain mb-3"
                  />
                  <p className="text-sm text-slate-600">{billPhoto?.name}</p>
                </div>
              ) : (
                <>
                  <ImageUploadIcon className="h-12 w-12 text-slate-400 mb-2" />
                  <p className="text-sm font-medium text-slate-600 mb-1">
                    Click to upload bill photo
                  </p>
                  <p className="text-[10px] text-slate-500">
                    JPG, PNG up to 5MB
                  </p>
                </>
              )}
            </label>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Skip - Do Manually
            </button>
            <motion.button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !billPhoto}
              className="rounded-xl bg-[#113f67] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0d3150] shadow-xs transition-colors disabled:opacity-50"
              whileTap={{ scale: 0.97 }}
            >
              {isAnalyzing ? "Analyzing..." : "Analyze Bill"}
            </motion.button>
          </div>
        </div>
      </section>
    </main>
  );
}

// Custom icon for image upload
function ImageUploadIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7,10 12,15 17,10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    </div>
  );
}

export default UploadBill;