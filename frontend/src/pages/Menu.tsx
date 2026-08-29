import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Train as TrainIcon,
  MapPin,
  Sparkles,
  Database,
  ShieldCheck,
  Star,
  Clock,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  Layers,
  Ticket,
  Check,
  UtensilsCrossed,
} from "lucide-react";
import { api } from "../services/api";
import type { TrainDetailWithMeals, FoodItemWithPrice } from "../types/menu";
import { railTrains, type RailMeal, type RailTrain } from "../data/railData";

// Cart type: meal id -> quantity
type Cart = Record<number, number>;

/**
 * Convert local fallback train data to match API response type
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

function Menu() {
  // All trains with meals
  const [trains, setTrains] = useState<TrainDetailWithMeals[]>(() =>
    railTrains.map(fallbackToTrainDetail),
  );
  const [loading, setLoading] = useState(true);
  const [isLiveDb, setIsLiveDb] = useState(false);

  // Selection state
  const [selectedTrainId, setSelectedTrainId] = useState<number>(1);
  const [selectedProfileId, setSelectedProfileId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStation, setSelectedStation] = useState<string>("");
  const [orderSource, setOrderSource] = useState<"pantry" | "station">("pantry");

  // Cart & order state
  const [cart, setCart] = useState<Cart>({});
  const [coach, setCoach] = useState("B2");
  const [seat, setSeat] = useState("41");
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  // Load trains from backend on mount, fallback to local data
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setLoading(true);
        const data = await api.getAllTrainsWithMeals();
        if (isMounted && data && data.length > 0) {
          setTrains(data);
          setIsLiveDb(true);
          toast.success("Menu loaded from live database");

          // Set initial selections from first train
          const firstTrain = data[0];
          setSelectedTrainId(firstTrain.id);
          setSelectedStation(
            firstTrain.stops[1]?.station ??
              firstTrain.stops[0]?.station ??
              "Station 1",
          );
          setCoach(firstTrain.coach);
          setSeat(firstTrain.seat);

          if (firstTrain.meals.length > 0) {
            setCart({ [firstTrain.meals[0].id]: 1 });
          }
          if (firstTrain.profiles.length > 0) {
            setSelectedProfileId(firstTrain.profiles[0].id);
          }
        }
      } catch (err) {
        console.warn("Could not connect to backend, using local fallback data:", err);
        toast.error("Using offline mode - menu data from cache");
        setIsLiveDb(false);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();
    return () => { isMounted = false; };
  }, []);

  // Currently selected train
  const selectedTrain = useMemo(() => {
    return trains.find((train) => train.id === selectedTrainId) ?? trains[0];
  }, [trains, selectedTrainId]);

  // Categories from current train's meals (e.g. "All", "Breakfast", "Lunch")
  const categories = useMemo(() => {
    const cats = new Set<string>();
    selectedTrain?.meals.forEach((meal) => {
      if (meal.category) cats.add(meal.category);
    });
    return ["All", ...Array.from(cats)];
  }, [selectedTrain]);

  // Meals filtered by selected category
  const filteredMeals = useMemo(() => {
    if (!selectedTrain) return [];
    if (selectedCategory === "All") return selectedTrain.meals;
    return selectedTrain.meals.filter((meal) => meal.category === selectedCategory);
  }, [selectedTrain, selectedCategory]);

  // Cart items with dynamic pricing based on source (pantry/station)
  const cartItems = useMemo(() => {
    if (!selectedTrain) return [];
    return selectedTrain.meals
      .filter((meal) => cart[meal.id])
      .map((meal) => ({
        meal,
        quantity: cart[meal.id],
        price: orderSource === "pantry" ? meal.in_train_price : meal.at_station_price,
      }));
  }, [cart, selectedTrain, orderSource]);

  // Price calculations
  const subtotal = cartItems.reduce(
    (total, entry) => total + entry.price * entry.quantity,
    0,
  );
  const platformFee = cartItems.length > 0 ? 10 : 0;
  const total = subtotal + platformFee;

  // Handle train selection change
  const handleTrainChange = (trainId: number) => {
    const nextTrain = trains.find((train) => train.id === trainId);
    if (!nextTrain) return;

    setSelectedTrainId(nextTrain.id);
    setSelectedStation(
      nextTrain.stops[1]?.station ?? nextTrain.stops[0]?.station ?? "",
    );
    setCoach(nextTrain.coach);
    setSeat(nextTrain.seat);
    setSelectedCategory("All");
    setSelectedProfileId(nextTrain.profiles.length > 0 ? nextTrain.profiles[0].id : null);

    if (nextTrain.meals.length > 0) {
      setCart({ [nextTrain.meals[0].id]: 1 });
    } else {
      setCart({});
    }
    setIsOrderPlaced(false);
  };

  // Add/remove item from cart
  const updateQuantity = (mealId: number, delta: number) => {
    setCart((current) => {
      const newQty = Math.max((current[mealId] ?? 0) + delta, 0);
      const next = { ...current };
      if (newQty === 0) {
        delete next[mealId];
      } else {
        next[mealId] = newQty;
      }
      return next;
    });
    setIsOrderPlaced(false);
  };

  // Render veg/non-veg indicator
  const renderMealType = (meal: FoodItemWithPrice | RailMeal) => {
    const isVeg =
      "is_vegetarian" in meal ? meal.is_vegetarian : meal.isVegetarian;
    return (
      <span
        className={`inline-flex h-4 w-4 items-center justify-center rounded-xs border ${
          isVeg ? "border-green-600" : "border-red-600"
        }`}
        aria-label={isVeg ? "Vegetarian" : "Non vegetarian"}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            isVeg ? "bg-green-600" : "bg-red-600"
          }`}
        />
      </span>
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[1fr_360px] lg:px-6">
        <section>
          {/* Header Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
                <ShieldCheck className="h-4 w-4" />
                <span>Official Train Menu</span>
              </div>
              {isLiveDb ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  <Database className="h-3 w-3" />
                  Live DB
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {loading ? "Loading..." : "Offline Fallback"}
                </span>
              )}
            </div>

            {/* Title & PNR */}
            <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h1 className="text-3xl font-bold md:text-4xl text-slate-950">
                  Order Food to Your Seat
                </h1>
                <p className="mt-2 text-slate-600 text-sm leading-6 max-w-2xl">
                  Choose your train, coach and seat to order meals at approved
                  IRCTC rates with guaranteed station delivery.
                </p>
              </div>
              <div className="rounded-xl bg-[#113f67] px-4 py-3 text-white shrink-0 shadow-xs">
                <div className="flex items-center gap-1 text-[11px] uppercase tracking-widest text-sky-200 font-bold">
                  <Ticket className="h-3.5 w-3.5" />
                  <span>PNR Number</span>
                </div>
                <p className="text-base font-black tracking-wider mt-0.5">
                  {selectedTrain?.pnr}
                </p>
              </div>
            </div>

            {/* Train & Station Selector */}
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                  <TrainIcon className="h-3.5 w-3.5 text-orange-600" />
                  <span>Select Train Service</span>
                </label>
                <select
                  value={selectedTrainId}
                  onChange={(event) => handleTrainChange(Number(event.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-medium outline-none focus:border-orange-500"
                >
                  {trains.map((train) => (
                    <option key={train.id} value={train.id}>
                      {train.number} - {train.name} ({train.service_group})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-orange-600" />
                  <span>Delivery Station</span>
                </label>
                <select
                  value={selectedStation}
                  onChange={(event) => {
                    setSelectedStation(event.target.value);
                    setIsOrderPlaced(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-medium outline-none focus:border-orange-500"
                >
                  {selectedTrain?.stops.map((stop) => (
                    <option key={stop.station} value={stop.station}>
                      Deliver at {stop.station} ({stop.delivery_window})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Menu Profile Tabs (e.g. 1AC, 2AC, CC) */}
            {selectedTrain?.profiles && selectedTrain.profiles.length > 1 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-bold uppercase text-slate-500">
                  Menu Profile:
                </span>
                {selectedTrain.profiles.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      selectedProfileId === profile.id
                        ? "bg-[#113f67] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {profile.menu_name}
                  </button>
                ))}
              </div>
            )}

            {/* Route, ETA, Status cards */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-[#f7f3ea] p-4 border border-amber-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-slate-400" />
                  Route
                </p>
                <p className="mt-1 font-bold text-slate-900 text-sm">
                  {selectedTrain?.route}
                </p>
              </div>
              <div className="rounded-xl bg-[#f7f3ea] p-4 border border-amber-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Clock className="h-3 w-3 text-slate-400" />
                  ETA
                </p>
                <p className="mt-1 font-bold text-slate-900 text-sm">
                  {selectedTrain?.eta}
                </p>
              </div>
              <div className="rounded-xl bg-[#f7f3ea] p-4 border border-amber-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  Status
                </p>
                <p className="mt-1 font-bold text-green-700 text-sm">
                  {selectedTrain?.delay}
                </p>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" />
                Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    selectedCategory === cat
                      ? "bg-orange-600 text-white shadow-xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-800 border border-slate-200 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-orange-600" />
              {filteredMeals.length} official items
            </span>
          </div>

          {/* Meals Grid */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence>
              {filteredMeals.map((meal, index) => {
                const quantity = cart[meal.id] ?? 0;

                return (
                  <motion.article
                    key={meal.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, delay: index * 0.035 }}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {renderMealType(meal)}
                          <h3 className="mt-3 text-base font-bold text-slate-900 line-clamp-2">
                            {meal.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-slate-500">
                            {meal.category}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-black text-orange-700 text-lg">
                            ₹{orderSource === "pantry" ? meal.in_train_price : meal.at_station_price}
                          </p>
                          {meal.at_station_price !== meal.in_train_price && (
                            <p className="text-[11px] text-slate-400 font-medium line-through">
                              {orderSource === "pantry"
                                ? `Stn: ₹${meal.at_station_price}`
                                : `Pantry: ₹${meal.in_train_price}`}
                            </p>
                          )}
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-5 text-slate-600 min-h-10">
                        {meal.description}
                      </p>
                    </div>

                    {/* Rating, Prep time, Add to cart */}
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-1 text-amber-600 font-bold">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {meal.rating.toFixed(1)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="h-3 w-3" />
                          {meal.prep_time}
                        </span>
                      </div>

                      {/* Add/Remove buttons */}
                      <div className="flex h-10 items-center justify-between">
                        {quantity > 0 ? (
                          <div className="flex items-center overflow-hidden rounded-lg border border-orange-600 bg-orange-50/30">
                            <motion.button
                              type="button"
                              onClick={() => updateQuantity(meal.id, -1)}
                              className="h-10 w-10 flex items-center justify-center font-bold text-orange-700 hover:bg-orange-100 transition-colors"
                              aria-label={`Remove ${meal.name}`}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Minus className="h-4 w-4" />
                            </motion.button>
                            <motion.span
                              key={quantity}
                              className="w-8 text-center text-sm font-black text-slate-900"
                              initial={{ scale: 1.3, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.12 }}
                            >
                              {quantity}
                            </motion.span>
                            <motion.button
                              type="button"
                              onClick={() => updateQuantity(meal.id, 1)}
                              className="h-10 w-10 flex items-center justify-center font-bold text-orange-700 hover:bg-orange-100 transition-colors"
                              aria-label={`Add more ${meal.name}`}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Plus className="h-4 w-4" />
                            </motion.button>
                          </div>
                        ) : (
                          <motion.button
                            type="button"
                            onClick={() => updateQuantity(meal.id, 1)}
                            className="inline-flex items-center gap-1.5 h-10 rounded-lg bg-orange-600 px-4 text-xs font-bold text-white hover:bg-orange-700 shadow-xs transition-colors"
                            whileTap={{ scale: 0.95 }}
                          >
                            <Plus className="h-4 w-4" />
                            <span>Add Item</span>
                          </motion.button>
                        )}
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
                          <ShieldCheck className="h-3 w-3" />
                          Official Rate
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        {/* Order Summary Sidebar */}
        <motion.aside
          className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.38, delay: 0.17, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
            <ShoppingBag className="h-4 w-4" />
            <span>Order summary</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold">Price Calculator</h2>

          {/* Order Source Selection: Pantry or Station */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
              Order From
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setOrderSource("pantry")}
                className={`p-3 rounded-lg border-2 transition ${
                  orderSource === "pantry"
                    ? "border-orange-600 bg-orange-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <UtensilsCrossed className={`h-5 w-5 mx-auto mb-1 ${orderSource === "pantry" ? "text-orange-600" : "text-slate-400"}`} />
                <p className="text-xs font-bold text-slate-900">Onboard Pantry</p>
                <p className="text-[10px] text-slate-500">Walk-in service</p>
              </button>

              <button
                onClick={() => setOrderSource("station")}
                className={`p-3 rounded-lg border-2 transition ${
                  orderSource === "station"
                    ? "border-orange-600 bg-orange-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <MapPin className={`h-5 w-5 mx-auto mb-1 ${orderSource === "station" ? "text-orange-600" : "text-slate-400"}`} />
                <p className="text-xs font-bold text-slate-900">Station Delivery</p>
                <p className="text-[10px] text-slate-500">Pre-order at stop</p>
              </button>
            </div>
          </div>

          {/* Coach & Seat Inputs */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Coach
              <input
                value={coach}
                onChange={(event) => setCoach(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                placeholder="e.g. B2"
              />
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Seat / Berth
              <input
                value={seat}
                onChange={(event) => setSeat(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                placeholder="e.g. 41"
              />
            </label>
          </div>

          {/* Delivery Info Card */}
          <div className="mt-4 rounded-xl bg-[#f7f3ea] p-4 border border-amber-100">
            {orderSource === "pantry" ? (
              <>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-orange-600" />
                  Onboard Pantry Service
                </p>
                <p className="mt-1 font-bold text-slate-900">In-Coach Delivery</p>
                <p className="mt-1 text-xs text-slate-600">
                  Pantry staff will serve to Coach {coach || "-"}, Seat {seat || "-"}
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-orange-600" />
                  Station Delivery
                </p>
                <p className="mt-1 font-bold text-slate-900">{selectedStation}</p>
                <p className="mt-1 text-xs text-slate-600">
                  Vendor delivers to Coach {coach || "-"}, Seat {seat || "-"}
                </p>
              </>
            )}
          </div>

          {/* Cart Items */}
          <div className="mt-4 space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {cartItems.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs font-medium text-slate-500">
                Add meals from the menu to start your order.
              </p>
            ) : (
              cartItems.map(({ meal, quantity, price }) => (
                <div
                  key={meal.id}
                  className="flex justify-between items-center gap-3 border-b border-slate-100 pb-2"
                >
                  <div>
                    <p className="font-bold text-xs text-slate-900">
                      {meal.name}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {quantity} x ₹{price}
                    </p>
                  </div>
                  <p className="font-black text-xs text-slate-900">
                    ₹{price * quantity}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Total & Place Order */}
          <div className="mt-4 border-t border-slate-200 pt-4 space-y-2">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Delivery fee</span>
              <span className="font-semibold">₹{platformFee}</span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-950 pt-1 border-t border-slate-100">
              <span>Total Amount</span>
              <span className="text-orange-700">₹{total}</span>
            </div>
            <motion.button
              type="button"
              disabled={cartItems.length === 0}
              onClick={() => setIsOrderPlaced(true)}
              className="mt-4 h-11 w-full rounded-xl bg-[#113f67] text-sm font-bold text-white hover:bg-[#0d3150] disabled:cursor-not-allowed disabled:bg-slate-300 shadow-xs transition-colors flex items-center justify-center gap-2"
              whileTap={{ scale: 0.97 }}
            >
              <Check className="h-4 w-4" />
              <span>Place Order</span>
            </motion.button>
          </div>

          {/* Order Confirmation Message */}
          {isOrderPlaced && (
            <div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-3.5 text-green-900 shadow-2xs">
              <div className="flex items-center gap-1.5 font-bold text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-700" />
                <span>Order Confirmed!</span>
              </div>
              <p className="mt-1 text-xs text-green-800 leading-5">
                Order ID{" "}
                <strong>
                  RG-{selectedTrain?.number || "12951"}-{selectedTrainId}A
                </strong>{" "}
                scheduled for <strong>{selectedStation}</strong> to Coach{" "}
                {coach}, Seat {seat}.
              </p>
            </div>
          )}
        </motion.aside>
      </div>
    </main>
  );
}

export default Menu;