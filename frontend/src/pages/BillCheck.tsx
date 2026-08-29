import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  AlertTriangle,
  Receipt,
  Train as TrainIcon,
  TrendingDown,
  FileSpreadsheet,
  Database,
} from "lucide-react";
import { api } from "../services/api";
import type { BillCheckItem } from "../types/menu";

/**
 * Demo food items with realistic Indian Railway pricing
 * Station prices are typically 10-20% lower than pantry prices
 * These ensure correct behavior even if database has issues
 */
function BillCheck() {
  // Hardcoded demo items with proper pricing for fallback
  const demoItems: BillCheckItem[] = [
    { id: 1, train_name: "Rajdhani Express", meal_name: "Veg Thali", category: "Lunch", official_price: 120, at_station_price: 96, is_vegetarian: true },
    { id: 2, train_name: "Rajdhani Express", meal_name: "Paneer Rice Bowl", category: "Hot Meal", official_price: 150, at_station_price: 120, is_vegetarian: true },
    { id: 3, train_name: "Rajdhani Express", meal_name: "Egg Biryani", category: "Dinner", official_price: 140, at_station_price: 112, is_vegetarian: false },
    { id: 4, train_name: "Rajdhani Express", meal_name: "Chicken Biryani", category: "Dinner", official_price: 180, at_station_price: 144, is_vegetarian: false },
    { id: 5, train_name: "Shatabdi Express", meal_name: "Bengali Veg Meal", category: "Regional", official_price: 135, at_station_price: 108, is_vegetarian: true },
    { id: 6, train_name: "Shatabdi Express", meal_name: "Fish Curry Rice", category: "Non-Veg", official_price: 180, at_station_price: 144, is_vegetarian: false },
    { id: 7, train_name: "Duronto Express", meal_name: "Masala Dosa", category: "Breakfast", official_price: 90, at_station_price: 72, is_vegetarian: true },
    { id: 8, train_name: "Duronto Express", meal_name: "Chole Bhature", category: "Breakfast", official_price: 75, at_station_price: 60, is_vegetarian: true },
    { id: 9, train_name: "Vande Bharat", meal_name: "Paneer Tikka", category: "Snack", official_price: 160, at_station_price: 128, is_vegetarian: true },
    { id: 10, train_name: "Gatiman Express", meal_name: "Aloo Paratha", category: "Breakfast", official_price: 80, at_station_price: 64, is_vegetarian: true },
  ];

  // Items loaded from database or fallback demo data
  const [items, setItems] = useState<BillCheckItem[]>(demoItems);
  const [selectedMeal, setSelectedMeal] = useState(demoItems[0].meal_name);
  const [quantity, setQuantity] = useState(1);
  const [chargedAmount, setChargedAmount] = useState(demoItems[0].official_price + 30);
  const [isLiveDb, setIsLiveDb] = useState(false);
  const [orderSource, setOrderSource] = useState<"pantry" | "station">("pantry");

  // Load items from database on mount, fallback to demo data on error
  useEffect(() => {
    let isMounted = true;

    api
      .getBillCheckItems()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setItems(data);
          setSelectedMeal(data[0].meal_name);
          setChargedAmount(data[0].official_price + 30);
          setIsLiveDb(true);
          toast.success("Connected to database");
        }
      })
      .catch((err) => {
        console.warn("BillCheck: using demo data:", err);
        toast.error("Using demo data (database unavailable)");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Find selected item from the list
  const selectedItem =
    items.find((item) => item.meal_name === selectedMeal) ?? items[0];

  // Calculate official price based on source (pantry or station)
  const officialPrice = orderSource === "pantry"
    ? selectedItem.official_price
    : selectedItem.at_station_price;
  const officialTotal = officialPrice * quantity;

  // Overcharge detection
  const difference = chargedAmount - officialTotal;
  const isOvercharged = difference > 0;
  const isFair = difference === 0;

  // Result message based on bill comparison
  const result = useMemo(() => {
    if (isOvercharged) {
      return {
        title: `₹${difference} Overcharged`,
        detail: "Vendor charged more than the official IRCTC approved menu rate.",
        color: "bg-red-50 text-red-800 border-red-200",
        icon: AlertTriangle,
        iconColor: "text-red-600",
      };
    }

    if (isFair) {
      return {
        title: "Fair Official Price",
        detail: "Charged amount matches the official railway rate.",
        color: "bg-green-50 text-green-800 border-green-200",
        icon: CheckCircle2,
        iconColor: "text-green-600",
      };
    }

    return {
      title: `₹${Math.abs(difference)} Below Menu`,
      detail: "Charged amount is lower than the standard rate.",
      color: "bg-sky-50 text-sky-800 border-sky-200",
      icon: TrendingDown,
      iconColor: "text-sky-600",
    };
  }, [difference, isFair, isOvercharged]);

  const ResultIcon = result.icon;

  // Navigate to report page
  const handleReportOvercharge = () => {
    // TODO: Navigate to report page with bill details
    toast("Report overcharge feature - coming soon!");
  };

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-8 md:grid-cols-[1fr_360px] md:px-6">
        {/* Bill Check Form */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
              <Receipt className="h-4 w-4 text-orange-600" />
              <span>Rate & Bill Verification</span>
            </div>
            {isLiveDb && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <Database className="h-3 w-3" />
                Live DB
              </span>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl text-slate-950">
            Check Your Train Food Bill
          </h1>
          <p className="mt-2 text-slate-600 text-sm leading-6 max-w-2xl">
            Compare what the pantry or vendor charged you with the official
            IRCTC approved menu price to check for overcharging.
          </p>

          <div className="mt-6 grid gap-4">
            {/* Order Source Toggle: Pantry vs Station */}
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Order Source
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setOrderSource("pantry");
                    const basePrice = selectedItem.official_price;
                    setChargedAmount(basePrice + 30);
                  }}
                  className={`p-3 rounded-lg border-2 transition text-left ${
                    orderSource === "pantry"
                      ? "border-orange-600 bg-orange-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Receipt className={`h-4 w-4 ${orderSource === "pantry" ? "text-orange-600" : "text-slate-400"}`} />
                    <p className="text-sm font-bold text-slate-900">Onboard Pantry</p>
                  </div>
                  <p className="text-[10px] text-slate-600">Walk-in service in train</p>
                </button>

                <button
                  onClick={() => {
                    setOrderSource("station");
                    const basePrice = selectedItem.at_station_price;
                    setChargedAmount(basePrice + 30);
                  }}
                  className={`p-3 rounded-lg border-2 transition text-left ${
                    orderSource === "station"
                      ? "border-orange-600 bg-orange-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <TrainIcon className={`h-4 w-4 ${orderSource === "station" ? "text-orange-600" : "text-slate-400"}`} />
                  <p className="text-sm font-bold text-slate-900">Station Vendor</p>
                  <p className="text-[10px] text-slate-600">Delivery at station stop</p>
                </button>
              </div>
            </label>

            {/* Food Selection Dropdown */}
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Select Food item
              <select
                value={selectedMeal}
                onChange={(event) => {
                  const mealName = event.target.value;
                  const nextItem = items.find((item) => item.meal_name === mealName);

                  setSelectedMeal(mealName);
                  setQuantity(1);

                  if (nextItem) {
                    const basePrice = orderSource === "pantry"
                      ? nextItem.official_price
                      : nextItem.at_station_price;
                    setChargedAmount(basePrice + 30);
                  }
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
              >
                {items.map((item) => (
                  <option
                    key={`${item.train_name}-${item.meal_name}`}
                    value={item.meal_name}
                  >
                    {item.meal_name} ({item.train_name})
                  </option>
                ))}
              </select>
            </label>

            {/* Quantity & Prices */}
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Quantity
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(event) =>
                    setQuantity(Math.max(Number(event.target.value), 1))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Official {orderSource === "pantry" ? "Pantry" : "Station"} Rate
                <div className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-sm font-bold text-emerald-800">
                  ₹{officialTotal}
                </div>
              </label>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Charged Amount
                <input
                  type="number"
                  min="0"
                  value={chargedAmount}
                  onChange={(event) =>
                    setChargedAmount(Math.max(Number(event.target.value), 0))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm font-bold text-orange-700 outline-none focus:border-orange-500"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <motion.aside
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs h-fit"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.37, delay: 0.09, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
            <Receipt className="h-4 w-4" />
            <span>Audit Result</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={result.title}
              className={`mt-3 rounded-xl p-4 border ${result.color} shadow-2xs`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.19 }}
            >
              <div className="flex items-center gap-2">
                <ResultIcon className={`h-6 w-6 shrink-0 ${result.iconColor}`} />
                <p className="text-xl font-black">{result.title}</p>
              </div>
              <p className="mt-2 text-xs leading-5 font-medium">
                {result.detail}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Bill Details Card */}
          <div className="mt-4 rounded-xl bg-[#f7f3ea] p-4 border border-amber-100 space-y-1.5 text-xs">
            <div className="flex items-center gap-1 font-bold text-slate-900 text-sm">
              <TrainIcon className="h-4 w-4 text-orange-600" />
              <span>{selectedItem.train_name}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-600 pt-1 border-t border-amber-200/50">
              <Receipt className="h-3 w-3" />
              <span className="font-medium">
                {orderSource === "pantry" ? "Onboard Pantry" : "Station Vendor"}
              </span>
            </div>
            <p className="text-slate-600">
              Official rate:{" "}
              <strong className="text-slate-900">
                ₹{officialPrice} x {quantity} = ₹{officialTotal}
              </strong>
            </p>
            <p className="text-slate-600">
              Vendor charged:{" "}
              <strong className="text-orange-700">₹{chargedAmount}</strong>
            </p>
          </div>

          {/* Report Overcharge Button */}
          <motion.button
            type="button"
            onClick={handleReportOvercharge}
            className="mt-4 h-11 w-full rounded-xl bg-[#113f67] text-xs font-bold text-white hover:bg-[#0d3150] shadow-xs transition-colors flex items-center justify-center gap-2"
            whileTap={{ scale: 0.97 }}
          >
            <FileSpreadsheet className="h-4 w-4 text-orange-400" />
            <span>Report Overcharge</span>
          </motion.button>
        </motion.aside>
      </section>
    </main>
  );
}

export default BillCheck;