import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ShieldCheck,
  Home as HomeIcon,
  UtensilsCrossed,
  MapPin,
  ReceiptText,
  User,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";
import {
  AUTH_CHANGED_EVENT,
  getCurrentUser,
  logoutUser,
  type StoredUser,
} from "../services/auth";

const links = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/menu", label: "Food Menu", icon: UtensilsCrossed },
  { to: "/journey", label: "Live Journey", icon: MapPin },
  { to: "/bill-check", label: "Check Bill", icon: ReceiptText },
];

function Navbar() {
  const [currentUser, setCurrentUser] = useState<StoredUser | null>(() =>
    getCurrentUser(),
  );

  useEffect(() => {
    const syncUser = () => setCurrentUser(getCurrentUser());

    window.addEventListener(AUTH_CHANGED_EVENT, syncUser);
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur shadow-xs">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <NavLink to="/" className="flex items-center gap-3 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#113f67] text-white shadow-xs group-hover:bg-[#0d3150] transition-colors">
            <ShieldCheck className="h-6 w-6 text-orange-400" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-lg font-black leading-none text-slate-950">
                RailGuard
              </p>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-slate-500">
              Smart Railway Companion
            </p>
          </div>
        </NavLink>

        <div className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-slate-600">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 transition-colors ${
                    isActive
                      ? "bg-orange-100 text-orange-900 font-bold"
                      : "hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}

          <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block" />

          {currentUser ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-slate-700 text-xs font-bold">
                <User className="h-3.5 w-3.5 text-slate-500" />
                {currentUser.username}
              </span>
              <button
                type="button"
                onClick={logoutUser}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-300 transition-colors text-xs font-bold"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    isActive
                      ? "bg-orange-100 text-orange-800"
                      : "hover:bg-slate-100 text-slate-700"
                  }`
                }
              >
                <LogIn className="h-3.5 w-3.5" />
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#113f67] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0d3150] shadow-xs transition-colors"
              >
                <UserPlus className="h-3.5 w-3.5 text-orange-400" />
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
