import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ShieldCheck,
  Clock,
  ReceiptText,
  UtensilsCrossed,
  ArrowRight,
  Database,
  Train as TrainIcon,
  Sparkles,
  MapPin,
  Users,
  IndianRupee,
  TrendingUp,
} from "lucide-react";
import { api } from "../services/api";
import type { TrainDetailWithMeals } from "../types/menu";
import { railTrains, type RailTrain } from "../data/railData";

/**
 * Convert local fallback train data to match the API response type
 * Used when backend is unavailable
 */
function fallbackToTrainDetail(train: RailTrain): TrainDetailWithMeals {
  return {
    id: train.id,
    number: train.number,
    name: train.name,
    service_group: "Standard Service",
    route: train.route,
    pnr: train.pnr,
    coach: train.coach,
    seat: train.seat,
    eta: train.eta,
    delay: train.delay,
    stops: train.stops.map((stop) => ({
      station: stop.station,
      arrival: stop.arrival,
      delivery_window: stop.deliveryWindow,
      status: stop.status,
    })),
    profiles: [],
    meals: train.meals.map((meal) => ({
      id: meal.id,
      name: meal.name,
      category: meal.category,
      description: meal.description,
      is_vegetarian: meal.isVegetarian,
      in_train_price: meal.price,
      at_station_price: meal.price,
      rating: meal.rating,
      prep_time: meal.prepTime,
    })),
  };
}

/**
 * Feature highlights shown on home page
 * Each has an icon, title and short description
 */
const highlightItems = [
  {
    icon: ShieldCheck,
    title: "Official Menu Rates",
    desc: "Standard IRCTC approved prices",
  },
  {
    icon: Clock,
    title: "Seat Delivery",
    desc: "Hot meals delivered at your coach",
  },
  {
    icon: ReceiptText,
    title: "Bill Check",
    desc: "Verify pantry & vendor rates",
  },
];

function Home() {
  // Train list - start with fallback data, update from API if available
  const [trains, setTrains] = useState<TrainDetailWithMeals[]>(() =>
    railTrains.map(fallbackToTrainDetail),
  );
  const [isLiveDb, setIsLiveDb] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch live train data from backend on mount
  useEffect(() => {
    let isMounted = true;

    api
      .getAllTrainsWithMeals()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setTrains(data);
          setIsLiveDb(true);
          toast.success("Connected to live database!");
        }
      })
      .catch((err) => {
        console.warn("Home: using fallback trains:", err);
        if (isMounted) {
          toast.error("Using offline mode - couldn't connect to server");
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // First train for hero section
  const heroTrain = trains[0] || fallbackToTrainDetail(railTrains[0]);

  // Stats cards displayed at bottom of hero
  const stats = [
    { icon: Users, value: "25M+", label: "Daily Passengers", color: "text-blue-600" },
    { icon: IndianRupee, value: "₹500Cr+", label: "Annual Revenue", color: "text-green-600" },
    { icon: TrendingUp, value: trains.reduce((sum, t) => sum + t.meals.length, 0), label: "Menu Items", color: "text-orange-600" },
  ];

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:grid-cols-[1fr_440px] md:px-6 md:py-14">
          {/* Left side - text content */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38 }}
          >
            {/* Badge & Live DB indicator */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-bold text-orange-800">
                <Sparkles className="h-3.5 w-3.5 text-orange-600" />
                Indian Railways Companion
              </span>
              {isLiveDb && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                  <Database className="h-3 w-3" />
                  Live DB
                </span>
              )}
            </div>

            {/* Main headline */}
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
              Verify Onboard Pantry Bills Against Official Railway Rates
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              Instantly check if train pantry staff overcharged you. Compare your
              bill against official IRCTC approved rates and get screenshot proof
              for complaints. Protecting 25M+ daily passengers.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-orange-700 transition-all hover:gap-3"
              >
                <UtensilsCrossed className="h-4 w-4" />
                <span>Order Food</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/bill-check"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                <ReceiptText className="h-4 w-4 text-orange-600" />
                <span>Check Bill</span>
              </Link>
            </div>

            {/* Feature Highlights */}
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {highlightItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    className="rounded-xl border border-orange-100 bg-[#fffaf0] p-3.5 text-slate-800 shadow-2xs flex flex-col justify-between"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.18 + index * 0.09 }}
                  >
                    <div className="flex items-center gap-2 text-orange-700">
                      <Icon className="h-4 w-4 shrink-0" />
                      <p className="text-xs font-bold uppercase tracking-wider">
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 font-medium">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Stats Section */}
            <div className="mt-6 grid gap-3 grid-cols-3 pt-6 border-t border-slate-100">
              {stats.map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.47 + idx * 0.11 }}
                  >
                    <StatIcon className={`h-5 w-5 mx-auto ${stat.color}`} />
                    <p className="mt-1 text-2xl font-black text-slate-900">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-600 font-medium">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right side - Train preview card */}
          <motion.div
            className="rounded-2xl border border-slate-200 bg-[#113f67] p-5 text-white shadow-xl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, delay: 0.13 }}
          >
            <div className="rounded-xl bg-white p-4 text-slate-950">
              {/* Train header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-700">
                    <TrainIcon className="h-3.5 w-3.5" />
                    <span>Train {heroTrain.number}</span>
                  </div>
                  <h2 className="mt-1 text-xl font-bold">{heroTrain.name}</h2>
                  <p className="mt-1 text-xs text-slate-500 font-medium">
                    PNR {heroTrain.pnr} • Coach {heroTrain.coach}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                  <Clock className="h-3 w-3" />
                  {heroTrain.delay}
                </span>
              </div>

              {/* Visual progress bar */}
              <div className="mt-4 rounded-xl bg-slate-100 p-4">
                <div className="h-12 rounded-t-xl border-4 border-slate-800 bg-orange-500 flex items-center justify-center">
                  <span className="text-[11px] font-black text-white uppercase tracking-wider">
                    Train Food & Menu Rates
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2 bg-slate-800 p-2.5">
                  {Array.from({ length: 10 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-6 rounded-xs bg-sky-200/80"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div className="flex justify-between bg-slate-800 px-6 pb-2.5">
                  <span className="h-5 w-5 rounded-full bg-slate-950" />
                  <span className="h-5 w-5 rounded-full bg-slate-950" />
                </div>
              </div>

              {/* Sample meals from this train */}
              <div className="mt-4 space-y-2.5">
                {heroTrain.meals.slice(0, 3).map((meal) => (
                  <div
                    key={meal.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-2.5 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <p className="font-bold text-sm text-slate-900">
                        {meal.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {meal.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-orange-700 text-sm">
                        ₹{meal.in_train_price}
                      </p>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Official Rate
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Trains Section */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-[1fr_1.2fr] md:px-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-700 mb-2">
            <TrainIcon className="h-4 w-4" />
            <span>Popular Trains</span>
          </div>
          <h2 className="text-2xl font-bold">Available Trains & Menus</h2>
          <p className="mt-2 text-slate-600 text-sm leading-6">
            View train-wise official menus, stoppage delivery stations, and
            approved railway prices.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {loading ? (
            // Skeleton loaders while fetching
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-4 animate-pulse"
              >
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-100 rounded w-1/2"></div>
              </div>
            ))
          ) : trains.length === 0 ? (
            // Empty state
            <div className="col-span-2 text-center py-12 text-slate-500">
              <TrainIcon className="h-12 w-12 mx-auto text-slate-300 mb-2" />
              <p>No trains available at the moment</p>
            </div>
          ) : (
            // Train cards
            trains.map((train, index) => (
              <motion.div
                key={train.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, delay: index * 0.065 }}
                whileHover={{ y: -2, boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}
              >
                <Link
                  to="/menu"
                  className="group rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-400 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-900 group-hover:text-orange-700 transition-colors text-sm">
                        {train.number} - {train.name}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] text-orange-700 font-bold bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">
                        <UtensilsCrossed className="h-3 w-3" />
                        {train.meals.length} meals
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                      <span className="line-clamp-1">{train.route}</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-orange-600">
                    <span>View Menu</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;