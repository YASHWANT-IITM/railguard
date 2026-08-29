import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Train as TrainIcon,
  MapPin,
  Clock,
  ShieldCheck,
  Ticket,
  CheckCircle2,
  AlertCircle,
  Database,
} from "lucide-react";
import { railTrains, type RailTrain } from "../data/railData";
import { api } from "../services/api";
import type { TrainDetailWithMeals } from "../types/menu";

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
    stops: train.stops.map((s) => ({
      station: s.station,
      arrival: s.arrival,
      delivery_window: s.deliveryWindow,
      status: s.status,
    })),
    profiles: [],
    meals: train.meals.map((m) => ({
      id: m.id,
      name: m.name,
      category: m.category,
      description: m.description,
      is_vegetarian: m.isVegetarian,
      in_train_price: m.price,
      at_station_price: m.price,
      rating: m.rating,
      prep_time: m.prepTime,
    })),
  };
}

function Journey() {
  const [trains, setTrains] = useState<TrainDetailWithMeals[]>(() =>
    railTrains.map(fallbackToTrainDetail),
  );
  const [selectedTrainId, setSelectedTrainId] = useState(railTrains[0].id);
  const [isLiveDb, setIsLiveDb] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api
      .getAllTrainsWithMeals()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setTrains(data);
          setSelectedTrainId(data[0].id);
          setIsLiveDb(true);
        }
      })
      .catch((err) => {
        console.warn("Journey: using fallback trains:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const selectedTrain =
    trains.find((train) => train.id === selectedTrainId) ?? trains[0];

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-8 md:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
              <Clock className="h-4 w-4 text-orange-600" />
              <span>Station Stoppages & Delivery</span>
            </div>
            {isLiveDb && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <Database className="h-3 w-3" />
                Live DB
              </span>
            )}
          </div>
          <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div>
              <h1 className="text-3xl font-bold md:text-4xl text-slate-950">
                Track Delivery at Upcoming Stations
              </h1>
              <p className="mt-2 text-slate-600 text-sm leading-6 max-w-2xl">
                Check upcoming station arrival times and food delivery
                availability on your train route.
              </p>
            </div>
            <div className="rounded-xl bg-[#113f67] p-4 text-white shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[11px] uppercase tracking-widest text-sky-200 font-bold">
                  <Ticket className="h-3.5 w-3.5" />
                  <span>Active PNR</span>
                </div>
                <p className="mt-1 text-xl font-black tracking-wider">
                  {selectedTrain.pnr}
                </p>
              </div>
              <p className="mt-2 text-xs text-sky-100 font-medium">
                Coach {selectedTrain.coach}, Seat {selectedTrain.seat}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <div className="relative">
              <select
                value={selectedTrainId}
                onChange={(event) =>
                  setSelectedTrainId(Number(event.target.value))
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-medium outline-none focus:border-orange-500"
              >
                {trains.map((train) => (
                  <option key={train.id} value={train.id}>
                    {train.number} - {train.name}
                  </option>
                ))}
              </select>
            </div>
            <input
              value={`PNR: ${selectedTrain.pnr}`}
              readOnly
              className="rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm font-semibold text-slate-700 outline-none"
            />
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#113f67] px-5 py-3 text-sm font-bold text-white hover:bg-[#0d3150] transition-colors"
            >
              <TrainIcon className="h-4 w-4 text-orange-400" />
              <span>Show Route</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <TrainIcon className="h-5 w-5 text-orange-600" />
                  <h2 className="text-2xl font-bold text-slate-950">
                    {selectedTrain.name}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-slate-500 font-medium flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {selectedTrain.route}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                <Clock className="h-3 w-3" />
                {selectedTrain.delay}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {selectedTrain.stops.map((stop, index) => (
                <motion.div
                  key={stop.station}
                  className="grid gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-[90px_1fr_auto] hover:border-slate-300 transition-colors items-center bg-slate-50/40"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                >
                  <div className="flex items-center gap-1 text-sm font-black text-slate-950">
                    <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{stop.arrival}</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                      <span>{stop.station}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Delivery window:{" "}
                      <strong className="text-slate-700">
                        {stop.delivery_window}
                      </strong>
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 h-fit rounded-full px-3 py-1 text-xs font-bold ${
                      stop.status === "Available"
                        ? "bg-green-100 text-green-800"
                        : stop.status === "Next"
                          ? "bg-orange-100 text-orange-800"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {stop.status === "Available" && (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {stop.status === "Next" && <Clock className="h-3 w-3" />}
                    {stop.status === "Departed" && (
                      <AlertCircle className="h-3 w-3" />
                    )}
                    <span>
                      Stop {index + 1}: {stop.status}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs h-fit">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
              <Clock className="h-4 w-4" />
              <span>Next delivery</span>
            </div>
            <p className="mt-2 text-3xl font-black text-slate-950">
              {selectedTrain.eta}
            </p>
            <p className="mt-2 text-xs text-slate-600 leading-5">
              Recommended station:
              <strong className="text-slate-950 block text-sm mt-0.5">
                {selectedTrain.stops[1]?.station ||
                  selectedTrain.stops[0]?.station}
              </strong>
            </p>
            <div className="mt-5 rounded-xl bg-[#f7f3ea] p-4 border border-amber-100">
              <div className="flex items-center gap-1.5 text-slate-900 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>On-Time Delivery Guarantee</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-5">
                Orders are timed with train stoppage schedules to ensure hot
                meals are delivered directly to your coach before the train
                departs.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Journey;
